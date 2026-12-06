---
description: Add a new agent from the agent template (role, scope, startup protocol, workflow, guardrails, handoff, tools, skills)
argument-hint: <agent-name> <role and when to use it>
---
# /wakil.new-agent – Add an agent

Act as the **manager** (`.claude/agents/manager/manager.md`). Arguments: `$ARGUMENTS`

## Purpose
Create `.claude/agents/<agent-name>/<agent-name>.md` from `.claude/templates/agent/AGENT.md`, with least-privilege
tools and its first skills, so the manager can delegate to it.

## Arguments
| Argument | Required | Values | Default |
|---|---|---|---|
| `<agent-name>` | yes | kebab-case, not an existing agent or a built-in name | – |
| `<role…>` | yes | what it does, for whom, when to use it and when not | – |

## Preconditions
- No folder `.claude/agents/<agent-name>/` yet; the name does not clash with a command or with `consultant`.

## Steps
1. Ask up to 5 questions if needed, each with a default: task prefix (e.g. `[Legal]`), client and / or personal work,
   tools (built-in only, or connectors → no `tools:` line), what it must never do, its first skills.
2. Fill the template: frontmatter `name`, `description` ("Use this agent when … Do not use for …"), `tools`
   (least privilege, always with `Skill`), `disallowedTools`, `model: inherit`, `skills:` block list; the sections
   Role & Persona · Scope & Permissions (Allowed Directories, Forbidden Actions) · Startup & Context Protocol ·
   Step-by-Step Workflow (Analyze, Plan / Execute, Verify, Update Memory) · Guardrails & Constraints ·
   Output & Handoff Format (the CLAUDE.md return format + `NEXT AGENT / ACTION`).
3. Create its first skill(s) with `/wakil.new-skill <agent-name> …` (at least one), and list them in `skills:`.
4. Add the agent to: the manager's delegation list (manager.md › Plan / Execute), the team table in `CLAUDE.md`,
   `/wakil.do` and `/wakil.agent` agent lists, README "How the agents work".
5. Run `node tools/sync-ai-tools.cjs` (Cursor / Codex mirrors) and fix warnings. Restart Claude Code to load it.

## Rules
- Generic only (shared in git): no client names, people or data.
- Golden rules apply to every new agent; it can never approve, send or publish on its own.

## Output
Agent path · tools and disallowed tools · skills · files updated · sync result · how to call it (`/wakil.agent <name> …`).

## Schedulable
No.

## Examples
- `/wakil.new-agent legal-checker Relit les CGV et mentions légales et signale les risques ; ne donne pas d'avis juridique définitif`
- `/wakil.new-agent data-analyst Analyse des exports CSV et produit des tableaux de bord`
