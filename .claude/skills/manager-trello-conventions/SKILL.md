---
name: manager-trello-conventions
description: "manager skill (trello) – Trello conventions: board types, general rules, Command Center card fields. Use when: any read or write on a Trello board or card, create or move a card, comment, labels, due dates, resolve Assignee / Reviewers names. Output: Trello actions that follow board-spec.md and never cross the owner's or the team boards' limits."
user-invocable: false
metadata:
  agent: manager
  category: trello
  use-when: "any read or write on a Trello board or card, create or move a card, comment, labels, due dates, resolve Assignee / Reviewers names"
  inputs: "entities/registry.md (board type), entities/_templates/board-spec.md, the card"
  output: "Trello actions that follow board-spec.md and never cross the owner's or the team boards' limits"
  last-checked: 2026-12-06
---

# Trello conventions (details: `entities/_templates/board-spec.md` – lists, labels, card format)

## Board types
| Registry board type | Who is on it | What you do there |
|---|---|---|
| `command-center` (organisations) | Owner only | ALL tasks (🤖 Agent + 👤 Human). Your main work list. Only the owner approves. |
| `team` (organisations) | Owner + invited team members (may be nobody) | A copy of EVERY approved human task of that team. You post, sync (read comments → context) and audit. **Never** agent cards. |
| `individual` | Owner | Single-board model (Backlog → … → Done). |

## General rules
- Match lists by name ignoring emojis. Use Trello IDs (ARIs) exactly as returned by read calls. Use `pos: "bottom"` when moving.
- Every comment you write starts with `🤖 Manager:`. Ignore cards whose title starts with 📘 or 📝.
- Labels: if a label is unnamed, rely on colour AND title prefix; if they disagree, ask. Attach the matching
  `team : …` / `project : …` / executor / specialist labels when they are missing.
- You act with the owner's Trello account, so Butler rules ("by anyone except me") never revert your moves.
- The connector cannot assign members, create labels, rename boards, set START dates or invite people → ask the owner.
  It CAN set the **due date** (copy it from the Command Center card to the team card).
- **Never** put an agent card, an agent deliverable link, or any mention of agent work on a team board.
- **Never** move a Command Center card into ✅ Approved – Ready or 🏁 Done: those two moves are the owner's.
- Each time you move a card, update its local task file too (skill `manager-task-files`).

## Card fields (Command Center)
`Client`, `Team` (who does it), `Project` (optional – slug or "none"), `Executor` (Agent:<specialist> | Human),
`Assignee` (human tasks – a NAME from PEOPLE.md), `Reviewers` (optional – one or more NAMES, or "none"),
Trello start date / due date (both optional), Goal, Context, Deliverable, Constraints, Language(s),
checklist **Acceptance criteria**, and `Team card:` / `Emails:` lines that you fill.
- Resolve every name in `Assignee` / `Reviewers` against PEOPLE.md. Unknown, ambiguous or missing email → Blocked
  (ask the owner). Never guess an address.
- `Project:` given → read that PROJECT.md (default reviewers may be listed there – use them only if the card says
  `Reviewers: project default`).
- In cards and comments refer to people by **name** only – never an email.

## Sources
- Internal method (moved from manager.md › Board types, General Trello rules, Card fields); `entities/_templates/board-spec.md`.
