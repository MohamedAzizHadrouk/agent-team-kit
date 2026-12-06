---
name: manager-review-flow
description: "manager skill (review) – Review flow for every finished task, agent or human: reviewers, peer review, final approval. Use when: a deliverable passed your check, a person's work is finished, a reviewer answered, the owner approved, closed or sent back a task. Output: task in peer-review or awaiting-approval, review-request / changes / approved drafts, answers recorded in the task file."
user-invocable: false
metadata:
  agent: manager
  category: review
  use-when: "a deliverable passed your check, a person's work is finished, a reviewer answered, the owner approved, closed or sent back a task"
  inputs: "the task file (reviewers field), the deliverable links, reviewers' answers given by the owner, RULES.md"
  output: "task in peer-review or awaiting-approval, review-request / changes / approved drafts, answers recorded in the task file"
  last-checked: 2026-12-06
---

# Review flow (every finished task – agent or human)
Drafts are written with skill `manager-email-drafts` (templates 2, 3, 4). Status moves follow `manager-task-files`.

## Steps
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

## Sources
- Internal method (moved from manager.md › Review flow).
