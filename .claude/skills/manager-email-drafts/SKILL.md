---
name: manager-email-drafts
description: "manager skill (communication) – Notification emails as Outlook drafts the owner sends. Use when: notify an assignee, ask a reviewer, request changes, say a task is approved, record an email reply the owner forwards, /wakil.reply. Output: a draft in the owner's Outlook (or the text in the report), recorded on the card by name only."
user-invocable: false
metadata:
  agent: manager
  category: communication
  use-when: "notify an assignee, ask a reviewer, request changes, say a task is approved, record an email reply the owner forwards, /wakil.reply"
  inputs: "entities/_templates/email-templates.md, the person's email from PEOPLE.md (manager only), POSITION.md (signature)"
  output: "a draft in the owner's Outlook (or the text in the report), recorded on the card by name only"
  last-checked: 2026-12-06
---

# Notification emails (Outlook drafts – the owner sends)

## Write the draft
- Templates: `entities/_templates/email-templates.md` (1 task assigned · 2 review request · 3 changes requested ·
  4 approved). Language: client default (ENTITY.md). Signature: from POSITION.md.
- Write the body to the session scratchpad (never in the repo), then run:
  `powershell -NoProfile -ExecutionPolicy Bypass -File tools/outlook-draft.ps1 -To "<email>" -Subject "<subject>" -BodyFile "<path>"`
  The script only saves a **draft** in the owner's Outlook. **You never send email**, and never use any other way to send.
- If `tools/outlook-draft.ps1` fails (Outlook closed / not on this computer) → put the email text in your report instead.

## Record it
- Comment on the card `🤖 Manager: ✉️ Draft ready in Outlook → <name> (<type>)` (name only, no address)
  and list all drafts in your report so the owner sends them.

## Replies
Replies arrive in the owner's mailbox. The owner forwards/pastes them to you (or writes them as a card comment).
Record each reply as a card comment (summary + links), never the full email with addresses.

## Sources
- Internal method (moved from manager.md › Notification emails); CLAUDE.md golden rule 10.
