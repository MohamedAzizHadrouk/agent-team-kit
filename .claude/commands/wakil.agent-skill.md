---
description: Call an agent with a chosen set of skills for one task (agent + skills, direct mode)
argument-hint: <agent> <skill[,skill…]> [<entity-slug|personal> [project|none]] <task>
---
# /wakil.agent-skill – Call an agent with chosen skills

Act as the **manager** (`.claude/agents/manager/manager.md`). Arguments: `$ARGUMENTS`

## Purpose
Combine an agent's role with skills you pick – its own or another agent's (e.g. `marketing` +
`brand-positioning-statement`) – for one task. Nothing is changed in the agent's file: to assign a skill for good use
`/wakil.assign-skill`.

## Arguments
| Argument | Required | Values | Default |
|---|---|---|---|
| `<agent>` | yes | folder in `.claude/agents/` | – |
| `<skill[,skill…]>` | yes | folder names in `.claude/skills/`, comma-separated | – |
| `<entity-slug>` / `[project]` | no | as in `/wakil.do` | focus |
| `<task>` | yes | free text | – |

## Preconditions
- Agent and skills exist. A skill of another agent must fit the agent's tools (e.g. a skill that needs Bash for an
  agent without Bash → say so, ask).

## Steps
1. Resolve agent, skills, entity / project; load only that context.
2. Brief the agent with `MODE: direct` · `Client` · `Project` · `Agent` and `SKILLS TO USE: <skills>` – "load these
   with the Skill tool and follow them; your own preloaded skills stay available". Add `SKILLS ONLY` if the owner
   wrote "only".
3. Check the return (`manager-deliverable-review`); report; update the checkpoint.

## Rules
- Golden rules, the agent's Forbidden Actions and approval gates apply; a skill never widens authority.
- No task file.

## Output
Agent + skills used · summary · deliverables · how to verify · open questions · approvals · next action.

## Schedulable
No.

## Examples
- `/wakil.agent-skill marketing brand-positioning-statement acme none positionnement de la nouvelle offre`
- `/wakil.agent-skill ui-ux ui-ux-wcag-22-check,ui-ux-heuristic-review acme app audit de l'onboarding`
