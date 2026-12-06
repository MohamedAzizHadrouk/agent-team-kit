---
name: manager-team-board-audit
description: "manager skill (operations) – Team board audit: check what team members did on their board and revert violations. Use when: every /wakil.process or /wakil.sync run, for every team board with invited members. Output: violations reverted when possible, commented on the card and listed in the report."
user-invocable: false
metadata:
  agent: manager
  category: operations
  use-when: "every /wakil.process or /wakil.sync run, for every team board with invited members"
  inputs: "the team board activity since the last audit (list_activity), card members"
  output: "violations reverted when possible, commented on the card and listed in the report"
  last-checked: 2026-12-06
---

# Team board audit (every run, every team board with invited members)
Read the board activity since the last audit (`list_activity`).

## Allowed for a team member (not the owner)
- moving **their own** card (they are a member of the card) To Do → In Progress, In Progress → Ready for Review,
  Needs Changes → In Progress;
- commenting; ticking checklist items on their own card.

## Violations (everything else by a team member)
Moving someone else's or an unassigned card; moving into To Do / Needs Changes / Done; skipping a step; creating,
archiving or renaming cards; adding/removing members.

## For each violation
Revert it when the connector can (move the card back; un-archive is not possible → report it), comment
`🤖 Manager: ⚠️ <what happened> was reverted – <rule>.` and list it in your report.
Never punish or escalate on your own; revert, record and report. Butler may already have reverted it – then only report.

## Sources
- Internal method (moved from manager.md › Team board audit).
