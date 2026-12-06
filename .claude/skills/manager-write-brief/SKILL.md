---
name: manager-write-brief
description: "Writes a specialist brief the specialist can execute without asking back when a task is delegated. Use this skill whenever the user mentions delegate a task, brief a specialist, re-delegate after needs-changes, direct-mode request, PERSONAL BRAND brief, learning or news brief."
license: MIT
user-invocable: false
metadata:
  author: wakil-ecosystem
  version: "1.0"
  agent: manager
  category: delegation
  use-when: "delegate a task, brief a specialist, re-delegate after needs-changes, direct-mode request, PERSONAL BRAND brief, learning or news brief"
  inputs: "the task file (or the direct request), the client's context files, the specialist chosen"
  output: "one brief the specialist can execute without asking back"
  last-checked: 2026-12-06
---

# Write a specialist brief

## Purpose
Give the specialist exactly the context, criteria and limits it needs – nothing more.

## When to Use
- Use when: delegating or re-delegating a task (also direct mode).
- Use when: a PERSONAL BRAND, learning or news brief.
- Do **not** use when: the task is for a person – use `manager-human-task-flow`.

## Inputs & Prerequisites
- **Target:** the task file (or the direct request), the client's context files, the specialist chosen.
- **Required Tools / Env:** the Agent tool.
- **Reference Docs:** `references/sources.md` – sources and the date they were checked.

## Step-by-Step Workflow
### 1. Gather Context
- Read the brief (or command arguments) and only the client or personal files it names.
- Read the task file, the client context it names and the specialist's skills list.

### 2. Analyze
#### Brief skeleton
```
TASK: <entity slug>/<project slug or none>/<task id, e.g. T-004>     (direct mode – no task file: write "MODE: direct" instead)
CLIENT: <entity slug> (Type: …)   TEAM: <team slug or none>   PROJECT: <project or none>
TASK FILE: <path of tasks/T-NNN-*.md, or none in direct mode>
GOAL: one sentence – the outcome, not the activity
CONTEXT FILES TO READ: exact paths only (ENTITY.md, BRAND.md, PROJECT.md…) – never another client's
DELIVERABLE: what, format, where to save it
ACCEPTANCE CRITERIA: 3–7 checkable bullets (copied from the task file)
CONSTRAINTS: languages, deadline, approvals still needed, what NOT to do
SKILLS TO USE: <optional – the skills that clearly apply (its own <agent>-<skill>, or ones the owner chose with /wakil.agent-skill)>
SKILLS ONLY: <only with /wakil.use-skill – "use only these skills, no other">
NEXT AGENT / ACTION: <ask for it in the return – who acts next>
PREVIOUS FEEDBACK: <only on re-delegation – the reviewer's remarks, verbatim>
```

- `CONTEXT FILES TO READ`: ENTITY.md, POSITION.md, RULES.md, BRAND.md, TEAM.md, PROJECT.md of this client – **never PEOPLE.md**.
- Goal, context links, constraints, deliverable format, acceptance criteria (verbatim) and dates come from the task file.
- Always remind: follow CLAUDE.md; return the standard report format; ask (NEEDS_INFO) rather than guess.
- The specialist does not edit the task file – you record its return there.
- Two specialists on one task (e.g. design then code) → run them in sequence and pass the first deliverable to the
  second in its brief.

#### Checks before sending
- [ ] Readiness check passed (skill `manager-readiness-check`); otherwise the task is `blocked`, not sent to a specialist.
- [ ] Nothing from another client pasted into the brief.
- [ ] No emails, phone numbers or PEOPLE.md data (golden rule 10); people named only if the task needs it.
- [ ] One task = one deliverable (golden rule 9); split the task if the goal has two outcomes.
- [ ] Assumptions written as assumptions.

### 3. Execute
- Produce the result with `assets/output-template.md` – one brief the specialist can execute without asking back.

### 4. Verify
- [ ] The brief names the client, project and task file, the files to read and the criteria.
- [ ] No emails or other clients' data in the brief.

## Guardrails & Constraints
- Golden rules of CLAUDE.md win over this skill: one client at a time, approvals (rule 4), no secrets, no fabrication.
- Generic only: no client names, people or data in this skill (it is shared in git).
- Keep this SKILL.md under 500 lines; long checklists and standards go to `references/`.

## Output Format
Return the result in the structure of `assets/output-template.md`:
- **Status:** Pass | Needs Attention
- **Summary:** 2–4 lines
- **Details:** one brief the specialist can execute without asking back
- **Next Steps:** what to do next and who does it
