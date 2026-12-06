---
description: Run a task with ONLY the skill(s) you name – no other skill is used
argument-hint: <skill[,skill…]> [<entity-slug|personal> [project|none]] <task>
---
# /wakil.use-skill – Use only these skills on a task

Act as the **manager** (`.claude/agents/manager/manager.md`). Arguments: `$ARGUMENTS`

## Purpose
Apply exactly the method(s) you choose – e.g. only a WCAG check, only a SIFT check – and nothing else.
The task runs in direct mode; the skill's owner agent executes it.

## Arguments
| Argument | Required | Values | Default |
|---|---|---|---|
| `<skill[,skill…]>` | yes | one or more folder names in `.claude/skills/`, comma-separated, no spaces | – |
| `<entity-slug>` | no | slug from `entities/`, or `personal` | focus; no focus → ask |
| `[project]` | no | project folder or `none` | focus project, else `none` |
| `<task>` | yes | free text | – |

## Preconditions
- Every skill exists (unknown → list close matches with their description, ask).

## Steps
1. Resolve the skills and read each one's `metadata.agent` (its owner agent). Several skills of different agents →
   run them one agent after the other, in the order given.
2. Resolve entity / project like `/wakil.do`; load only that context.
3. Brief the owner agent with `MODE: direct` · `Client` · `Project` · `Agent` and the line
   `SKILLS ONLY: <skill, skill>` – "use only these skills; do not load any other skill (preloaded skills of your
   `skills:` list are ignored for this task)". Skills owned by the `manager` → follow them yourself.
4. Check the return: `SKILLS USED:` must list only the named skills (anything else → say so and redo).
5. Report; update the checkpoint (`manager-checkpoints`).

## Rules
- The skill never widens the agent's authority; golden rules and approval gates apply.
- No task file (tracking → `/wakil.new-task`).

## Output
Skills used · agent · result in the structure of each skill's `assets/output-template.md` (Status Pass /
Needs Attention, Summary, Details, Next Steps).

## Schedulable
No.

## Examples
- `/wakil.use-skill ui-ux-wcag-22-check acme website vérifie la page de contact`
- `/wakil.use-skill news-curator-sift-check personal vérifie cette info : <lien>`
- `/wakil.use-skill marketing-copy-frameworks,marketing-on-page-seo-audit acme website page tarifs`
