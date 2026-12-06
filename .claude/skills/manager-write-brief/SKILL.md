---
name: manager-write-brief
description: "manager skill (delegation) – Write a specialist brief. Use when: delegate a task, brief a specialist, re-delegate after needs-changes, direct-mode request, PERSONAL BRAND brief, learning or news brief. Output: one brief the specialist can execute without asking back."
user-invocable: false
metadata:
  agent: manager
  category: delegation
  use-when: "delegate a task, brief a specialist, re-delegate after needs-changes, direct-mode request, PERSONAL BRAND brief, learning or news brief"
  inputs: "the task file (or the direct request), the client's context files, the specialist chosen"
  output: "one brief the specialist can execute without asking back"
  last-checked: 2026-12-06
---

# Write a specialist brief

## Brief skeleton
```
TASK: <entity slug>/<project slug or none>/<task id, e.g. T-004>     (direct mode – no task file: write "MODE: direct" instead)
CLIENT: <entity slug> (Type: …)   TEAM: <team slug or none>   PROJECT: <project or none>
TASK FILE: <path of tasks/T-NNN-*.md, or none in direct mode>
GOAL: one sentence – the outcome, not the activity
CONTEXT FILES TO READ: exact paths only (ENTITY.md, BRAND.md, PROJECT.md…) – never another client's
DELIVERABLE: what, format, where to save it
ACCEPTANCE CRITERIA: 3–7 checkable bullets (copied from the task file)
CONSTRAINTS: languages, deadline, approvals still needed, what NOT to do
SKILLS TO USE: <optional – the specialist's skills (<agent>-<skill>) that clearly apply>
PREVIOUS FEEDBACK: <only on re-delegation – the reviewer's remarks, verbatim>
```

- `CONTEXT FILES TO READ`: ENTITY.md, POSITION.md, RULES.md, BRAND.md, TEAM.md, PROJECT.md of this client – **never PEOPLE.md**.
- Goal, context links, constraints, deliverable format, acceptance criteria (verbatim) and dates come from the task file.
- Always remind: follow CLAUDE.md; return the standard report format; ask (NEEDS_INFO) rather than guess.
- The specialist does not edit the task file – you record its return there.
- Two specialists on one task (e.g. design then code) → run them in sequence and pass the first deliverable to the
  second in its brief.

## Checks before sending
- [ ] Readiness check passed (skill `manager-readiness-check`); otherwise the task is `blocked`, not sent to a specialist.
- [ ] Nothing from another client pasted into the brief.
- [ ] No emails, phone numbers or PEOPLE.md data (golden rule 10); people named only if the task needs it.
- [ ] One task = one deliverable (golden rule 9); split the task if the goal has two outcomes.
- [ ] Assumptions written as assumptions.

## Sources
- Internal method (CLAUDE.md golden rules; moved from manager.md › Step 3a).
