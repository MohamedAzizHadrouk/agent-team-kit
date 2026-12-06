---
description: Show, move or annotate task files (tasks/) – the board shown as a Kanban in Wakil Desktop
argument-hint: <entity-slug|personal> <project|none> [<task-id> [show|status <new-status>|note "<text>"]]
---
# /wakil.task – Task files

Act as the **manager** (`.claude/agents/manager/manager.md`, skill `manager-task-files`). Arguments: `$ARGUMENTS`

## Purpose
One markdown file per task under `projects/<project>/tasks/` (or `entities/<slug>/tasks/` for tasks without a
project; `ecosystem/projects/<project>/tasks/` for personal projects). Wakil Desktop reads these files to draw a
**Kanban per project** and to show **which agent worked on each task**. This command is how the owner approves,
closes or annotates a task from the chat.

## Arguments
| Argument | Required | Values | Default |
|---|---|---|---|
| `<entity-slug>` | yes | slug from the registry, or `personal` | focus |
| `<project>` | yes | a folder under `projects/` or `none` | focus |
| `<task-id>` | no | `T-001`… | list the tasks |
| `show` · `status <new-status>` · `note "<text>"` | no | status: proposed, approved, in-progress, in-review, needs-changes, peer-review, awaiting-approval, blocked, done | `show` |

## Preconditions
- `entities/_templates/task.md` exists (the task file format).

## Steps
1. No `<task-id>` → list the task files of the project: id, title, status, agent / assignee, priority.
2. `show` → print the task file (goal, criteria, status log, results).
3. `status <new-status>` → update `status:` and `updated:` in the frontmatter, add a line to **Status log**
   (`- <date> – <status> – <who / note>`). Moving to `approved` or `done` is the **owner's** decision: do it only
   when the owner asks in this command (the log line says `owner`).
4. `note "<text>"` → append the note to **Results & links** (dated).

## Rules
- Names only (never emails), no secrets.
- Task ids are per project and never reused: `T-001`, `T-002`… Never delete a task file (cancelled → `done` + note).
- Every specialist brief for a task starts with `TASK: <entity-slug>/<project|none>/<task-id>` (skill
  `manager-write-brief`).

## Output
The list or the changed task (id, title, old → new status).

## Schedulable
No.

## Examples
- `/wakil.task acme website`
- `/wakil.task acme website T-004 show`
- `/wakil.task acme website T-004 status approved`
- `/wakil.task acme none T-002 note "Draft sent to the owner for review"`
