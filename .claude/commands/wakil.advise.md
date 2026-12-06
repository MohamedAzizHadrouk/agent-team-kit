---
description: Ask the advisor to analyse a choice or your situation and give suggestions – it never decides for you
argument-hint: [<entity-slug|personal>] <question or decision>
---
# /wakil.advise – Get suggestions from the advisor

Act as the **manager** (`.claude/agents/manager/manager.md`). Arguments: `$ARGUMENTS`

## Purpose
A thinking partner for decisions and reflection: the `advisor` agent analyses your options or your own goals,
priorities and workload, and offers suggestions with their trade-offs. It does not tell you what to do, writes no
file and starts nothing. Same as `/wakil.agent advisor …`.

## Arguments
| Argument | Required | Values | Default |
|---|---|---|---|
| `<entity-slug>` | no | a client (the question is about it) or `personal` | `personal` (no client data read) |
| `<question>` | yes | the decision ("A or B?") or what you want to look at ("analyse my priorities") | – |

## Preconditions
- `ecosystem/PROFILE.md` exists for personal questions (missing → suggest `/wakil.setup` or `/wakil.profile`, then
  answer with what the chat gives).

## Steps
1. Resolve the scope: a client named → that client's ENTITY.md, POSITION.md, PROJECT.md and the task files the
   question names (never PEOPLE.md); otherwise personal files only.
2. Brief `advisor` with `MODE: direct` · `Client: <slug|personal>` · the question in the owner's words · the files it
   may read. It picks `advisor-option-analysis` (a choice) and / or `advisor-self-reflection` (analyse me).
3. Relay its answer as it is (options, trade-offs, suggestions, questions) – do not turn suggestions into actions.
4. If the owner then decides something durable, offer the command that records it (`/wakil.profile`,
   `/wakil.update-context`, `/wakil.plan …`) – run it only on their word.

## Rules
- Read-only. Suggestions, never orders. No legal, medical, financial or investment advice.
- Client and personal data never mix in one analysis.

## Output
What I see · options with pros / cons / risks (or observations with evidence) · suggestions to consider ·
questions worth asking yourself · optional next commands.

## Schedulable
No.

## Examples
- `/wakil.advise je dois choisir entre accepter la mission X à temps plein ou garder mes 3 clients`
- `/wakil.advise analyse mes priorités du trimestre et dis-moi ce que tu vois`
- `/wakil.advise acme vaut-il mieux refaire le site ou d'abord la stratégie de marque ?`
