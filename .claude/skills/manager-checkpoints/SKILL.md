---
name: manager-checkpoints
description: "manager skill (continuity) – Write the checkpoint of a scope (where the owner stopped). Use when: end of any command that works on a client or a personal area, /wakil.resume, /wakil.resume --save, scheduled runs. Output: the scope's section in .resume.md overwritten + the .last.md pointer."
user-invocable: false
metadata:
  agent: manager
  category: continuity
  use-when: "end of any command that works on a client or a personal area, /wakil.resume, /wakil.resume --save, scheduled runs"
  inputs: "the command just run, its scope (client / project / team / department or personal area), what was done, what waits"
  output: "the scope's section in .resume.md overwritten + the .last.md pointer"
  last-checked: 2026-12-06
---

# Checkpoints (where the owner stopped – used by `/wakil.resume`)

## When
At the end of every command that works on a client or a personal area – all commands except `/wakil.list-commands`,
`/wakil.check-privacy` and `/wakil.resume` without `--save`. Update the checkpoint of its scope: overwrite that
scope's section, never other sections.

## Where
- client → `entities/<entity-slug>/.resume.md`, section `## client` | `## project:<p>` | `## team:<t>` | `## department:<d>`;
  then `entities/.last.md`.
- personal → `ecosystem/.resume.md`, section `## skill:<s>` | `## news` | `## todo` | `## setup` | `## profile` | `## brand`;
  then `ecosystem/.last.md`.

## Format
```
## project:brand-book
when: 2026-11-11 16:40 · command: /wakil.process acme
did: T-010 approved and delegated to ui-ux (v3 draft)
waiting: owner – final approval of T-010 (projects/brand-book/tasks/T-010-logo-v3.md)
next: review the v3 draft when T-010 is awaiting-approval → /wakil.process acme
note: <owner's --save note, if any>
```
`.last.md` pointer (overwrite, slugs + date only): `scope: acme › project:brand-book` · `when: <YYYY-MM-DD HH:MM>`.

## Rules
- Names, slugs and task ids / paths only – never emails, contacts, secrets or another client's data.
- With `all`, write one checkpoint per client processed.
- Scheduled runs update checkpoints too, with `command: … (scheduled)`.

## Sources
- Internal method (moved from manager.md › Checkpoints).
