# Agents and skills

```
.claude/agents/
  README.md                         <- this file (no frontmatter: not an agent)
  <agent>/<agent>.md                <- the agent definition (frontmatter name + description; loaded by Claude Code)
.claude/skills/
  <agent>-<skill>/SKILL.md          <- one native Claude Code skill = one folder (+ optional references/, scripts/…)
.claude/templates/skill/SKILL.md    <- copy this to add a skill (outside .claude/skills/, so it is never loaded)
```

Claude Code scans `.claude/agents/` **recursively** and identifies an agent only by the `name` field of its
frontmatter, so the folder layout does not change how agents are called (`claude --agent manager`, `/agents`).
Never put a file with `name:` + `description:` frontmatter under `.claude/agents/` other than an agent definition.

**What makes agents different is their skills.** The agent `.md` holds the role and the hard rules;
its skills (`.claude/skills/<agent>-*`) hold the *how-to* for each kind of task, and grow over time.

## How an agent uses its skills (every task)
Claude Code shows every skill's `description` to the agent and loads a skill's full text only when it is used
(Skill tool) – no index file to read.
1. Pick its own skills (name starts with `<agent>-`) whose "Use when" matches the brief / prompt, plus the ones the
   manager named under `SKILLS TO USE:` and the ones in its `skills:` frontmatter. Never another agent's skills.
2. Load them with the Skill tool (usually 1–3) and follow them.
3. Priority when they conflict: `CLAUDE.md` golden rules > client RULES.md / BRAND.md > the agent's `.md` > skills.
4. Report the skills used on the `SKILLS USED:` line of the return format (or `none matched` + a suggested new skill).

An agent with a `tools:` list must include `Skill` in it, or it cannot load skills.

## Assign a skill to another agent
Add its name to the agent's frontmatter: `skills: [marketing-copy-frameworks, brand-positioning-statement]`.
Listed skills are **preloaded** in full when the agent starts (Wakil Desktop › Affecter does this for you).
Keep the list short: every listed skill costs context on every run.

## Add a skill (by hand)
1. Pick the agent and a category (kebab-case: `seo`, `security`, `video`…).
2. Copy `.claude/templates/skill/` to `.claude/skills/<agent>-<skill-slug>/` and fill `SKILL.md`.
   `name:` must equal the folder name. Put the trigger keywords in `description` ("Use when: …"): it is the only
   part Claude reads before deciding to load the skill.
3. Run `/wakil.sync-tools`: it mirrors the skill for Cursor / Codex and warns about missing fields or stale facts.

## Tools an agent may use (least privilege)
- An agent without a `tools:` line inherits **every** tool, including every MCP connector (email, Figma, Vercel…).
  Give it a `tools:` list when it needs only built-in tools (`brand`, `marketing`, `learning-coach`, `news-curator`).
- Agents that need a connector whose server name differs per computer (`ui-ux` and `media` → Figma, `fullstack-devops` →
  hosting, `manager` → email drafts and the specialists' connectors) keep inheriting. On your own copy you can narrow them with
  `tools: …, mcp__<server>__*` or `disallowedTools: mcp__<server>__*` (server names: `/mcp`).
- Whatever an agent inherits, `tools/approval-gate.cjs` (PreToolUse hook in `.claude/settings.json`) applies to the main
  agent and every sub-agent: it **refuses** sending or forwarding emails/messages and force-pushes, and **asks the
  owner** before deploys, spending, domains/DNS, deletions, sharing/publishing and pushes to main.
  Check a tool name with `node tools/approval-gate.cjs test <tool-name> '<json-input>'`.

## Rules for skill files
- Frontmatter: `name` (= folder), `description` (with "Use when: …"), `user-invocable: false` (agent methods are
  not owner commands), and `metadata:` with `agent`, `category`, `use-when`, `inputs`, `output`, `last-checked`.
- Generic only: skills are shared in git – no client names, people, data or secrets (see CLAUDE.md › Privacy).
- Facts that change (platform specs, standards, prices) cite a source and a `last-checked` date;
  the agent re-checks them on the web when they are older than ~6 months and the tool allows it.
