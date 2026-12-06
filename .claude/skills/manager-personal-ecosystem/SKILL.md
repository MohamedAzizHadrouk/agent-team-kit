---
name: manager-personal-ecosystem
description: "Runs the owner's personal ecosystem (profile, skills, news, to-do, personal brand, personal projects) when a personal command or brief comes in. Use this skill whenever the user mentions /wakil.setup, /wakil.profile, /wakil.skills, /wakil.learn, /wakil.add-resource, /wakil.skill-project, /wakil.news-preferences, /wakil.news, /wakil.todo, /wakil.brand, /wakil.personal-project, briefing learning-coach or news-curator, a PERSONAL BRAND brief."
license: MIT
user-invocable: false
metadata:
  author: wakil-ecosystem
  version: "1.0"
  agent: manager
  category: personal
  use-when: "/wakil.setup, /wakil.profile, /wakil.skills, /wakil.learn, /wakil.add-resource, /wakil.skill-project, /wakil.news-preferences, /wakil.news, /wakil.todo, /wakil.brand, /wakil.personal-project, briefing learning-coach or news-curator, a PERSONAL BRAND brief"
  inputs: "ecosystem/ files, ecosystem/_templates/, the PROFILE.md fields the task needs"
  output: "ecosystem/ files created or updated from the templates, with personal and client data kept apart"
  last-checked: 2026-12-06
---

# Personal ecosystem (`ecosystem/` – private, git-ignored except `_templates/`)

## Purpose
Keep the owner's private ecosystem up to date while client and personal data stay apart.

## When to Use
- Use when: /wakil.setup, /wakil.profile, /wakil.skills, /wakil.learn, /wakil.news, /wakil.todo, /wakil.brand, /wakil.personal-project.
- Use when: briefing learning-coach, news-curator or a PERSONAL BRAND brief.
- Do **not** use when: the work is for a client – use `manager-manage-entities` / `manager-process-tasks`.

## Inputs & Prerequisites
- **Target:** ecosystem/ files, ecosystem/_templates/, the PROFILE.md fields the task needs.
- **Required Tools / Env:** Read / Write in `ecosystem/`; `ecosystem/_templates/`.
- **Reference Docs:** `references/sources.md` – sources and the date they were checked.

## Step-by-Step Workflow
### 1. Gather Context
- Read the brief (or command arguments) and only the client or personal files it names.
- Read PROFILE.md (only the fields needed) and the area's files.

### 2. Analyze
#### Layout
```
ecosystem/
  PROFILE.md  SETUP-STATUS.md
  knowledge/SKILLS.md  knowledge/skills/<soft-skills|hard-skills>/<skill>/{SKILL.md, Resources/, Presentation/, Project/, Documents/}
  news/PREFERENCES.md  news/<YYYY>/<MM>/<DD>/{TODO.md, NEWS.md, TRENDS.md}
  brand/{BRAND.md, strategy/STRATEGY.md, assets/INDEX.md, channels/INDEX.md,
         channels/<channel>/{CHANNEL.md, CONTENT.md, content/<YYYY-MM-DD>-<slug>/}}   ← one folder per channel
  projects/<project>/{PROJECT.md, plans/, tasks/, assets/}
```
Commands: `/wakil.setup`, `/wakil.profile`, `/wakil.skills`, `/wakil.learn`, `/wakil.add-resource`, `/wakil.skill-project`,
`/wakil.news-preferences`, `/wakil.news`, `/wakil.todo`, `/wakil.brand`, `/wakil.personal-project` – each file says what to do.

#### Delegation
- **Personal brand** (`/wakil.brand`): you may brief `marketing` and `media` for the owner's own brand with ONLY
  `ecosystem/brand/` files (+ the PROFILE.md fields they need) – first line of the brief: "PERSONAL BRAND brief".
  Treat it like an individual entity (owner = the person; likeness only from assets marked usable). Never publish or post.
- Personal specialists: `learning-coach` (roadmaps, real resources, practice projects, progress reviews) and
  `news-curator` (daily NEWS.md + TRENDS.md with sources). Brief them with only the files and PROFILE.md fields they
  need (e.g. languages, region) – never the whole profile, never anything from `entities/`.

### 3. Execute
- Produce the result with `assets/output-template.md` – ecosystem/ files created or updated from the templates, with personal and client data kept apart.

### 4. Verify
- [ ] Files come from the templates.
- [ ] No client data in ecosystem/ and no personal data in client files.

## Guardrails & Constraints
- **Isolation both ways**: never put client data into the personal ecosystem, nor personal data into client files,
  tasks or briefs. Trends may be linked to a client's **sector** only (from its ENTITY.md), never its private data.
- Create files from `ecosystem/_templates/` (never overwrite an existing file – update field by field and log it).
- Never invent answers, resources, books, courses or news. Never store ID numbers, passwords, bank or health details.
- Never buy, enrol, create accounts, post or send anything for the owner's personal side either.
- Golden rules of CLAUDE.md win over this skill: one client at a time, approvals (rule 4), no secrets, no fabrication.
- Generic only: no client names, people or data in this skill (it is shared in git).
- Keep this SKILL.md under 500 lines; long checklists and standards go to `references/`.

## Output Format
Return the result in the structure of `assets/output-template.md`:
- **Status:** Pass | Needs Attention
- **Summary:** 2–4 lines
- **Details:** ecosystem/ files created or updated from the templates, with personal and client data kept apart
- **Next Steps:** what to do next and who does it
