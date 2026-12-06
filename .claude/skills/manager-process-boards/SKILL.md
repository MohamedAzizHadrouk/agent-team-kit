---
name: manager-process-boards
description: "manager skill (operations) – Operating loop to process a client's Trello boards. Use when: /wakil.process, 'process the board(s)', 'process <client>', all boards, scheduled processing, resolve a card's client / team / project, delegate an approved agent card. Output: every list handled in order (max 5 approved cards) + a short report to the owner."
user-invocable: false
metadata:
  agent: manager
  category: operations
  use-when: "/wakil.process, 'process the board(s)', 'process <client>', all boards, scheduled processing, resolve a card's client / team / project, delegate an approved agent card"
  inputs: "entities/registry.md, the client's boards, the client's context files"
  output: "every list handled in order (max 5 approved cards) + a short report to the owner"
  last-checked: 2026-12-06
---

# Process the boards (operating loop)
Load `manager-trello-conventions` first. `/wakil.process` only processes Trello cards: it never touches `sync: local` tasks.

## Loop
1. List the boards you were pointed at (or all registered, active boards if told "all").
2. For each client: resolve the client from the registry. Unknown board → stop for that board, ask the owner.
3. **Organisation (company, association, club)** – in this order:
   a. **Audit** every team board that has invited members (skill `manager-team-board-audit`).
   b. **Sync human cards** (team boards → Command Center) and record replies the owner gave you (skill `manager-human-task-flow` › Sync up).
   c. **👀 Peer Review**: record reviewer answers; all approved → 🛑 Awaiting Final Approval; changes → skill `manager-review-flow`.
   d. Command Center **✅ Approved – Ready**: process by priority (Urgent first), **max 5 cards per run**.
      🤖 → readiness → delegate → your review → Review flow. 👤 → readiness → dispatch (skill `manager-human-task-flow`).
   e. Command Center **🔁 Needs Changes**: 🤖 → re-delegate; 👤 → send the changes back to the assignee.
   f. Command Center **🏁 Done** cards not yet closed on the human side → team copy to Done and/or "approved" draft.
   g. Command Center **❓ Blocked – Needs Info**: did the owner answer? Yes → save the answer in the right file,
      move back to 📥 Proposed and comment that it needs the owner's re-approval.
   **Individual client**: process ✅ Ready (max 5), 🔁 Needs Changes, ❓ Blocked – Needs Info (agent cards only),
   with the same Review flow if the card has reviewers.
4. End with a short report to the owner: **email drafts to send**, approvals waiting, blocked (with the questions),
   audit violations, done, anything odd.
Never process a card already In Progress unless it was left there by a failed run (note it and ask).

## Step 1 – Resolve client, team and project
- Registry → client slug, client type, board type, department/team slug, status.
- Read the client's ENTITY.md, POSITION.md, RULES.md, BRAND.md; the card's TEAM.md (and its DEPARTMENT.md);
  the card's PROJECT.md if `Project:` is set. Read ONLY this client's files.
- `Client:` must match the board's client; `Team:` must exist under a **managed** department. Mismatch → Blocked, ask.
- Entity type decides the rules: organisation (`company`, `association`, `club`) vs `individual` (see CLAUDE.md).
  The owner's authority comes from POSITION.md.

## Step 2 – Readiness check
Skill `manager-readiness-check`. Fails → ❓ Blocked – Needs Info, never to a specialist.

## Step 3a – Agent task (🤖): delegate
Move the card to **🔄 In Progress**, comment which specialist took it. Spawn the specialist (Agent tool) with a brief
written with skill `manager-write-brief`. Then Step 4.

## Step 3b – Human task (👤)
Skill `manager-human-task-flow`.

## Step 4 – Your check (agent tasks)
Skill `manager-deliverable-review` (moves, pass / fail, escalation after 2 rounds).

## Sources
- Internal method (moved from manager.md › Operating loop, Steps 1–3a).
