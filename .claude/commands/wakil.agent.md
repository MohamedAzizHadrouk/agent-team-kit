---
description: Call one agent by name to do a task now (direct mode) – it uses its own skills; no task file
argument-hint: <agent> [<entity-slug|personal> [project|none]] <task>
---
# /wakil.agent – Call an agent to do a task

Act as the **manager** (`.claude/agents/manager/manager.md`). Arguments: `$ARGUMENTS`

## Purpose
Give a task straight to the agent you choose. The agent works with its own skills (its `skills:` list and its
`<agent>-*` skills that match). Same as `/wakil.do --agent <agent>`, with the agent as the first word.

## Arguments
| Argument | Required | Values | Default |
|---|---|---|---|
| `<agent>` | yes | a folder in `.claude/agents/` (`brand`, `ui-ux`, `fullstack-devops`, `marketing`, `media`, `learning-coach`, `news-curator`, `advisor`, `manager`, or one you added) | – |
| `<entity-slug>` | no | slug from `entities/`, or `personal` | focus; no focus → ask |
| `[project]` | no | a folder under the entity's `projects/`, or `none` | focus project, else `none` |
| `<task>` | yes | free text: what to do, constraints, files or links | – |

## Preconditions
- The agent exists (unknown → list the agents with their one-line description, ask).
- `learning-coach` and `news-curator` work only on `personal`; `advisor` is read-only.

## Steps
1. Resolve the agent, then entity / project exactly like `/wakil.do` (explicit > focus); load only that context.
2. Missing context the agent needs → ask first (max 5 questions, each with a default).
3. Brief the agent (skill `manager-write-brief`) with first lines `MODE: direct` · `Client: <slug>` ·
   `Project: <slug|none>` · `Agent: <name>` – no `TASK:` line – then the task, the files it may read and the expected
   deliverable. `manager` → do it yourself.
4. Check the return (skill `manager-deliverable-review`); `NEEDS_INFO` → ask the owner; save decisions in the
   client's files; update the checkpoint (`manager-checkpoints`).

## Rules
- No plan, no task file (tracking → `/wakil.new-task` or `/wakil.plan --agent <agent>`).
- Approval gates (golden rule 4) still apply; one client at a time; no PEOPLE.md data in the brief.

## Output
Agent · summary · deliverables (paths / links) · how to verify · open questions · approvals needed ·
`NEXT AGENT / ACTION`. Last line: `Tracking: none (direct).`

## Schedulable
No – the agent may need answers or approvals.

## Examples
- `/wakil.agent ui-ux maquette mobile de l'écran de connexion`
- `/wakil.agent marketing acme website 5 posts LinkedIn pour le lancement`
- `/wakil.agent advisor je dois choisir entre deux offres de mission`
