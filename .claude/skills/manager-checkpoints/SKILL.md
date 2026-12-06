---
name: manager-checkpoints
description: "Writes the checkpoint of a scope (where the owner stopped, what waits, next step) when a command on a client or personal area ends. Use this skill whenever the user mentions end of any command that works on a client or a personal area, /wakil.resume, /wakil.resume --save, scheduled runs."
license: MIT
user-invocable: false
metadata:
  author: wakil-ecosystem
  version: "1.0"
  agent: manager
  category: continuity
  use-when: "end of any command that works on a client or a personal area, /wakil.resume, /wakil.resume --save, scheduled runs"
  inputs: "the command just run, its scope (client / project / team / department or personal area), what was done, what waits"
  output: "the scope's section in .resume.md overwritten + the .last.md pointer"
  last-checked: 2026-12-06
---

# Checkpoints (where the owner stopped – used by `/wakil.resume`)

## Purpose
Let the owner resume any scope later with /wakil.resume.

## When to Use
- Use when: the end of any command that works on a client or a personal area.
- Use when: /wakil.resume --save or a scheduled run.
- Do **not** use when: a task file must change – use `manager-task-files`.

## Inputs & Prerequisites
- **Target:** the command just run, its scope (client / project / team / department or personal area), what was done, what waits.
- **Required Tools / Env:** Read / Write (.resume.md of the scope, .last.md pointer).
- **Reference Docs:** `references/sources.md` – sources and the date they were checked.

## Step-by-Step Workflow
### 1. Gather Context
- Read the brief (or command arguments) and only the client or personal files it names.
- Know the scope (client / project / team / personal area) and what the command did.

### 2. Analyze
#### When
At the end of every command that works on a client or a personal area – all commands except `/wakil.list-commands`,
`/wakil.check-privacy` and `/wakil.resume` without `--save`. Update the checkpoint of its scope: overwrite that
scope's section, never other sections.

#### Where
- client → `entities/<entity-slug>/.resume.md`, section `## client` | `## project:<p>` | `## team:<t>` | `## department:<d>`;
  then `entities/.last.md`.
- personal → `ecosystem/.resume.md`, section `## skill:<s>` | `## news` | `## todo` | `## setup` | `## profile` | `## brand`;
  then `ecosystem/.last.md`.

#### Format
```
## project:brand-book
when: 2026-11-11 16:40 · command: /wakil.process acme
did: T-010 approved and delegated to ui-ux (v3 draft)
waiting: owner – final approval of T-010 (projects/brand-book/tasks/T-010-logo-v3.md)
next: review the v3 draft when T-010 is awaiting-approval → /wakil.process acme
note: <owner's --save note, if any>
```
`.last.md` pointer (overwrite, slugs + date only): `scope: acme › project:brand-book` · `when: <YYYY-MM-DD HH:MM>`.

### 3. Execute
- Produce the result with `assets/output-template.md` – the scope's section in .resume.md overwritten + the .last.md pointer.

### 4. Verify
- [ ] Only the scope's own section was overwritten.
- [ ] The .last.md pointer names the scope.
- [ ] No people's emails or secrets in the checkpoint.

## Guardrails & Constraints
- Names, slugs and task ids / paths only – never emails, contacts, secrets or another client's data.
- With `all`, write one checkpoint per client processed.
- Scheduled runs update checkpoints too, with `command: … (scheduled)`.
- Golden rules of CLAUDE.md win over this skill: one client at a time, approvals (rule 4), no secrets, no fabrication.
- Generic only: no client names, people or data in this skill (it is shared in git).
- Keep this SKILL.md under 500 lines; long checklists and standards go to `references/`.

## Output Format
Return the result in the structure of `assets/output-template.md`:
- **Status:** Pass | Needs Attention
- **Summary:** 2–4 lines
- **Details:** the scope's section in .resume.md overwritten + the .last.md pointer
- **Next Steps:** what to do next and who does it
