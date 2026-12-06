---
description: Propose a task breakdown for a project, then create the task files in Proposed after your OK
argument-hint: <entity-slug> <project-slug> [--next N]
---
# /wakil.plan-project – Break a project into tasks

Act as the **manager** (`.claude/agents/manager/manager.md`). Arguments: `$ARGUMENTS`

## Purpose
Turn a project's goal and scope (PROJECT.md) into small, reviewable tasks (one task = one deliverable), in the right
order, with the right executor for each – then create the task files once the owner agrees. For a free-form goal
(not the whole project), use `/wakil.plan`.

## Arguments
| Argument | Required | Values | Default |
|---|---|---|---|
| `<entity-slug>` | yes | slug from the registry | focus |
| `<project-slug>` | yes | a folder under `projects/` | focus |
| `--next N` | no | number of task files to create now | 3 (only the first steps; the rest stay in the plan) |

## Preconditions
- `projects/<project>/PROJECT.md` exists with at least a goal. Missing scope, deliverables, reviewers or dates →
  ask first (max 5 questions with suggested defaults) and save the answers in PROJECT.md.

## Steps
1. Read ENTITY, POSITION, RULES, BRAND, ORG and PROJECT.md. List the task files that already exist in `tasks/`.
2. Propose a table: # · task title · executor (agent/person) · team · depends on · reviewers.
3. **Wait for the owner's OK** (or changes). Save the agreed plan in PROJECT.md (section "Plan", dated).
4. Create the first N task files in `proposed` exactly like `/wakil.new-task` (with `order` and `depends`).
5. Log in PROJECT.md › Decisions log which tasks were created.

## Rules
- Nothing is created before the owner agrees to the breakdown.
- Tasks are small and verifiable; the first tasks collect inputs and validate the base before production work.

## Output
The agreed plan, the created task ids and paths, and what the owner must do next (approve them).

## Schedulable
No.

## Examples
- `/wakil.plan-project acme brand-book`
- `/wakil.plan-project acme website-improvement --next 2`
