---
name: manager-readiness-check
description: "Checks that a task has everything it needs before it starts when a task is about to be delegated or dispatched. Use this skill whenever the user mentions an approved task is about to be delegated or dispatched, /wakil.plan run, /wakil.new-task, a specialist returned NEEDS_INFO, the owner answered a Needs Info question."
license: MIT
user-invocable: false
metadata:
  author: wakil-ecosystem
  version: "1.0"
  agent: manager
  category: operations
  use-when: "an approved task is about to be delegated or dispatched, /wakil.plan run, /wakil.new-task, a specialist returned NEEDS_INFO, the owner answered a Needs Info question"
  inputs: "the task file, the client's context files, PEOPLE.md (names only)"
  output: "ready → go on; not ready → Blocked – Needs Info with 3–5 numbered questions, each with a suggested default"
  last-checked: 2026-12-06
---

# Readiness check (all must be true, otherwise → ❓ Blocked – Needs Info)

## Purpose
Never start work on guesses: a task runs only when its context is complete.

## When to Use
- Use when: an approved task is about to be delegated or dispatched, or /wakil.plan run.
- Use when: a specialist returned NEEDS_INFO or the owner answered a question.
- Do **not** use when: the task is finished – use `manager-deliverable-review`.

## Inputs & Prerequisites
- **Target:** the task file, the client's context files, PEOPLE.md (names only).
- **Required Tools / Env:** Read (task file and client context).
- **Reference Docs:** `references/sources.md` – sources and the date they were checked.

## Step-by-Step Workflow
### 1. Gather Context
- Read the brief (or command arguments) and only the client or personal files it names.
- Read the task file and the client files its context map names.

### 2. Analyze
#### Checklist
- [ ] Client, team (+ project if given) identified; files exist and are not template placeholders on required fields.
- [ ] Executor clear: `executor: agent` + `agent:` (or title prefix), OR `executor: human` + `assignee:` resolvable in PEOPLE.md.
- [ ] Every reviewer resolvable in PEOPLE.md (if any).
- [ ] Goal and acceptance criteria are clear and verifiable (checklist in the task file).
- [ ] Needed inputs exist (brand assets, content, access, repo, stack).

#### When something fails
Set the task to `blocked` and write 3–5 numbered questions in its Status log, each with a suggested default
("Suggested: …"). Then tell the owner in your report.
When the owner answers: save it into the right file (decisions log, dated). NEVER ask twice.
NEEDS_INFO from a specialist is treated the same way.

### 3. Execute
- Produce the result with `assets/output-template.md` – ready → go on; not ready → Blocked – Needs Info with 3–5 numbered questions, each with a suggested default.

### 4. Verify
- [ ] Ready → go on; not ready → blocked with 3–5 numbered questions, each with a default.
- [ ] No question already answered is asked again.

## Guardrails & Constraints
Client names, brand identity, legal/pricing claims, tech stack, deadlines, budgets, account access,
who a person is, a person's email.
- Golden rules of CLAUDE.md win over this skill: one client at a time, approvals (rule 4), no secrets, no fabrication.
- Generic only: no client names, people or data in this skill (it is shared in git).
- Keep this SKILL.md under 500 lines; long checklists and standards go to `references/`.

## Output Format
Return the result in the structure of `assets/output-template.md`:
- **Status:** Pass | Needs Attention
- **Summary:** 2–4 lines
- **Details:** ready → go on; not ready → Blocked – Needs Info with 3–5 numbered questions, each with a suggested default
- **Next Steps:** what to do next and who does it
