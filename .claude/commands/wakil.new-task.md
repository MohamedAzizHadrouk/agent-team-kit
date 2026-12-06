---
description: Draft a complete task file in Proposed (team, executor, assignee, reviewers, criteria) – shown in the Wakil Desktop Kanban
argument-hint: <entity-slug> <project-slug|none> <task description>
---
# /wakil.new-task – Draft a task

Act as the **manager** (`.claude/agents/manager/manager.md`). Arguments: `$ARGUMENTS`

## Purpose
Turn a short description into a complete, verifiable task file in 📥 `proposed`. The owner then reviews and
approves it (`/wakil.task … status approved` or "approve T-NNN"); it shows in the Wakil Desktop Kanban.

## Arguments
| Argument | Required | Values | Default |
|---|---|---|---|
| `<entity-slug>` | yes | slug from the registry | focus |
| `<project-slug>` | yes | a folder under `projects/` or `none` | focus |
| `<description>` | yes | free text: what, who, reviewers, dates, anything known | – |

## Preconditions
- If a project is given, `projects/<project>/PROJECT.md` exists (else propose `/wakil.new-project` first).

## Steps
1. Read ENTITY, POSITION, RULES, ORG, the PROJECT.md (if any) and PEOPLE.md (names only).
2. Decide from the description: **executor** (🤖 agent specialist or 👤 human), **team**, **assignee** (name in
   PEOPLE.md), **reviewers** (names, `project default`, or none), **priority**, **due** (optional). If anything is
   unclear → ask (max 5 questions, each with a suggested default) before creating.
3. Create `projects/<project>/tasks/T-NNN-<short-slug>.md` (no project → `entities/<slug>/tasks/`) from
   `entities/_templates/task.md` (skill `manager-task-files`): next free id, `status: proposed`, title
   `[Dev|UI/UX|Marketing|Media|Brand] …` or `[Human] <Team> – …`, executor, agent, assignee, reviewers, team,
   priority, due, goal, context, deliverable, constraints and languages.
4. Add 3–8 verifiable **Acceptance criteria**. Status log: `- <date> – proposed – manager`.

## Rules
- Create in `proposed` only – never `approved`.
- Names only; never emails or phone numbers in task files.
- Never invent facts in the goal or criteria.

## Output
The task path and id, a 3-line summary, and anything the owner must check.

## Schedulable
No.

## Examples
- `/wakil.new-task acme brand-book Media: templates de posts LinkedIn avec la nouvelle charte, relecture Jane Doe`
- `/wakil.new-task acme none Human: Jane prépare le calendrier éditorial de décembre`
