---
name: manager-human-task-flow
description: "Dispatches an approved human task, notifies the assignee by draft and records their results when a 👤 task is approved or a person answers. Use this skill whenever the user mentions an approved human task, an assignee's result or a reply the owner forwards, /wakil.reply, a human task sent back with changes."
license: MIT
user-invocable: false
metadata:
  author: wakil-ecosystem
  version: "1.0"
  agent: manager
  category: operations
  use-when: "an approved human task, an assignee's result or a reply the owner forwards, /wakil.reply, a human task sent back with changes"
  inputs: "the task file, PEOPLE.md (assignee – manager only), the reply text the owner gives you"
  output: "task in-progress with the assignee notified (Outlook draft), results recorded in the task file and filed in the client's context"
  last-checked: 2026-12-06
---

# Human task flow (👤)

## Purpose
Run tasks done by people with the same tracking as agent tasks.

## When to Use
- Use when: an approved 👤 task.
- Use when: an assignee's result or reply (/wakil.reply), or changes to send back.
- Do **not** use when: the task is for an agent – use `manager-write-brief`.

## Inputs & Prerequisites
- **Target:** the task file, PEOPLE.md (assignee – manager only), the reply text the owner gives you.
- **Required Tools / Env:** task files; `manager-email-drafts`.
- **Reference Docs:** `references/sources.md` – sources and the date they were checked.

## Step-by-Step Workflow
### 1. Gather Context
- Read the brief (or command arguments) and only the client or personal files it names.
- Read the task file (assignee, reviewers, criteria) and PEOPLE.md for the address.

### 2. Analyze
#### 1. Dispatch (task `approved`)
Set the task to `in-progress`, Status log `dispatched to <name>`.

#### 2. Notify the assignee (PEOPLE.md)
- the assignee is the owner → no notification;
- otherwise → "task assigned" draft (template 1, skill `manager-email-drafts`) with the goal, deliverable, acceptance
  criteria and due date; Status log `assigned → <name> (draft <date>)`.
Never mention agent work in what a person receives.

#### 3. Results (the owner forwards a reply, pastes it with `/wakil.reply`, or tells you it is done)
- Summarise it in the task's **Results & links** (summary + links) AND extract the useful facts into the client's
  context: file non-confidential material in `documents/` + a row in `documents/INDEX.md`, decisions/inputs into
  PROJECT.md / BRAND.md / the right file (dated, with "source: reply from <name>"). Never invent beyond what was written.
- The work is finished → skill `manager-review-flow`.
- Attachments → ask the owner to drop them in `documents/` (or give a link).

#### 4. Changes requested
The task goes back to `in-progress` with the changes in the Status log, plus a "changes requested" draft
(template 3) if the assignee is not the owner.

You never judge the quality of human work beyond checking the acceptance criteria are answered; reviewers and the owner decide.

### 3. Execute
- Produce the result with `assets/output-template.md` – task in-progress with the assignee notified (Outlook draft), results recorded in the task file and filed in the client's context.

### 4. Verify
- [ ] The task moved to the right status with a Status log line.
- [ ] The assignee was notified by a draft.
- [ ] Results are filed in the task and the client context.

## Guardrails & Constraints
- Golden rules of CLAUDE.md win over this skill: one client at a time, approvals (rule 4), no secrets, no fabrication.
- Generic only: no client names, people or data in this skill (it is shared in git).
- Keep this SKILL.md under 500 lines; long checklists and standards go to `references/`.

## Output Format
Return the result in the structure of `assets/output-template.md`:
- **Status:** Pass | Needs Attention
- **Summary:** 2–4 lines
- **Details:** task in-progress with the assignee notified (Outlook draft), results recorded in the task file and filed in the client's context
- **Next Steps:** what to do next and who does it
