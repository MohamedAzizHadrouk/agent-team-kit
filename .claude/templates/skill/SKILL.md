---
name: <agent>-<skill-slug>
description: "<Action verb> <what it does> when <trigger>. Use this skill whenever the user mentions <keywords and task types, comma separated>."
license: MIT
user-invocable: false
metadata:
  author: wakil-ecosystem
  version: "1.0"
  agent: <agent>
  category: <category>
  use-when: "<keywords and task types that should trigger this skill, comma separated>"
  inputs: "<what the agent needs before starting>"
  output: "<what this skill produces>"
  last-checked: <YYYY-MM-DD>
---
<!-- Copy this whole folder to .claude/skills/<agent>-<skill-slug>/ (folder name = `name:` above), or run
     /wakil.new-skill. Claude reads only `description` to decide when to load the skill: put the triggers there.
     Folder: SKILL.md (required, < 500 lines) · scripts/ (optional, runnable helpers) · references/ (optional, long
     checklists, standards, sources) · assets/ (optional, output-template.md and other templates). Delete empty folders. -->

# <Skill Title>

## Purpose
One or two lines: what this skill achieves and why it exists.

## When to Use
- Use when <trigger 1>.
- Use when <trigger 2>.
- Do **not** use when <out-of-scope case> – use `<other-skill>` instead.

## Inputs & Prerequisites
- **Target:** <what the skill works on – files, URL, brief, task file>.
- **Required Tools / Env:** <tools, connectors or commands it needs – or "none">.
- **Reference Docs:** `references/<file>.md` – <what it holds>.

## Step-by-Step Workflow
### 1. Gather Context
- Read the brief / task file and the client or personal context it names (only that one).
### 2. Analyze
- <how to examine the target – checks, criteria; long checklists live in `references/`>.
### 3. Execute
- Produce the result using `assets/output-template.md`.
### 4. Verify
- [ ] <acceptance check 1>
- [ ] <acceptance check 2>

## Guardrails & Constraints
- Keep this SKILL.md under 500 lines; move large checklists or standards to `references/`.
- Golden rules of CLAUDE.md win over this skill (client isolation, approvals, no fabrication, no secrets).
- Generic only: no client names, people, data or secrets in a skill (it is shared in git).

## Output Format
Return the result in the structure of `assets/output-template.md`:
- **Status:** Pass | Needs Attention
- **Summary:** 2–4 lines
- **Details:** findings / deliverable
- **Next Steps:** what to do next, who does it
