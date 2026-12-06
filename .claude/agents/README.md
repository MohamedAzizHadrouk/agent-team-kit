# Agents and skills

```
.claude/agents/
  README.md                         <- this file (no frontmatter: not an agent)
  <agent>/<agent>.md                <- the agent definition (loaded by Claude Code)
.claude/skills/
  <agent>-<skill>/                  <- one native Claude Code skill = one folder (name = folder)
    SKILL.md                        <- required, < 500 lines
    references/                     <- optional: long checklists, standards, sources (read on demand)
    assets/output-template.md       <- the layout of the skill's result
    scripts/                        <- optional: runnable helpers
.claude/templates/skill/            <- copy to add a skill (outside .claude/skills/, so it is never loaded)
.claude/templates/agent/AGENT.md    <- copy to add an agent
```

Claude Code scans `.claude/agents/` **recursively** and identifies an agent only by the `name` field of its
frontmatter, so the folder layout does not change how agents are called (`claude --agent manager`, `/agents`).
Never put a file with `name:` + `description:` frontmatter under `.claude/agents/` other than an agent definition.

**What makes agents different is their skills.** The agent `.md` holds the role and the hard rules;
its skills (`.claude/skills/<agent>-*`) hold the *how-to* for each kind of task, and grow over time.

## The agent template (`.claude/templates/agent/AGENT.md`)
- Frontmatter: `name` (= folder = file name), `description` ("Use this agent when … Do not use for …"), `tools`
  (least privilege, always with `Skill`), `disallowedTools`, `model: inherit`, `skills:` as a **block list**
  (`  - <skill>`, one per line).
- Sections: `# Role & Persona` · `## Scope & Permissions` (Allowed Directories, Forbidden Actions) ·
  `## Startup & Context Protocol` (read the status / memory file, load the attached skills, confirm inputs) ·
  `## Step-by-Step Workflow` (Analyze, Plan / Execute, Verify, Update Memory) · `## Guardrails & Constraints` ·
  `## Output & Handoff Format` (CLAUDE.md return format: Role Summary = SUMMARY, Key Deliverables / Findings =
  DELIVERABLES, plus `NEXT AGENT / ACTION`).
- "Memory / status file" in this ecosystem = the task file of the brief (Status log, Results), the scope's
  `.resume.md` checkpoint, an entity consultant's `MEMORY.md`, or the personal file the brief names.

## The skill template (`.claude/templates/skill/`)
- Frontmatter: `name` (= folder), `description` ("<Action verb> <what it does> when <trigger>. Use this skill whenever
  the user mentions <keywords>." – the only part Claude reads before loading it), `license: MIT`,
  `user-invocable: false` (agent methods are not owner commands), and `metadata:` with `author`, `version: "1.0"`,
  `agent`, `category`, `use-when`, `inputs`, `output`, `last-checked` (the sync script and Wakil Desktop read them).
- Sections: `# <Skill Title>` · `## Purpose` · `## When to Use` (triggers + "Do **not** use when") ·
  `## Inputs & Prerequisites` (Target, Required Tools / Env, Reference Docs → `references/…`) ·
  `## Step-by-Step Workflow` (1 Gather Context, 2 Analyze, 3 Execute with `assets/output-template.md`, 4 Verify) ·
  `## Guardrails & Constraints` · `## Output Format` (Status Pass / Needs Attention, Summary, Details, Next Steps).

## How an agent uses its skills (every task)
Claude Code shows every skill's `description` to the agent and loads a skill's full text only when it is used
(Skill tool) – no index file to read. Skills in the agent's `skills:` list are **preloaded** at start.
1. Pick its own skills (name starts with `<agent>-`) whose description matches the brief / prompt, plus the ones the
   manager named under `SKILLS TO USE:` and the ones in its `skills:` frontmatter. Never another agent's skills,
   unless the brief or `skills:` assigns them. `SKILLS ONLY:` in a brief (`/wakil.use-skill`) → only those.
2. Load them with the Skill tool (usually 1–3) and follow them; read `references/` files only when a step needs them.
3. Priority when they conflict: `CLAUDE.md` golden rules > client RULES.md / BRAND.md > the agent's `.md` > skills.
4. Report them on the `SKILLS USED:` line of the return format (or `none matched` + a suggested new skill).

## Commands
| Need | Command |
|---|---|
| Call an agent / only some skills / an agent with chosen skills | `/wakil.agent` · `/wakil.use-skill` · `/wakil.agent-skill` |
| Add an agent / a skill | `/wakil.new-agent` · `/wakil.new-skill` |
| Change an agent or a skill | `/wakil.modify` |
| Add or remove a skill on an agent (`skills:` list) | `/wakil.assign-skill` (also Wakil Desktop › Agents) |
| Turn a conversation into a skill | `/wakil.chat-to-skill` |
After any change run `/wakil.sync-tools`: it mirrors agents and skill folders for Cursor / Codex and warns about
missing fields, a SKILL.md over 500 lines, unknown skills in `skills:` and stale facts.

## Tools an agent may use (least privilege)
- An agent without a `tools:` line inherits **every** tool, including every MCP connector (email, Figma, Vercel…).
  Give it a `tools:` list when it needs only built-in tools (`brand`, `marketing`, `learning-coach`, `news-curator`,
  `advisor` – read-only).
- Agents that need a connector whose server name differs per computer (`ui-ux` and `media` → Figma, `fullstack-devops` →
  hosting, `manager` → email drafts and the specialists' connectors) keep inheriting, with a comment saying why. On your
  own copy you can narrow them with `tools: …, mcp__<server>__*` or `disallowedTools: mcp__<server>__*` (names: `/mcp`).
- Whatever an agent inherits, `tools/approval-gate.cjs` (PreToolUse hook in `.claude/settings.json`) applies to the main
  agent and every sub-agent: it **refuses** sending or forwarding emails/messages and force-pushes, and **asks the
  owner** before deploys, spending, domains/DNS, deletions, sharing/publishing and pushes to main.
  Check a tool name with `node tools/approval-gate.cjs test <tool-name> '<json-input>'`.

## Rules for skill files
- Generic only: skills are shared in git – no client names, people, data or secrets (see CLAUDE.md › Privacy).
- Facts that change (platform specs, standards, prices) cite a source in `references/` and a `last-checked` date;
  the agent re-checks them on the web when they are older than ~6 months and the tool allows it.
- Bump `metadata.version` when a skill changes (`/wakil.modify` does it).
