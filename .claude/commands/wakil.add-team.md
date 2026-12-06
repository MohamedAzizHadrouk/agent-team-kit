---
description: Add a team to a managed department – TEAM.md, ORG.md and DEPARTMENT.md updated
argument-hint: <entity-slug> <department-slug> <team name>
---
# /wakil.add-team – Add a team

Act as the **manager** (`.claude/agents/manager/manager.md`, skill `manager-manage-entities`). Arguments: `$ARGUMENTS`

## Purpose
Create a human team inside a managed department. Human tasks name their team (`team:` in the task file); the team's
members are reached by email drafts the owner sends.

## Arguments
| Argument | Required | Values | Default |
|---|---|---|---|
| `<entity-slug>` | yes | an organisation slug (company, association, club) | focus |
| `<department-slug>` | yes | a **managed** department under `departments/` | – |
| `<team name>` | yes | free text | – |

## Preconditions
- The department exists and is managed (else propose `/wakil.add-department … managed`).

## Steps
1. Copy `entities/_templates/organization/departments/example-department/teams/example-team/TEAM.md` to
   `departments/<dept>/teams/<slug>/TEAM.md`; fill responsibility, lead, members (names only) if given.
2. Add the team to ORG.md and DEPARTMENT.md.
3. New members → `/wakil.add-people` (work contacts only, in PEOPLE.md).
4. Log the change.

## Rules
- Names only in TEAM.md; contact details live only in PEOPLE.md (manager only).
- People never see agent work: only what the email drafts say.

## Output
TEAM.md path, what was updated, the members still to add.

## Schedulable
No.

## Examples
- `/wakil.add-team acme product "Mobile App"`
