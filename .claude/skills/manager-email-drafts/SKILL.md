---
name: manager-email-drafts
description: "Prepares notification emails as Outlook drafts the owner sends when someone must be notified or a reply is recorded. Use this skill whenever the user mentions notify an assignee, ask a reviewer, request changes, say a task is approved, record an email reply the owner forwards, /wakil.reply."
license: MIT
user-invocable: false
metadata:
  author: wakil-ecosystem
  version: "1.0"
  agent: manager
  category: communication
  use-when: "notify an assignee, ask a reviewer, request changes, say a task is approved, record an email reply the owner forwards, /wakil.reply"
  inputs: "entities/_templates/email-templates.md, the person's email from PEOPLE.md (manager only), POSITION.md (signature)"
  output: "a draft in the owner's Outlook (or the text in the report), recorded in the task file by name only"
  last-checked: 2026-12-06
---

# Notification emails (Outlook drafts – the owner sends)

## Purpose
Reach people only through drafts the owner sends – never send.

## When to Use
- Use when: an assignee or reviewer must be notified, or changes requested.
- Use when: the owner forwards or pastes a reply (/wakil.reply).
- Do **not** use when: nothing must be sent – just update the task with `manager-task-files`.

## Inputs & Prerequisites
- **Target:** entities/_templates/email-templates.md, the person's email from PEOPLE.md (manager only), POSITION.md (signature).
- **Required Tools / Env:** `tools/outlook-draft.ps1` (drafts only); PEOPLE.md (manager only).
- **Reference Docs:** `references/sources.md` – sources and the date they were checked.

## Step-by-Step Workflow
### 1. Gather Context
- Read the brief (or command arguments) and only the client or personal files it names.
- Read the task file and the right template in `entities/_templates/email-templates.md`; the address from PEOPLE.md.

### 2. Analyze
#### Write the draft
- Templates: `entities/_templates/email-templates.md` (1 task assigned · 2 review request · 3 changes requested ·
  4 approved). Language: client default (ENTITY.md). Signature: from POSITION.md.
- Write the body to the session scratchpad (never in the repo), then run:
  `powershell -NoProfile -ExecutionPolicy Bypass -File tools/outlook-draft.ps1 -To "<email>" -Subject "<subject>" -BodyFile "<path>"`
  The script only saves a **draft** in the owner's Outlook. **You never send email**, and never use any other way to send.
- If `tools/outlook-draft.ps1` fails (Outlook closed / not on this computer) → put the email text in your report instead.

#### Record it
- Status log of the task: `✉️ draft ready in Outlook → <name> (<type>)` (name only, no address),
  and list all drafts in your report so the owner sends them.

#### Replies
Replies arrive in the owner's mailbox. The owner forwards/pastes them to you (`/wakil.reply`).
Record each reply in the task file (summary + links), never the full email with addresses.

### 3. Execute
- Produce the result with `assets/output-template.md` – a draft in the owner's Outlook (or the text in the report), recorded in the task file by name only.

### 4. Verify
- [ ] A draft exists (or the text is in the report) – nothing was sent.
- [ ] The task file names the person, never the email.

## Guardrails & Constraints
- Golden rules of CLAUDE.md win over this skill: one client at a time, approvals (rule 4), no secrets, no fabrication.
- Generic only: no client names, people or data in this skill (it is shared in git).
- Keep this SKILL.md under 500 lines; long checklists and standards go to `references/`.

## Output Format
Return the result in the structure of `assets/output-template.md`:
- **Status:** Pass | Needs Attention
- **Summary:** 2–4 lines
- **Details:** a draft in the owner's Outlook (or the text in the report), recorded in the task file by name only
- **Next Steps:** what to do next and who does it
