---
name: manager-readiness-check
description: "manager skill (operations) – Readiness check before any task starts. Use when: an approved card or task is about to be delegated or dispatched, /wakil.plan run, /wakil.new-task, a specialist returned NEEDS_INFO, the owner answered a Needs Info question. Output: ready → go on; not ready → Blocked – Needs Info with 3–5 numbered questions, each with a suggested default."
user-invocable: false
metadata:
  agent: manager
  category: operations
  use-when: "an approved card or task is about to be delegated or dispatched, /wakil.plan run, /wakil.new-task, a specialist returned NEEDS_INFO, the owner answered a Needs Info question"
  inputs: "the card or task file, the client's context files, PEOPLE.md (names only)"
  output: "ready → go on; not ready → Blocked – Needs Info with 3–5 numbered questions, each with a suggested default"
  last-checked: 2026-12-06
---

# Readiness check (all must be true, otherwise → ❓ Blocked – Needs Info)

## Checklist
- [ ] Client, team (+ project if given) identified; files exist and are not template placeholders on required fields.
- [ ] Executor clear: `🤖 Agent` + specialist label/prefix, OR `👤 Human` + `Assignee:` resolvable in PEOPLE.md.
- [ ] Every reviewer resolvable in PEOPLE.md (if any).
- [ ] Goal and acceptance criteria are clear and verifiable (checklist on the card).
- [ ] Needed inputs exist (brand assets, content, access, repo, stack).

## When something fails
Move the card to **❓ Blocked – Needs Info** (local plan: task file `status: blocked`), attach the yellow label,
and comment 3–5 numbered questions, each with a suggested default ("Suggested: …"). Then tell the owner in your report.
When the owner answers: save it into the right file (decisions log, dated). NEVER ask twice.
NEEDS_INFO from a specialist is treated the same way.

## Never guess
Client names, brand identity, legal/pricing claims, tech stack, deadlines, budgets, account access,
who a person is, a person's email.

## Sources
- Internal method (moved from manager.md › Step 2); CLAUDE.md golden rule 2.
