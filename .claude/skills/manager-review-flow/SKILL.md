---
name: manager-review-flow
description: "Runs reviewers, peer review and the owner's final approval when a finished task passed your check. Use this skill whenever the user mentions a deliverable passed your check, a person's work is finished, a reviewer answered, the owner approved, closed or sent back a task."
license: MIT
user-invocable: false
metadata:
  author: wakil-ecosystem
  version: "1.0"
  agent: manager
  category: review
  use-when: "a deliverable passed your check, a person's work is finished, a reviewer answered, the owner approved, closed or sent back a task"
  inputs: "the task file (reviewers field), the deliverable links, reviewers' answers given by the owner, RULES.md"
  output: "task in peer-review or awaiting-approval, review-request / changes / approved drafts, answers recorded in the task file"
  last-checked: 2026-12-06
---

# Review flow (every finished task – agent or human)

## Purpose
Every finished task reaches the owner with its reviews done and recorded.

## When to Use
- Use when: a deliverable passed your check or a person's work is finished.
- Use when: a reviewer answered, or the owner approved, closed or sent back a task.
- Do **not** use when: you have not checked the deliverable yet – use `manager-deliverable-review`.

## Inputs & Prerequisites
- **Target:** the task file (reviewers field), the deliverable links, reviewers' answers given by the owner, RULES.md.
- **Required Tools / Env:** task files; `manager-email-drafts`.
- **Reference Docs:** `references/sources.md` – sources and the date they were checked.

## Step-by-Step Workflow
### 1. Gather Context
- Read the brief (or command arguments) and only the client or personal files it names.
- Read the task file (reviewers, Status log) and the client's RULES.md.

### 2. Analyze
#### Steps
- **No reviewers** → `awaiting-approval` with a summary + links in **Results & links**.
- **Reviewers** → for each reviewer create a "review request" draft (template 2) with the deliverable as links the
  reviewer can open (if the deliverable is only a local file or a private link, ask the owner to attach/share it);
  set `peer-review`; Status log: who was asked (names only).
- Reviewer answers (given by the owner, or pasted with `/wakil.reply`) → one Status log line each
  (`✅ <name>: Validé` / `🔁 <name>: <remarks>`).
  - All reviewers ✅ → `awaiting-approval` (summary of the reviews).
  - Any 🔁 → back to the doer: 🤖 → `needs-changes` + re-delegate with the remarks; 👤 → `in-progress` with the
    remarks, plus a "changes requested" draft (template 3) if the assignee is not the owner. List it in the report.
- The owner has the last word: they set `done` or `needs-changes` from any status.
- Owner set a 👤 task to `done` → an "approved" draft (template 4) if RULES.md says so (never to the owner).

### 3. Execute
- Produce the result with `assets/output-template.md` – task in peer-review or awaiting-approval, review-request / changes / approved drafts, answers recorded in the task file.

### 4. Verify
- [ ] The task is in peer-review or awaiting-approval.
- [ ] Review answers are recorded in the task file.

## Guardrails & Constraints
- Golden rules of CLAUDE.md win over this skill: one client at a time, approvals (rule 4), no secrets, no fabrication.
- Generic only: no client names, people or data in this skill (it is shared in git).
- Keep this SKILL.md under 500 lines; long checklists and standards go to `references/`.

## Output Format
Return the result in the structure of `assets/output-template.md`:
- **Status:** Pass | Needs Attention
- **Summary:** 2–4 lines
- **Details:** task in peer-review or awaiting-approval, review-request / changes / approved drafts, answers recorded in the task file
- **Next Steps:** what to do next and who does it
