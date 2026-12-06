---
name: manager-task-files
description: "manager skill (tracking) – Local task files (tasks/T-NNN-*.md) read by Wakil Desktop. Use when: create, move or update a task, a card moves, a specialist returns, /wakil.task, /wakil.plan, /wakil.new-task, a card you process has no task file. Output: the task file in step with the card (status, updated, agent / assignee, Status log, Results & links)."
user-invocable: false
metadata:
  agent: manager
  category: tracking
  use-when: "create, move or update a task, a card moves, a specialist returns, /wakil.task, /wakil.plan, /wakil.new-task, a card you process has no task file"
  inputs: "entities/_templates/task.md, the card or plan step, the specialist report"
  output: "the task file in step with the card (status, updated, agent / assignee, Status log, Results & links)"
  last-checked: 2026-12-06
---

# Local task files (`tasks/` – read by Wakil Desktop)

## Where and format
Every Trello card has a markdown twin, and local plans (`/wakil.plan`) have task files with no card (`sync: local`,
`trello: -`): `entities/<client>/projects/<project>/tasks/T-NNN-<slug>.md` (no project → `entities/<client>/tasks/`),
format `entities/_templates/task.md`. Created by `/wakil.new-task` (or `/wakil.task --import` for existing cards).
Missing task file for a card you process → create it first.

## Each time you move a card (or a local task changes)
- `status:` – one of proposed, approved, in-progress, in-review, needs-changes, peer-review, awaiting-approval, blocked, done;
- `updated:`, `agent:` / `assignee:`;
- one line in **Status log**;
- when a specialist returns: the deliverable links + report summary in **Results & links**.

## Rules
- `sync: local` tasks never touch Trello – not when planning, not when running, not in `/wakil.process`.
  Approvals and status changes for them are written in the Status log.
- You edit task / plan files yourself before or after a specialist's run, never during it (file locks).

## Sources
- Internal method (moved from manager.md › Local task files).
