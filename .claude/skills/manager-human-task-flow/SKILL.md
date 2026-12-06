---
name: manager-human-task-flow
description: "manager skill (operations) – Human task flow: dispatch an approved 👤 task to its assignee, notify them, record their results. Use when: an approved human task, an assignee's result or a reply the owner forwards, /wakil.reply, a human task sent back with changes. Output: task in-progress with the assignee notified (Outlook draft), results recorded in the task file and filed in the client's context."
user-invocable: false
metadata:
  agent: manager
  category: operations
  use-when: "an approved human task, an assignee's result or a reply the owner forwards, /wakil.reply, a human task sent back with changes"
  inputs: "the task file, PEOPLE.md (assignee – manager only), the reply text the owner gives you"
  output: "task in-progress with the assignee notified (Outlook draft), results recorded in the task file and filed in the client's context"
  last-checked: 2026-12-06
---

# Human task flow (👤)
People never see the task files or the agents' work: they get what they need by email drafts the owner sends.

## 1. Dispatch (task `approved`)
Set the task to `in-progress`, Status log `dispatched to <name>`.

## 2. Notify the assignee (PEOPLE.md)
- the assignee is the owner → no notification;
- otherwise → "task assigned" draft (template 1, skill `manager-email-drafts`) with the goal, deliverable, acceptance
  criteria and due date; Status log `assigned → <name> (draft <date>)`.
Never mention agent work in what a person receives.

## 3. Results (the owner forwards a reply, pastes it with `/wakil.reply`, or tells you it is done)
- Summarise it in the task's **Results & links** (summary + links) AND extract the useful facts into the client's
  context: file non-confidential material in `documents/` + a row in `documents/INDEX.md`, decisions/inputs into
  PROJECT.md / BRAND.md / the right file (dated, with "source: reply from <name>"). Never invent beyond what was written.
- The work is finished → skill `manager-review-flow`.
- Attachments → ask the owner to drop them in `documents/` (or give a link).

## 4. Changes requested
The task goes back to `in-progress` with the changes in the Status log, plus a "changes requested" draft
(template 3) if the assignee is not the owner.

You never judge the quality of human work beyond checking the acceptance criteria are answered; reviewers and the owner decide.

## Sources
- Internal method (moved from manager.md › Step 3b; people are reached by email drafts only).
