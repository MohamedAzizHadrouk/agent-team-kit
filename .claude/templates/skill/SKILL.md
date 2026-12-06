---
name: <agent>-<skill-slug>
description: "<agent> skill (<category>) – <Skill title>. Use when: <keywords and task types, comma separated>. Output: <what it produces>."
user-invocable: false
metadata:
  agent: <agent>
  category: <category>
  use-when: "<keywords and task types that should trigger this skill, comma separated>"
  inputs: "<what the agent needs before starting>"
  output: "<what this skill produces>"
  last-checked: <YYYY-MM-DD>
---
<!-- Copy this folder to .claude/skills/<agent>-<skill-slug>/ (the folder name = the `name:` above).
     Claude reads only `description` to decide when to load the skill: put the trigger keywords there. -->

# <Skill title>

## Goal
One or two lines: what this skill is for.

## Steps
1. ...
2. ...

## Checklist / quality bar
- [ ] ...

## Pitfalls
- ...

## Sources
- <title> – <url> (checked <YYYY-MM-DD>)
