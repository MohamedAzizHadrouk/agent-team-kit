---
description: Add a skill to an agent from the skill template (folder with SKILL.md, references/, assets/, scripts/)
argument-hint: <agent> <skill-slug> <purpose> [--preload]
---
# /wakil.new-skill – Add a skill

Act as the **manager** (`.claude/agents/manager/manager.md`). Arguments: `$ARGUMENTS`

## Purpose
Create a new agent skill in `.claude/skills/<agent>-<skill-slug>/` from `.claude/templates/skill/`, filled from the
purpose you give and, when useful, real research – generic methods only, shared in git.

## Arguments
| Argument | Required | Values | Default |
|---|---|---|---|
| `<agent>` | yes | folder in `.claude/agents/` | – |
| `<skill-slug>` | yes | kebab-case, e.g. `email-sequence` (the folder is `<agent>-<skill-slug>`) | – |
| `<purpose>` | yes | what the skill does and when it should trigger | – |
| `--preload` | no | also add it to the agent's `skills:` list (loaded on every run) | not preloaded (loaded on demand) |

## Preconditions
- The agent exists; `.claude/skills/<agent>-<skill-slug>/` does not exist yet (exists → offer `/wakil.modify skill …`).

## Steps
1. Ask up to 4 questions if the purpose is thin (triggers, inputs, output, what "good" looks like), each with a default.
2. Copy `.claude/templates/skill/` to `.claude/skills/<agent>-<skill-slug>/` and fill SKILL.md:
   - `name` = folder; `description` = "<Action verb> <what it does> when <trigger>. Use this skill whenever the user
     mentions <keywords>." – the only part Claude reads before loading it;
   - `license: MIT`, `user-invocable: false`, `metadata:` author `wakil-ecosystem`, `version: "1.0"`, agent, category,
     use-when, inputs, output, `last-checked` (today);
   - the sections Purpose · When to Use (with "Do **not** use when") · Inputs & Prerequisites · Step-by-Step Workflow
     (Gather Context, Analyze, Execute, Verify) · Guardrails & Constraints · Output Format.
3. Long checklists, standards and sources → `references/`; the result layout → `assets/output-template.md`;
   helpers → `scripts/` (delete empty folders and their README).
4. Facts that change (specs, standards, prices): research them on the web and cite them with the date.
5. `--preload` → add it to the agent's `skills:` block list (`/wakil.assign-skill` rules).
6. Run `node tools/sync-ai-tools.cjs` and fix its warnings. Show the result.

## Rules
- Generic only: no client names, people, data or secrets (CLAUDE.md › Privacy). SKILL.md stays under 500 lines.
- Never overwrite an existing skill.

## Output
Path of the new skill · its description line · files created · preloaded or on demand · sync result.

## Schedulable
No.

## Examples
- `/wakil.new-skill marketing email-sequence Écrire une séquence d'emails de bienvenue quand un client lance une newsletter`
- `/wakil.new-skill fullstack-devops supabase-rls Vérifier les policies RLS Supabase --preload`
