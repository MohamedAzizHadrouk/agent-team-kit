---
description: Turn the method of this conversation into a reusable skill (generic, no client data) and assign it to an agent
argument-hint: <agent> [skill-slug] [--preload]
---
# /wakil.chat-to-skill – Turn a conversation into a skill

Act as the **manager** (`.claude/agents/manager/manager.md`). Arguments: `$ARGUMENTS`

## Purpose
You just worked out a good way to do something in this conversation. Capture the **method** – the steps, checks,
pitfalls and output layout – as a skill in `.claude/skills/<agent>-<skill-slug>/`, so the agent repeats it next time.

## Arguments
| Argument | Required | Values | Default |
|---|---|---|---|
| `<agent>` | yes | folder in `.claude/agents/` that will own the skill | – |
| `[skill-slug]` | no | kebab-case | proposed from the conversation |
| `--preload` | no | add it to the agent's `skills:` list | on demand |

## Preconditions
- The conversation contains a repeatable method (not just one answer). Nothing repeatable → say so, stop.

## Steps
1. Distil the conversation: the goal, the triggers (how the owner asked), the inputs used, the steps that worked,
   the checks and corrections the owner made (they become Verify items and Guardrails), the final output layout.
2. **Strip everything private**: client and people names, emails, figures, URLs of client systems, file contents,
   personal details → replace with generic placeholders (`<client>`, `<project>`). Show the owner what was removed.
3. Draft the skill from `.claude/templates/skill/` (same rules as `/wakil.new-skill`): description with an action
   verb and triggers, the 6 sections, `references/` for long checklists or sources, `assets/output-template.md` from
   the output that was accepted in the conversation.
4. Show the draft (description + workflow) and wait for the owner's OK or changes.
5. Write the files; `--preload` → add to the agent's `skills:` block list; run `node tools/sync-ai-tools.cjs`.

## Rules
- Golden rules 1, 5, 10 and CLAUDE.md › Privacy: the skill is shared in git – no client data, people, secrets.
- Never overwrite an existing skill (offer `/wakil.modify skill …` instead).

## Output
Skill path · description · what was generalised / removed · assigned to · sync result.

## Schedulable
No.

## Examples
- `/wakil.chat-to-skill marketing linkedin-launch-plan`
- `/wakil.chat-to-skill fullstack-devops --preload`
