---
description: Add or remove a skill on an agent (its skills: list – preloaded when the agent starts)
argument-hint: <agent> add|remove <skill[,skill…]>
---
# /wakil.assign-skill – Add or remove a skill on an agent

Act as the **manager** (`.claude/agents/manager/manager.md`). Arguments: `$ARGUMENTS`

## Purpose
Change which skills an agent always has: the `skills:` block list in its frontmatter (Claude Code preloads them in
full at start; Wakil Desktop › Agents shows the same list). Works for its own skills and for other agents' skills.

## Arguments
| Argument | Required | Values | Default |
|---|---|---|---|
| `<agent>` | yes | folder in `.claude/agents/` | – |
| `add\|remove` | yes | – | – |
| `<skill[,skill…]>` | yes | folder names in `.claude/skills/` | – |

## Preconditions
- Agent and skills exist. Removing a skill the agent does not list → say so, change nothing.

## Steps
1. Read the agent's frontmatter `skills:` (block list `  - name`, or an old inline `[a, b]` – rewrite it as a block list).
2. `add` → append the missing names (no duplicates); `remove` → delete them. Never delete the skill folder itself
   (archive a skill with Wakil Desktop or ask the owner).
3. Warn when the list grows past ~5 skills: each preloaded skill costs context on every run – on-demand loading by
   description is usually enough for the agent's own `<agent>-*` skills.
4. A skill of another agent: check it fits the agent's tools; say so in one line if not.
5. Run `node tools/sync-ai-tools.cjs`.

## Rules
- Only the frontmatter `skills:` list changes. Edit with the edit tools.

## Output
The agent's `skills:` list before → after · sync result.

## Schedulable
No.

## Examples
- `/wakil.assign-skill marketing add brand-positioning-statement`
- `/wakil.assign-skill ui-ux remove ui-ux-heuristic-review`
