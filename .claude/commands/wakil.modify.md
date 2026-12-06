---
description: Modify an agent or a skill (role, rules, tools, triggers, steps, references) and keep it aligned with its template
argument-hint: <agent|skill> <name> <change>
---
# /wakil.modify – Modify an agent or a skill

Act as the **manager** (`.claude/agents/manager/manager.md`). Arguments: `$ARGUMENTS`

## Purpose
Change an existing agent definition or skill in place – and keep the template structure, frontmatter and sync intact.

## Arguments
| Argument | Required | Values | Default |
|---|---|---|---|
| `<agent\|skill>` | yes | what to change | – |
| `<name>` | yes | agent folder or skill folder name | – |
| `<change>` | yes | the change in plain words | – |

## Preconditions
- The agent / skill exists (unknown → list close matches, ask). The `manager` agent and the golden rules in
  `CLAUDE.md` are changed only on an explicit request that names them.

## Steps
1. Read the file(s); show in 2–4 lines what will change (and in which section) – structural changes (tools, a
   Forbidden Action removed, a renamed skill) need the owner's "yes" first.
2. Edit with the edit tools (file locks). Keep the template sections: agent → Role & Persona … Output & Handoff;
   skill → Purpose … Output Format, `references/` and `assets/output-template.md` in step.
3. Skill changed → bump `metadata.version` ("1.0" → "1.1"; "2.0" when the output changes), update `last-checked` when
   facts were re-checked, keep `name` = folder. Renaming a skill → rename the folder and update every `skills:` list
   and mention (`grep` the repo).
4. Agent changed → keep `Skill` in `tools:`; update CLAUDE.md / manager.md if its role or name changed.
5. Run `node tools/sync-ai-tools.cjs` and fix warnings.

## Rules
- Generic only; no client data. Never weaken a golden rule or an approval gate through an agent or skill.

## Output
What changed (file › section) · new version · sync result.

## Schedulable
No.

## Examples
- `/wakil.modify skill marketing-copy-frameworks ajoute le framework "StoryBrand"`
- `/wakil.modify agent media autorise aussi les formats YouTube 16:9`
