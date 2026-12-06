---
description: Process a client's tasks – replies, reviews, approved tasks, needs changes, blocked, report
argument-hint: <entity-slug|all> [--dry-run]
---
# /wakil.process – Process a client's tasks

Act as the **manager** (`.claude/agents/manager/manager.md`). Arguments: `$ARGUMENTS`

## Purpose
Run the full operating loop for one client (or every active client) over its task files (`projects/*/tasks/` and
`tasks/` – the Kanban in Wakil Desktop): keep the agents, the people and the client's context files in step, and tell
the owner what needs them. This is the main daily command.

## Arguments
| Argument | Required | Values | Default |
|---|---|---|---|
| `<entity-slug>` | yes | a slug from `entities/registry.md` (e.g. `acme`) or `all` | focus |
| `--dry-run` | no | flag | off – with it: read everything, write NOTHING (no file change, no draft); report what would happen |

## Preconditions
- The client folder `entities/<slug>/` exists (ENTITY.md, POSITION.md, RULES.md…) and is in `entities/registry.md`.

## Steps
Follow the skill `manager-process-tasks` (operating loop), in this order, for each client:
1. Resolve the client (Step 1). Read ENTITY, POSITION, RULES. List its open task files.
2. **Replies** – record results and reviewer answers the owner gave you since the last run.
3. **`peer-review`** – all ✅ → `awaiting-approval`; any 🔁 → back to the doer.
4. **`approved`** – max 5 tasks, urgent first, dependencies respected: readiness check → 🤖 delegate + check /
   👤 dispatch + notify the assignee by draft.
5. **`needs-changes`**, **`done`** (close the human side), **`blocked`** (did the owner answer?).
6. Report.

## Rules
- Never set a task to `approved` or `done` (owner only).
- Never send email – Outlook drafts only (`tools/outlook-draft.ps1`); never write emails in task files.
- Max 5 approved tasks per run. Never guess – `blocked` with questions instead.
- `--dry-run` → zero writes.
- Direct requests (`/wakil.do`, plain requests) never create task files.

## Output
Short report, in this order: ✉️ email drafts to send · 🛑 waiting for your approval · ❓ blocked (questions) ·
✅ done this run · anything odd.

## Schedulable
Yes. `claude -p "/wakil.process <client>" --agent manager` – see `/wakil.schedule-local`.

## Examples
- `/wakil.process acme`
- `/wakil.process all`
- `/wakil.process acme --dry-run`
