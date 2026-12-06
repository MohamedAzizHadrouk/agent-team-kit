---
name: manager-task-files
description: "Creates, moves and updates task files (the Kanban in Wakil Desktop) when a task is created, moves or a specialist returns. Use this skill whenever the user mentions create, move or update a task, a specialist returns, /wakil.task, /wakil.plan, /wakil.new-task, /wakil.plan-project, /wakil.process, resolve an assignee or reviewers."
license: MIT
user-invocable: false
metadata:
  author: wakil-ecosystem
  version: "1.0"
  agent: manager
  category: tracking
  use-when: "create, move or update a task, a specialist returns, /wakil.task, /wakil.plan, /wakil.new-task, /wakil.plan-project, /wakil.process, resolve an assignee or reviewers"
  inputs: "entities/_templates/task.md, the plan step or request, PEOPLE.md (names only), the specialist report"
  output: "the task file up to date (status, updated, agent / assignee, Status log, Results & links) and moved only within the manager's rights"
  last-checked: 2026-12-06
---

# Task files – the board (`tasks/`, read by Wakil Desktop)

## Purpose
Keep every task file correct: status, fields, Status log, results – moved only within the manager's rights.

## When to Use
- Use when: a task is created or moves (/wakil.task, /wakil.new-task, /wakil.plan, /wakil.process).
- Use when: a specialist returns, or an assignee / reviewers must be resolved.
- Do **not** use when: the whole client must be processed – use `manager-process-tasks`.

## Inputs & Prerequisites
- **Target:** entities/_templates/task.md, the plan step or request, PEOPLE.md (names only), the specialist report.
- **Required Tools / Env:** Read / Write task files; `entities/_templates/task.md`.
- **Reference Docs:** `references/sources.md` – sources and the date they were checked.

## Step-by-Step Workflow
### 1. Gather Context
- Read the brief (or command arguments) and only the client or personal files it names.
- Read the task file (or the template for a new one) and the project's tasks/ folder for the next number.

### 2. Analyze
#### Where and format
One markdown file per task: `entities/<client>/projects/<project>/tasks/T-NNN-<slug>.md` (no project →
`entities/<client>/tasks/`; personal project → `ecosystem/projects/<project>/tasks/`), format
`entities/_templates/task.md`. Created by `/wakil.new-task`, `/wakil.plan` or `/wakil.plan-project`.
Task ids are per project and never reused (`T-001`, `T-002`…). Never delete a task file: cancelled →
`status: done` + "cancelled" in the Status log.

#### Statuses (the Kanban columns)
| status | Meaning | Who moves a task here |
|---|---|---|
| `proposed` | drafted, waiting for the owner | manager |
| `approved` | the owner said go | **owner only** |
| `in-progress` | delegated to a specialist / dispatched to a person | manager |
| `in-review` | your check of the deliverable | manager |
| `needs-changes` | back to the doer with feedback | manager or owner |
| `peer-review` | waiting for the reviewers | manager |
| `awaiting-approval` | ready for the owner's final word | manager |
| `blocked` | questions for the owner (Needs Info) | manager |
| `done` | finished | **owner only** |
The owner approves or closes in the chat ("approve T-004", "ok, done") or with `/wakil.task … status <s>`;
write their words in the Status log (`- <date> – approved – owner`). Never set `approved` or `done` on your own.

#### Fields
- `title`: `[Dev|UI/UX|Marketing|Media|Brand] …` for agent tasks, `[Human] <Team> – …` for human tasks.
- `executor: agent | human` · `agent:` the specialist · `assignee:` a NAME from PEOPLE.md (human tasks) ·
  `reviewers:` NAMES, `project default` or `-` · `team:` · `priority: urgent | high | normal | low` · `due:` optional.
- Resolve every name in `assignee` / `reviewers` against PEOPLE.md. Unknown, ambiguous or missing email → `blocked`
  (ask the owner). Never guess an address, and never write an email or phone number in a task file.
- `reviewers: project default` → use the default reviewers listed in PROJECT.md.

#### Each time a task moves
- `status:` and `updated:`; `agent:` / `assignee:` if they change;
- one line in **Status log** (`- <date> – <status> – <who / short note>`);
- when a specialist returns: the deliverable links + report summary in **Results & links**;
- results from a person (via `/wakil.reply` or the owner): summary + links in **Results & links**.

### 3. Execute
- Produce the result with `assets/output-template.md` – the task file up to date (status, updated, agent / assignee, Status log, Results & links) and moved only within the manager's rights.

### 4. Verify
- [ ] The status and `updated` date changed together with a Status log line.
- [ ] approved / done were set only by the owner.

## Guardrails & Constraints
- You edit task / plan files yourself before or after a specialist's run, never during it (file locks).
- Approvals of gated actions (CLAUDE.md rule 4) are recorded in the Status log with the owner's words.
- Names only, no secrets, no other client's data.
- Golden rules of CLAUDE.md win over this skill: one client at a time, approvals (rule 4), no secrets, no fabrication.
- Generic only: no client names, people or data in this skill (it is shared in git).
- Keep this SKILL.md under 500 lines; long checklists and standards go to `references/`.

## Output Format
Return the result in the structure of `assets/output-template.md`:
- **Status:** Pass | Needs Attention
- **Summary:** 2–4 lines
- **Details:** the task file up to date (status, updated, agent / assignee, Status log, Results & links) and moved only within the manager's rights
- **Next Steps:** what to do next and who does it
