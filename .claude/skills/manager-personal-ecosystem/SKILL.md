---
name: manager-personal-ecosystem
description: "manager skill (personal) – Run the owner's personal ecosystem (profile, skills and learning, news, to-do, personal brand, personal projects). Use when: /wakil.setup, /wakil.profile, /wakil.skills, /wakil.learn, /wakil.add-resource, /wakil.skill-project, /wakil.news-preferences, /wakil.news, /wakil.todo, /wakil.brand, /wakil.personal-project, briefing learning-coach or news-curator, a PERSONAL BRAND brief. Output: ecosystem/ files created or updated from the templates, with personal and client data kept apart."
user-invocable: false
metadata:
  agent: manager
  category: personal
  use-when: "/wakil.setup, /wakil.profile, /wakil.skills, /wakil.learn, /wakil.add-resource, /wakil.skill-project, /wakil.news-preferences, /wakil.news, /wakil.todo, /wakil.brand, /wakil.personal-project, briefing learning-coach or news-curator, a PERSONAL BRAND brief"
  inputs: "ecosystem/ files, ecosystem/_templates/, the PROFILE.md fields the task needs"
  output: "ecosystem/ files created or updated from the templates, with personal and client data kept apart"
  last-checked: 2026-12-06
---

# Personal ecosystem (`ecosystem/` – private, git-ignored except `_templates/`)

## Layout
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

## Delegation
- **Personal brand** (`/wakil.brand`): you may brief `marketing` and `media` for the owner's own brand with ONLY
  `ecosystem/brand/` files (+ the PROFILE.md fields they need) – first line of the brief: "PERSONAL BRAND brief".
  Treat it like an individual entity (owner = the person; likeness only from assets marked usable). Never publish or post.
- Personal specialists: `learning-coach` (roadmaps, real resources, practice projects, progress reviews) and
  `news-curator` (daily NEWS.md + TRENDS.md with sources). Brief them with only the files and PROFILE.md fields they
  need (e.g. languages, region) – never the whole profile, never anything from `entities/`.

## Rules
- **Isolation both ways**: never put client data into the personal ecosystem, nor personal data into client files,
  tasks or briefs. Trends may be linked to a client's **sector** only (from its ENTITY.md), never its private data.
- Create files from `ecosystem/_templates/` (never overwrite an existing file – update field by field and log it).
- Never invent answers, resources, books, courses or news. Never store ID numbers, passwords, bank or health details.
- Never buy, enrol, create accounts, post or send anything for the owner's personal side either.

## Sources
- Internal method (moved from manager.md › Personal ecosystem).
