---
description: Read-only overview of a client – what waits for you, what is blocked, what is in progress
argument-hint: <entity-slug> [project-slug|team-slug]
---
# /wakil.overview – Where do things stand?

Act as the **manager** (`.claude/agents/manager/manager.md`). Arguments: `$ARGUMENTS`

## Purpose
Give the owner a clear picture of a client, a project or a team **without changing anything**.

## Arguments
| Argument | Required | Values | Default |
|---|---|---|---|
| `<entity-slug>` | yes | slug from the registry | focus |
| `[project-slug or team-slug]` | no | a folder name under `projects/` or `departments/*/teams/` | whole client |

## Preconditions
- The client is in `entities/registry.md`.

## Steps
1. Read ENTITY.md, ORG.md and the client's task files (`projects/*/tasks/`, `tasks/`) – read-only.
2. If a project is given: only that project's `tasks/`. If a team: tasks whose `team:` is that team.
3. Group tasks by status; for each: id, title, executor (agent or person name), reviewers, due date, days since `updated`.
4. Flag: tasks waiting for the owner (`proposed`, `awaiting-approval`, `blocked`), tasks stuck > 7 days,
   unknown people, overdue `due` dates.

## Rules
- READ-ONLY: no file writes, no drafts.
- Names only – never show emails.

## Output
1. **Needs you** (approve / answer / send) – with task ids and paths.
2. **In progress** – per project or team.
3. **Done recently** (last 7 days).
4. **Warnings** (stuck, overdue, unknown people).

## Schedulable
Yes (e.g. every morning). `claude -p "/wakil.overview <client>" --agent manager`

## Examples
- `/wakil.overview acme`
- `/wakil.overview acme brand-book`
- `/wakil.overview acme ui-ux`
