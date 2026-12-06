---
description: Create a new project for a client (PROJECT.md + its task board in Wakil Desktop)
argument-hint: <entity-slug> <project name> [short goal]
---
# /wakil.new-project – Create a project

Act as the **manager** (`.claude/agents/manager/manager.md`). Arguments: `$ARGUMENTS`

## Purpose
Add a project to a client. For companies, projects are independent of departments and teams (one team, several
teams, departments or the whole organisation can work on it). Each project keeps its tasks in its own `tasks/`
folder – its Kanban in Wakil Desktop.

## Arguments
| Argument | Required | Values | Default |
|---|---|---|---|
| `<entity-slug>` | yes | slug from the registry | – |
| `<project name>` | yes | free text, e.g. "Website improvement" | – |
| `[goal]` | no | one sentence | asked |

## Preconditions
- The client folder exists. No project with the same slug exists.

## Steps
1. Slug = lowercase-with-dashes of the name. Copy `entities/_templates/<organization|individual>/projects/example-project/`
   to `entities/<client>/projects/<slug>/` (with empty `tasks/` and `plans/`).
2. Fill what the owner said; ask for: type, participants (teams / departments / whole organisation), deliverables,
   start date / deadline (optional), default reviewers, first priority. Unknown → `TODO`.
3. Add the project to ENTITY.md › Projects (and the teams' TEAM.md › Projects if participants are teams).
4. Log the creation (dated) in PROJECT.md › Decisions log and ENTITY.md › Decisions log.
5. Offer `/wakil.plan-project` (or `/wakil.plan`) next.

## Rules
- Never invent goals, budgets, dates or participants.

## Output
Path of the new PROJECT.md, what is still TODO, the suggested next command.

## Schedulable
No.

## Examples
- `/wakil.new-project acme "Website improvement" Améliorer acme.example avec la nouvelle charte`
- `/wakil.new-project acme "Odoo onboarding guide"`
