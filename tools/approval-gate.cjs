#!/usr/bin/env node
// Wakil – approval gate: turns the approval rules of CLAUDE.md (golden rules 4 and 10) into a check Claude Code enforces,
// instead of text an agent may forget.
//
// Claude Code runs it before every Bash / PowerShell / MCP tool call (PreToolUse hook in .claude/settings.json), for the
// main agent AND for every sub-agent. It matches the tool by its NAME only (the action part after `mcp__<server>__`),
// so it works for any connector, whatever server id it has on this computer.
//
// The same script runs in Cursor (.cursor/hooks.json: beforeShellExecution / beforeMCPExecution, `--tool cursor`) and
// in Codex (.codex/hooks.json: PreToolUse, `--tool codex`; Codex hooks cannot ask, so shell "ask" cases are prefix
// rules in .codex/rules/wakil.rules and MCP "ask" cases are refused with a message to ask the owner).
//
//   deny – never done by an agent, the owner does it themselves:
//          sending / forwarding an email or message (rule 10 – drafts only), force-push, rewriting published history.
//   ask  – needs the owner's "yes" in a permission prompt (rule 4): production deploys and promotions, spending money,
//          domains and DNS, deleting or trashing data, sharing / publishing, secrets and firewall changes,
//          git push to main/master, publishing a package.
//   –    – everything else: no decision, the normal permission mode applies.
//
// Internal app tools (sessions, panes, browser pane, scheduled tasks, private artifacts) are not gated.
// Fail-open: a parse error never blocks the owner's work (same policy as file-lock.cjs).
//
//   node tools/approval-gate.cjs hook [--tool claude|cursor|codex]   (payload on stdin – used by the hooks files)
//   node tools/approval-gate.cjs test <tool> [json]   (prints the decision for a tool name + input, for checks)
'use strict'

// MCP servers of the app itself: not external actions.
const INTERNAL = /^mcp__(ccd_|Claude_Browser__|visualize__|scheduled-tasks__|terminal__|claude-artifacts__)/

// Rules on the MCP action name (the part after the last "__"). First match wins.
const MCP_RULES = [
  // ── deny: messages leave only from the owner's own mailbox (golden rule 10) ──
  { d: 'deny', re: /^(send_message|send_email|send_mail|send_draft|forward|forward_message|reply|reply_all|send_reply)$/,
    why: 'Golden rule 10: an agent never sends or forwards an email or message. Create a draft instead (create_draft or tools/outlook-draft.ps1); the owner sends it.' },

  // ── ask: production deploys and releases ──
  { d: 'ask', re: /^(create_deployment|redeploy|request_promote|promote\w*|request_rollback|rollback\w*|assign_alias|start_rolling_release|complete_rolling_release|approve_rolling_release_stage|publish\w*|release\w*)$/,
    why: 'Golden rule 4: deploys, promotions and releases need the owner\'s approval.' },
  // ── ask: spending money ──
  { d: 'ask', re: /^(buy_\w+|purchase\w*|checkout\w*|create_order|create_payment\w*|create_subscription|upgrade\w*|upsert_\w*budget\w*)$|^create_or_transfer_domain$/,
    why: 'Golden rule 4: spending money needs the owner\'s approval.' },
  // ── ask: domains, DNS, certificates ──
  { d: 'ask', re: /(^|_)(dns|domain|domains|record|records|cert)(_|$)/,
    readOnly: /^(get|list|search|check|read|find|count|describe)_|^record_events$/,
    why: 'Golden rule 4: domain and DNS changes need the owner\'s approval.' },
  // ── ask: deleting or trashing data ──
  { d: 'ask', re: /^(delete|trash|remove|purge|destroy|empty|revoke|archive)_\w+$|^(delete|trash)$/,
    why: 'Golden rule 4: deleting data needs the owner\'s approval.' },
  // ── ask: sharing / making public, security and secrets ──
  { d: 'ask', re: /^(share_\w+|update_\w*permission\w*|\w*_protection_bypass|put_firewall_config|update_firewall_config|update_attack_challenge_mode|create_project_env|edit_project_env|pause_project|unpause_project|accept_project_transfer_request|authorize_\w+)$/,
    why: 'Golden rule 4: sharing, publishing, security and environment-secret changes need the owner\'s approval.' },
]

// Tools that take an "action" argument (e.g. Trello write tools): gate the destructive actions.
const ACTION_RULE = { re: /^(delete|remove|archive|close)\w*$/i, why: 'Golden rule 4: deleting, archiving or closing needs the owner\'s approval.' }

// Shell commands (Bash, PowerShell).
const SHELL_RULES = [
  { d: 'deny', re: /\bgit\s+push\b[^\n;&|]*\s(--force(?!-with-lease)\b|-f\b|--mirror\b|--delete\b|:\S)/,
    why: 'Never force-push or delete remote branches (fullstack-devops rule 2). Ask the owner to do it.' },
  { d: 'ask', re: /\bgit\s+push\b[^\n;&|]*\s--force-with-lease\b/,
    why: 'A force-push (even with lease) rewrites shared history – the owner must approve it.' },
  { d: 'ask', re: /\bgit\s+push\b[^\n;&|]*\s(origin\s+)?(HEAD:)?(refs\/heads\/)?(main|master)(?=\s|$)/,
    why: 'Pushing to main/master: agents work on a branch and open a pull request (fullstack-devops rule 2).' },
  { d: 'ask', re: /\b(vercel|netlify)\b[^\n;&|]*\s--prod\b|\bvercel\s+(promote|rollback|domains|dns|alias)\b|\b(firebase|fly|flyctl|railway|wrangler)\s+deploy\b|\bheroku\s+releases?\b|\bkubectl\s+(apply|delete|rollout)\b|\bterraform\s+(apply|destroy)\b/,
    why: 'Golden rule 4: production deploys and infrastructure changes need the owner\'s approval.' },
  { d: 'ask', re: /\b(npm|pnpm|yarn)\s+publish\b|\bgh\s+release\s+create\b|\bdocker\s+push\b|\btwine\s+upload\b|\bcargo\s+publish\b/,
    why: 'Golden rule 4: publishing a package or release needs the owner\'s approval.' },
  { d: 'ask', re: /\bgh\s+(repo\s+(delete|edit\s+[^\n]*--visibility)|pr\s+merge|api\s+[^\n]*-X\s*DELETE)\b/,
    why: 'Golden rule 4: deleting a repository, changing its visibility or merging a pull request needs the owner\'s approval.' },
  { d: 'ask', re: /\bSend-MailMessage\b|\.Send\(\)|\bsendmail\b/,
    why: 'Golden rule 10: emails are drafts only – the owner sends them.' },
]

function decide(toolName, input) {
  input = input || {}
  if (toolName === 'Bash' || toolName === 'PowerShell' || toolName === 'Shell') {
    const cmd = String(input.command || '')
    for (const r of SHELL_RULES) if (r.re.test(cmd)) return { decision: r.d, reason: r.why }
    return null
  }
  if (!toolName.startsWith('mcp__') || INTERNAL.test(toolName)) return null
  const action = toolName.slice(toolName.lastIndexOf('__') + 2)
  for (const r of MCP_RULES) {
    if (!r.re.test(action)) continue
    if (r.readOnly && r.readOnly.test(action)) continue
    return { decision: r.d, reason: r.why }
  }
  // generic write tools with an action argument (e.g. trelloWriteCard { action: "delete" })
  if (/write/i.test(action) && typeof input.action === 'string' && ACTION_RULE.re.test(input.action)) {
    return { decision: 'ask', reason: ACTION_RULE.why }
  }
  return null
}

// Codex cannot show an approval prompt from a hook (only allow / deny). Its shell "ask" cases are handled by
// prefix rules instead (.codex/rules/wakil.rules, generated by sync-ai-tools.cjs from this list: decision "prompt"
// asks the owner, "forbidden" refuses). Codex matches the command's first words exactly, so list the usual forms.
const CODEX_PREFIX_RULES = [
  ['forbidden', ['git', 'push', '--force'], 'Never force-push (fullstack-devops rule 2).'],
  ['forbidden', ['git', 'push', '-f'], 'Never force-push (fullstack-devops rule 2).'],
  ['forbidden', ['git', 'push', '--mirror'], 'Never mirror-push.'],
  ['prompt', ['git', 'push', '--force-with-lease'], 'A force-push rewrites shared history – the owner approves it.'],
  ['prompt', ['git', 'push', 'origin', 'main'], 'Pushing to main: agents work on a branch and open a pull request.'],
  ['prompt', ['git', 'push', 'origin', 'master'], 'Pushing to master: agents work on a branch and open a pull request.'],
  ['prompt', ['vercel', '--prod'], 'Golden rule 4: production deploy.'],
  ['prompt', ['vercel', 'deploy', '--prod'], 'Golden rule 4: production deploy.'],
  ['prompt', ['vercel', 'promote'], 'Golden rule 4: production promotion.'],
  ['prompt', ['netlify', 'deploy', '--prod'], 'Golden rule 4: production deploy.'],
  ['prompt', ['firebase', 'deploy'], 'Golden rule 4: deploy.'],
  ['prompt', ['fly', 'deploy'], 'Golden rule 4: deploy.'],
  ['prompt', ['flyctl', 'deploy'], 'Golden rule 4: deploy.'],
  ['prompt', ['wrangler', 'deploy'], 'Golden rule 4: deploy.'],
  ['prompt', ['terraform', 'apply'], 'Golden rule 4: infrastructure change.'],
  ['prompt', ['terraform', 'destroy'], 'Golden rule 4: infrastructure deletion.'],
  ['prompt', ['kubectl', 'apply'], 'Golden rule 4: infrastructure change.'],
  ['prompt', ['kubectl', 'delete'], 'Golden rule 4: infrastructure deletion.'],
  ['prompt', ['npm', 'publish'], 'Golden rule 4: publishing a package.'],
  ['prompt', ['pnpm', 'publish'], 'Golden rule 4: publishing a package.'],
  ['prompt', ['yarn', 'publish'], 'Golden rule 4: publishing a package.'],
  ['prompt', ['docker', 'push'], 'Golden rule 4: publishing an image.'],
  ['prompt', ['gh', 'release', 'create'], 'Golden rule 4: publishing a release.'],
  ['prompt', ['gh', 'pr', 'merge'], 'Golden rule 4: merging a pull request.'],
  ['prompt', ['gh', 'repo', 'delete'], 'Golden rule 4: deleting a repository.'],
]

// Writes the decision in the hook format of each tool. No decision → no output: the tool's normal permissions apply.
function output(res, tool, isShell) {
  if (!res) return
  const reason = `Wakil approval gate – ${res.reason}`
  if (tool === 'cursor') {
    // Cursor (beforeShellExecution / beforeMCPExecution): { permission, user_message, agent_message }
    process.stdout.write(JSON.stringify({ permission: res.decision, user_message: reason, agent_message: reason }))
    return
  }
  let decision = res.decision
  let why = reason
  if (tool === 'codex' && decision === 'ask') {
    if (isShell) return // .codex/rules/wakil.rules prompts the owner for these commands
    decision = 'deny' // Codex hooks cannot ask: refuse and let the owner do it or approve it in the chat
    why = `${reason} Codex cannot ask for approval here: stop, tell the owner what you want to do and why, and let them do it or confirm it in the chat.`
  }
  process.stdout.write(JSON.stringify({
    hookSpecificOutput: { hookEventName: 'PreToolUse', permissionDecision: decision, permissionDecisionReason: why },
  }))
}

// Tool name + input from each tool's hook payload.
function callOf(p, tool) {
  if (tool === 'cursor') {
    if (typeof p.command === 'string') return { name: 'Bash', input: { command: p.command } } // beforeShellExecution
    let input = p.tool_input
    if (typeof input === 'string') { try { input = JSON.parse(input) } catch { input = {} } }
    const name = String(p.tool_name || '')
    const server = String(p.mcp_server_name || p.server_name || 'server')
    return { name: name.startsWith('mcp__') ? name : `mcp__${server}__${name}`, input: input || {} } // beforeMCPExecution
  }
  return { name: String(p.tool_name || ''), input: p.tool_input || {} } // Claude Code and Codex (PreToolUse)
}

const opt = (name) => { const i = process.argv.indexOf(`--${name}`); return i > 0 ? process.argv[i + 1] : undefined }

const [cmd, ...args] = require.main === module ? process.argv.slice(2) : ['module']
if (cmd === 'module') {
  // required by another script (tests, sync-ai-tools): export only
} else if (cmd === 'hook') {
  const tool = opt('tool') || 'claude'
  let raw = ''
  process.stdin.setEncoding('utf8')
  process.stdin.on('data', (c) => { raw += c })
  process.stdin.on('end', () => {
    try {
      const call = callOf(JSON.parse(raw || '{}'), tool)
      output(decide(call.name, call.input), tool, call.name === 'Bash' || call.name === 'PowerShell' || call.name === 'Shell')
    } catch { /* fail-open */ }
    process.exit(0)
  })
} else if (cmd === 'test') {
  let input = {}
  try { input = args[1] ? JSON.parse(args[1]) : {} } catch { console.error('Invalid JSON input'); process.exit(2) }
  const res = decide(args[0] || '', input)
  console.log(res ? `${res.decision.toUpperCase()}  ${args[0]}  – ${res.reason}` : `—     ${args[0]}  (no decision: normal permissions)`)
} else {
  console.log('Usage: node tools/approval-gate.cjs hook [--tool claude|cursor|codex] | test <tool-name> [json-input]')
  process.exit(cmd ? 1 : 0)
}

module.exports = { decide, callOf, CODEX_PREFIX_RULES }
