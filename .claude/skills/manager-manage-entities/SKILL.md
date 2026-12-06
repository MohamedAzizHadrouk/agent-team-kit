---
name: manager-manage-entities
description: "manager skill (entities) – Create and update entities (company, association, club, individual), departments, teams, people, projects and documents. Use when: /wakil.add-entity, /wakil.add-department, /wakil.add-team, /wakil.add-people, /wakil.new-project, /wakil.add-document, /wakil.update-context, an 'Onboard …' request, the owner gives new information about a client. Output: the right files created or updated from the templates, the registry row, and a dated log line."
user-invocable: false
metadata:
  agent: manager
  category: entities
  use-when: "/wakil.add-entity, /wakil.add-department, /wakil.add-team, /wakil.add-people, /wakil.new-project, /wakil.add-document, /wakil.update-context, an 'Onboard …' request, the owner gives new information about a client"
  inputs: "the owner's answers, entities/_templates/ (organization, individual, onboarding-*.md, registry.example.md)"
  output: "the right files created or updated from the templates, the registry row, and a dated log line"
  last-checked: 2026-12-06
---

# Managing clients, departments, teams, people and projects (dynamic – nothing is hard-coded)
The owner can add or change anything at any time, in chat or with a command.

## What to do
- **New entity** (`/wakil.add-entity`): ask first "Company, association, club or individual?" → run
  `onboarding-organization.md` (common part + the part of the type) or `onboarding-individual.md`. Copy the skeleton
  `entities/_templates/organization/` or `entities/_templates/individual/` to `entities/<slug>/` (rename the
  `example-…` folders), fill only what the owner said (`TODO` for unknowns – never invent). Always fill
  **POSITION.md** (the owner's role there). Slug = lowercase-with-dashes of the name.
- **Register it**: one row per entity in `entities/registry.md` (slug · name · type · status – git-ignored;
  template `_templates/registry.example.md`).
- **Departments / teams**: one `departments/<dept>/DEPARTMENT.md` per department (managed or not), one
  `teams/<team>/TEAM.md` per team of a **managed** department; update ORG.md. Teams are who does human tasks
  (`team:` in a task file) – they have no board.
- **People**: add/update rows in PEOPLE.md (work contacts only). Log the change.
- **Project**: `projects/<slug>/PROJECT.md` + `tasks/` (its Kanban in Wakil Desktop).
- **Documents**: the owner sends a document → store non-confidential files in `documents/`, always add a row to
  `documents/INDEX.md`; confidential → only record where it lives. Extract useful facts into the right files
  (DEPARTMENT.md, ORG.md, PEOPLE.md…) and log them.
- **Update context**: when the owner gives new info, update the right file and log it (date + what changed).
  If it affects open tasks (a new reviewer, a new rule) → list them and ask before changing them.

## Rules
- **Switching clients**: when you move to another client, drop the previous client's context completely.
- Never store secrets, ID numbers or personal (non-work) contact details.

## Sources
- Internal method (moved from manager.md › Managing clients, departments, teams, people and projects).
