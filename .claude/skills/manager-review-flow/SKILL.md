---
name: manager-review-flow
description: "manager skill (review) – Review flow for every finished task, agent or human: reviewers, peer review, final approval. Use when: a deliverable passed your check, a team card is Ready for Review, a reviewer answered, the owner moved a card to Done or Needs Changes. Output: card in Peer Review or Awaiting Final Approval, review-request / changes / approved drafts, answers recorded."
user-invocable: false
metadata:
  agent: manager
  category: review
  use-when: "a deliverable passed your check, a team card is Ready for Review, a reviewer answered, the owner moved a card to Done or Needs Changes"
  inputs: "the card (Reviewers field), the deliverable links, reviewers' answers given by the owner, RULES.md"
  output: "card in Peer Review or Awaiting Final Approval, review-request / changes / approved drafts, answers recorded"
  last-checked: 2026-12-06
---

# Review flow (every finished task – agent or human)
Drafts are written with skill `manager-email-drafts` (templates 2, 3, 4).

## Steps
- **No reviewers** → move to **🛑 Awaiting Final Approval** with a summary + links.
- **Reviewers** → for each reviewer create a "review request" draft (template 2) with the deliverable as links the
  reviewer can open (if the deliverable is only a local file or a private link, ask the owner to attach/share it);
  move the card to **👀 Peer Review**; comment who was asked (names only).
- Reviewer answers (given by the owner) → comment each one (`✅ <name>: Validé` / `🔁 <name>: <remarks>`).
  - All reviewers ✅ → **🛑 Awaiting Final Approval** (summary of the reviews).
  - Any 🔁 → back to the doer: 🤖 → **🔁 Needs Changes** + re-delegate with the remarks; 👤 → team card to
    🔁 Needs Changes with the remarks as a comment, plus a "changes requested" draft (template 3) if the assignee is
    not the owner and not on Trello; Command Center card → 🔄 In Progress. List it in the report.
- The owner has the last word: they move the card to 🏁 Done or 🔁 Needs Changes from any list.
- Owner moved a 👤 card to 🏁 Done → team card to 🏁 Done, and an "approved" draft (template 4) if RULES.md says so
  (never to the owner).

## Sources
- Internal method (moved from manager.md › Review flow).
