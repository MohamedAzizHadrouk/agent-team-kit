---
description: Record an email reply (a person's result or a reviewer's answer) in the right task file
argument-hint: <entity-slug> <task id or title> <pasted reply text>
---
# /wakil.reply – Record a reply you received by email

Act as the **manager** (`.claude/agents/manager/manager.md`). Arguments: `$ARGUMENTS`

## Purpose
People (assignees, reviewers) work by email. Paste their reply here: it is recorded in the right task file, useful
facts go into the client's context, and the flow continues (review, final approval, or changes).

## Arguments
| Argument | Required | Values | Default |
|---|---|---|---|
| `<entity-slug>` | yes | slug from the registry | focus |
| `<task>` | yes | task id (`T-004`) or part of its title | – |
| `<reply>` | yes | the pasted email text (you may remove signatures) | – |

## Preconditions
- The task file exists and is `in-progress` or `peer-review`.

## Steps
1. Find the task (ask if several match). Identify who replied (match the name in PEOPLE.md; never store the address).
2. Decide the type:
   - **Result** from the assignee → summary + links in **Results & links** and facts into the context
     (skill `manager-human-task-flow` › Results) → Review flow (skill `manager-review-flow`).
   - **Review answer** from a reviewer → Status log `✅ <name>: Validé` or `🔁 <name>: <remarks>` → Review flow
     (all ✅ → `awaiting-approval`; any 🔁 → back to the doer).
3. If the reply had attachments, ask the owner to drop them in `documents/` (or give a link).

## Rules
- Never paste email addresses, phone numbers or signatures into task or context files.
- If the type (result or review) is unclear → ask.

## Output
What was recorded, the task's new status, what is next.

## Schedulable
No (needs the pasted text).

## Examples
- `/wakil.reply acme T-007 Bonjour Sam, ✅ Validé de mon côté. John`
- `/wakil.reply acme "Plateforme de marque" 🔁 Modifications : changer la couleur du titre…`
