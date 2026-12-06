#!/usr/bin/env node
// Wakil – approval gate: turns the approval rules of CLAUDE.md (golden rules 4 and 10) into a check Claude Code enforces,
// instead of text an agent may forget.
//
// Claude Code runs it before every Bash / PowerShell / MCP tool call (PreToolUse hook in .claude/settings.json), for the
// main agent AND for every sub-agent. It matches the tool by its NAME only (the action part after `mcp__<server>__`),
// so it works for any connector, whatever server id it has on this computer.
//
//   deny – never done by an agent, the owner does it himself:
//          sending / forwarding an email or message (rule 10 – drafts only), force-push, rewriting published history.
//   ask  – needs the owner's "yes" in a permission prompt (rule 4): production deploys and promotions, spending money,
//          domains and DNS, deleting or trashing data, sharing / publishing, secrets and firewall changes,
//          git push to main/master, publishing a package.
//   –    – everything else: no decision, the normal permission mode applies.
//
// Internal app tools (sessions, panes, browser pane, scheduled tasks, private artifacts) are not gated.
// Fail-open: a parse error never blocks the owner's work (same policy as file-lock.cjs).
//
//   node tools/approval-gate.cjs hook                 (payload on stdin – used by .claude/settings.json)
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
  if (toolName === 'Bash' || toolName === 'PowerShell') {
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

function output(res) {
  if (!res) return
  process.stdout.write(JSON.stringify({
    hookSpecificOutput: {
      hookEventName: 'PreToolUse',
      permissionDecision: res.decision,
      permissionDecisionReason: `Wakil approval gate – ${res.reason}`,
    },
  }))
}

const [cmd, ...args] = require.main === module ? process.argv.slice(2) : ['module']
if (cmd === 'module') {
  // required by another script (tests): export only
} else if (cmd === 'hook') {
  let raw = ''
  process.stdin.setEncoding('utf8')
  process.stdin.on('data', (c) => { raw += c })
  process.stdin.on('end', () => {
    try {
      const p = JSON.parse(raw || '{}')
      output(decide(String(p.tool_name || ''), p.tool_input))
    } catch { /* fail-open */ }
    process.exit(0)
  })
} else if (cmd === 'test') {
  let input = {}
  try { input = args[1] ? JSON.parse(args[1]) : {} } catch { console.error('Invalid JSON input'); process.exit(2) }
  const res = decide(args[0] || '', input)
  console.log(res ? `${res.decision.toUpperCase()}  ${args[0]}  – ${res.reason}` : `—     ${args[0]}  (no decision: normal permissions)`)
} else {
  console.log('Usage: node tools/approval-gate.cjs hook | test <tool-name> [json-input]')
  process.exit(cmd ? 1 : 0)
}

module.exports = { decide }
