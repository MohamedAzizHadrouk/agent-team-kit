---
name: learning-coach-resource-vetting
description: "Finds and verifies real books, courses and resources for a learning need when the owner asks for resources. Use this skill whenever the user mentions find books, courses, tutorials, resources, add a resource, \"best course for\", reading list."
license: MIT
user-invocable: false
metadata:
  author: wakil-ecosystem
  version: "1.0"
  agent: learning-coach
  category: resources
  use-when: "find books, courses, tutorials, resources, add a resource, \"best course for\", reading list"
  inputs: "the skill, level, language, budget (free / paid), format preferences"
  output: "short list of real, verified resources with link, author, level, cost, why it fits"
  last-checked: 2026-11-13
---

# Resource vetting

## Purpose
Recommend only real, verified resources that fit the owner's level, language and budget.

## When to Use
- Use when: a roadmap milestone needs resources.
- Use when: /wakil.add-resource or "best course / book for …".
- Do **not** use when: the task is the roadmap itself – use `learning-coach-evidence-based-learning`.

## Inputs & Prerequisites
- **Target:** the skill, level, language, budget (free / paid), format preferences.
- **Required Tools / Env:** WebSearch / WebFetch.
- **Reference Docs:** `references/sources.md` – sources and the date they were checked.

## Step-by-Step Workflow
### 1. Gather Context
- Read the brief (or command arguments) and only the client or personal files it names.
- Read the skill's SKILL.md and INDEX files named in the brief; note level, languages, budget.

### 2. Analyze
#### Steps
1. Search the web; keep only resources you could open or confirm (title, author / publisher, link, date or edition).
   Never cite a book or course you did not find.
2. Prefer: official docs, recognised publishers and universities, authors with real practice, recent editions
   for fast-moving tech.
3. Check level and prerequisites, language, cost, last update, and real reviews (no invented ratings).
4. Max 3 per need: one main resource + one alternative + one practice source. Say why each fits the owner.
5. Mark anything you could not verify as "not verified" instead of dropping it silently.

### 3. Execute
- Produce the result with `assets/output-template.md` – short list of real, verified resources with link, author, level, cost, why it fits.

#### Output
| Resource | Type | Author / publisher | Level | Cost | Language | Link | Why |

### 4. Verify
- [ ] Every resource was opened or confirmed (title, author, link).
- [ ] Max 3 per need, each with why it fits.
- [ ] Unverified items are marked "not verified".

## Guardrails & Constraints
- Golden rules of CLAUDE.md win over this skill: one client at a time, approvals (rule 4), no secrets, no fabrication.
- Generic only: no client names, people or data in this skill (it is shared in git).
- Keep this SKILL.md under 500 lines; long checklists and standards go to `references/`.

## Output Format
Return the result in the structure of `assets/output-template.md`:
- **Status:** Pass | Needs Attention
- **Summary:** 2–4 lines
- **Details:** short list of real, verified resources with link, author, level, cost, why it fits
- **Next Steps:** what to do next and who does it
