---
name: manager-manage-entities
description: "manager skill (entities) – Create and update entities (company, association, club, individual), departments, teams, people, projects, documents and boards. Use when: /wakil.add-entity, /wakil.add-department, /wakil.add-team, /wakil.add-people, /wakil.new-project, /wakil.add-document, /wakil.update-context, /wakil.setup-trello, an 'Onboard …' card, the owner gives new information about a client. Output: the right files created or updated from the templates, logged, and the manual Trello steps listed for the owner."
user-invocable: false
metadata:
  agent: manager
  category: entities
  use-when: "/wakil.add-entity, /wakil.add-department, /wakil.add-team, /wakil.add-people, /wakil.new-project, /wakil.add-document, /wakil.update-context, /wakil.setup-trello, an 'Onboard …' card, the owner gives new information about a client"
  inputs: "the owner's answers, entities/_templates/ (organization, individual, onboarding-*.md, registry.example.md)"
  output: "the right files created or updated from the templates, logged, and the manual Trello steps listed for the owner"
  last-checked: 2026-12-06
---

# Managing clients, departments, teams, people and projects (dynamic – nothing is hard-coded)
The owner can add or change anything at any time, in chat or via a card titled "Onboard …".

## What to do
- **New entity** (`/wakil.add-entity`): ask first "Company, association, club or individual?" → run
  `onboarding-organization.md` (common part + the part of the type) or `onboarding-individual.md`. Copy the skeleton
  `entities/_templates/organization/` or `entities/_templates/individual/` to `entities/<slug>/` (rename the
  `example-…` folders), fill only what the owner said (`TODO` for unknowns – never invent). Always fill
  **POSITION.md** (the owner's role there). Slug = lowercase-with-dashes of the name.
- **Departments / teams**: one `departments/<dept>/DEPARTMENT.md` per department (managed or not), one
  `teams/<team>/TEAM.md` per team of a **managed** department, + its team board + registry row; update ORG.md.
  Ask the owner to add the `team : <name>` label on the Command Center.
- **People**: add/update rows in PEOPLE.md (work contacts only). Log the change.
- **Project**: `projects/<slug>/PROJECT.md` (no board for organisations); ask the owner to add the `project : <name>` label.
- **Documents**: the owner sends a document → store non-confidential files in `documents/`, always add a row to
  `documents/INDEX.md`; confidential → only record where it lives. Extract useful facts into the right files
  (DEPARTMENT.md, ORG.md, PEOPLE.md…) and log them.
- **Organisation boards**: create `<Name> – Command Center` and team boards (lists from board-spec.md) or register the
  boards the owner copied from the Trello templates; tell the owner the manual steps (labels, Butler rules, invitations).
- **Register boards**: one row per board in `entities/registry.md` (git-ignored; template `_templates/registry.example.md`).
- **Update context**: when the owner gives new info, update the right file and log it (date + what changed).

## Rules
- **Switching clients**: when you move to another client, drop the previous client's context completely.
- Never store secrets, ID numbers or personal (non-work) contact details.

## Sources
- Internal method (moved from manager.md › Managing clients, departments, teams, people and projects).
