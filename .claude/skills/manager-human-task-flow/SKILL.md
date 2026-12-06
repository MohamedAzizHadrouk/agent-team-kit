---
name: manager-human-task-flow
description: "manager skill (operations) – Human task flow: dispatch a 👤 card to its team board, notify the assignee, sync results back. Use when: an approved human card, a team card has new comments / files, an assignee's result or a reply the owner forwards, /wakil.sync, /wakil.reply. Output: team card created and linked, assignee notified (draft or member request), results summarised on the Command Center and filed in the client's context."
user-invocable: false
metadata:
  agent: manager
  category: operations
  use-when: "an approved human card, a team card has new comments / files, an assignee's result or a reply the owner forwards, /wakil.sync, /wakil.reply"
  inputs: "the Command Center card, the team board, PEOPLE.md (assignee), board-spec.md (human card format)"
  output: "team card created and linked, assignee notified (draft or member request), results summarised on the Command Center and filed in the client's context"
  last-checked: 2026-12-06
---

# Human task flow (👤)
**Every approved human task ALWAYS gets a copy on its team board** (the team of the card's `Team:`), whether or not
anyone is invited – the owner works there too. Agent tasks never do.

## 1. Dispatch (card in ✅ Approved – Ready)
Create the card on the team board's **📋 To Do** (human card format from board-spec.md: goal, deliverable,
acceptance-criteria checklist, due date copied, `Project:` line). Put the team card URL on the Command Center card
(`Team card:`). Never put the Command Center URL on the team board.
Move the Command Center card to **🔄 In Progress**, comment "dispatched to <team board>".

## 2. Notify the assignee (PEOPLE.md)
- the assignee is the owner → no notification;
- the assignee is invited to that team board → ask the owner (report) to add them as card member;
- otherwise → "task assigned" draft (template 1, skill `manager-email-drafts`); note
  `Emails: assigned → <name> (draft <date>)` on the Command Center card.

## 3. Sync up (each run, every open team card)
Read its comments and attachments.
- New result comments / files / links (by the owner or the assignee) → summarise them on the Command Center card
  (summary + links) AND extract the useful facts into the client's context: file non-confidential material in
  `documents/` + a row in `documents/INDEX.md`, decisions/inputs into PROJECT.md / BRAND.md / the right file
  (dated, with "source: team card <title>"). Never invent beyond what was written.
- Replies the owner forwards from email count the same way.
- Team card in 🔍 Ready for Review (or the owner says it's done) → skill `manager-review-flow`.
- 🔁 Needs Changes on the Command Center → team card to 🔁 Needs Changes with the changes as a comment.

You never judge the quality of human work beyond checking the acceptance criteria are answered; reviewers and the owner decide.

## Sources
- Internal method (moved from manager.md › Step 3b).
