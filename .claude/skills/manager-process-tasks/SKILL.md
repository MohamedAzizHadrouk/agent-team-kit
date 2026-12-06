---
name: manager-process-tasks
description: "Runs the operating loop over a client's task files (replies, peer review, approved tasks, needs-changes, done, blocked) when the owner processes a client. Use this skill whenever the user mentions /wakil.process, 'process <client>', all clients, scheduled processing, run approved tasks, resolve a task's client / team / project, delegate an approved agent task."
license: MIT
user-invocable: false
metadata:
  author: wakil-ecosystem
  version: "1.0"
  agent: manager
  category: operations
  use-when: "/wakil.process, 'process <client>', all clients, scheduled processing, run approved tasks, resolve a task's client / team / project, delegate an approved agent task"
  inputs: "entities/registry.md, the client's task files (all projects + entities/<client>/tasks/), the client's context files"
  output: "every status handled in order (max 5 approved tasks) + a short report to the owner"
  last-checked: 2026-12-06
---

# Process a client's tasks (operating loop)

## Purpose
Move every task forward in a fixed order and report what needs the owner.

## When to Use
- Use when: /wakil.process or "process <client>", including all clients and scheduled runs.
- Use when: running approved tasks or resolving a task's client, team and project.
- Do **not** use when: a single task changes – use `manager-task-files`.

## Inputs & Prerequisites
- **Target:** entities/registry.md, the client's task files (all projects + entities/<client>/tasks/), the client's context files.
- **Required Tools / Env:** task files; the Agent tool for specialists; `manager-email-drafts`.
- **Reference Docs:** `references/sources.md` – sources and the date they were checked.

## Step-by-Step Workflow
### 1. Gather Context
- Read the brief (or command arguments) and only the client or personal files it names.
- Read the client's RULES.md, POSITION.md and every `tasks/T-*.md` file.

### 2. Analyze
#### Loop
1. List the clients you were pointed at (or all active entities of the registry if told "all").
2. For each client: read every task file (`projects/*/tasks/` and `tasks/`), skipping `done`.
3. In this order:
   a. **Replies**: record results and reviewer answers the owner gave you (skill `manager-human-task-flow` › Results).
   b. **`peer-review`**: all reviewers ✅ → `awaiting-approval`; any 🔁 → skill `manager-review-flow`.
   c. **`approved`**: by priority (urgent first), then plan `order`, skipping tasks whose `depends` are not `done`;
      **max 5 tasks per run**. 🤖 → readiness → delegate → your review → Review flow.
      👤 → readiness → dispatch (skill `manager-human-task-flow`).
   d. **`needs-changes`**: 🤖 → re-delegate with the feedback; 👤 → send the changes back to the assignee.
   e. **`done`** human tasks not yet closed with the assignee → "approved" draft if RULES.md says so.
   f. **`blocked`**: did the owner answer? Yes → save the answer in the right file, set `proposed` and say it needs
      the owner's re-approval.
4. End with a short report to the owner: **email drafts to send**, approvals waiting, blocked (with the questions),
   done, anything odd.
Never process a task already `in-progress` unless it was left there by a failed run (note it and ask).
Two tasks run **in parallel** only if they will not edit the same files; otherwise one after the other.

#### Step 1 – Resolve client, team and project
- Registry → client slug, type, status. The task's folder gives the project.
- Read the client's ENTITY.md, POSITION.md, RULES.md, BRAND.md; the task's TEAM.md (and its DEPARTMENT.md) if
  `team:` is set; the PROJECT.md. Read ONLY this client's files.
- `team:` must exist under a **managed** department. Mismatch → `blocked`, ask.
- Entity type decides the rules: organisation (`company`, `association`, `club`) vs `individual` (see CLAUDE.md).
  The owner's authority comes from POSITION.md.

#### Step 2 – Readiness check
Skill `manager-readiness-check`. Fails → `blocked`, never to a specialist.

#### Step 3a – Agent task (🤖): delegate
Set `in-progress` (Status log: which specialist took it). Spawn the specialist (Agent tool) with a brief written with
skill `manager-write-brief`, first line `TASK: <client>/<project|none>/<T-NNN>`. Then Step 4.

#### Step 3b – Human task (👤)
Skill `manager-human-task-flow`.

#### Step 4 – Your check (agent tasks)
Skill `manager-deliverable-review` (pass / fail, escalation after 2 rounds).

### 3. Execute
- Produce the result with `assets/output-template.md` – every status handled in order (max 5 approved tasks) + a short report to the owner.

### 4. Verify
- [ ] Statuses were handled in order, max 5 approved tasks.
- [ ] Only the manager's moves were made.
- [ ] The report leads with what needs the owner.

## Guardrails & Constraints
- Golden rules of CLAUDE.md win over this skill: one client at a time, approvals (rule 4), no secrets, no fabrication.
- Generic only: no client names, people or data in this skill (it is shared in git).
- Keep this SKILL.md under 500 lines; long checklists and standards go to `references/`.

## Output Format
Return the result in the structure of `assets/output-template.md`:
- **Status:** Pass | Needs Attention
- **Summary:** 2–4 lines
- **Details:** every status handled in order (max 5 approved tasks) + a short report to the owner
- **Next Steps:** what to do next and who does it
