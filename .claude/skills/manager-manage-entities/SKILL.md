---
name: manager-manage-entities
description: "Creates and updates entities, departments, teams, people, projects and documents from the templates when the owner adds or changes client context. Use this skill whenever the user mentions /wakil.add-entity, /wakil.add-department, /wakil.add-team, /wakil.add-people, /wakil.new-project, /wakil.add-document, /wakil.update-context, an 'Onboard …' request, the owner gives new information about a client."
license: MIT
user-invocable: false
metadata:
  author: wakil-ecosystem
  version: "1.0"
  agent: manager
  category: entities
  use-when: "/wakil.add-entity, /wakil.add-department, /wakil.add-team, /wakil.add-people, /wakil.new-project, /wakil.add-document, /wakil.update-context, an 'Onboard …' request, the owner gives new information about a client"
  inputs: "the owner's answers, entities/_templates/ (organization, individual, onboarding-*.md, registry.example.md)"
  output: "the right files created or updated from the templates, the registry row, and a dated log line"
  last-checked: 2026-12-06
---

# Managing clients, departments, teams, people and projects (dynamic – nothing is hard-coded)

## Purpose
Keep each entity's context complete and dynamic – nothing hard-coded.

## When to Use
- Use when: /wakil.add-entity, /wakil.add-department, /wakil.add-team, /wakil.add-people, /wakil.new-project.
- Use when: /wakil.add-document, /wakil.update-context or new information about a client.
- Do **not** use when: the change is personal (ecosystem/) – use `manager-personal-ecosystem`.

## Inputs & Prerequisites
- **Target:** the owner's answers, entities/_templates/ (organization, individual, onboarding-*.md, registry.example.md).
- **Required Tools / Env:** Read / Write in `entities/<slug>/`; `entities/_templates/`.
- **Reference Docs:** `references/sources.md` – sources and the date they were checked.

## Step-by-Step Workflow
### 1. Gather Context
- Read the brief (or command arguments) and only the client or personal files it names.
- Read `entities/registry.md` and the entity's ENTITY.md (context map).

### 2. Analyze
#### What to do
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

### 3. Execute
- Produce the result with `assets/output-template.md` – the right files created or updated from the templates, the registry row, and a dated log line.

### 4. Verify
- [ ] Files come from the templates.
- [ ] The registry row and a dated log line exist.
- [ ] No data of another entity was touched.

## Guardrails & Constraints
- **Switching clients**: when you move to another client, drop the previous client's context completely.
- Never store secrets, ID numbers or personal (non-work) contact details.
- Golden rules of CLAUDE.md win over this skill: one client at a time, approvals (rule 4), no secrets, no fabrication.
- Generic only: no client names, people or data in this skill (it is shared in git).
- Keep this SKILL.md under 500 lines; long checklists and standards go to `references/`.

## Output Format
Return the result in the structure of `assets/output-template.md`:
- **Status:** Pass | Needs Attention
- **Summary:** 2–4 lines
- **Details:** the right files created or updated from the templates, the registry row, and a dated log line
- **Next Steps:** what to do next and who does it
