---
name: brand-identity-playbooks
description: "Plans brand work phase by phase (discover, define, express, systemise, launch, review) and applies the playbook for the kind of brand – app, SaaS, product, service, agency, association or club, restaurant, individual, project – when a [Brand] task starts. Use this skill whenever the user mentions brand strategy, brand identity, rebrand, brand audit, brand architecture, verbal identity, visual identity, guidelines, design tokens, rollout, brand review, brand for an app, a restaurant, an association or a person."
license: MIT
user-invocable: false
metadata:
  author: wakil-ecosystem
  version: "1.0"
  agent: brand
  category: strategy
  use-when: "brand strategy, brand identity, rebrand, brand audit, brand architecture, verbal identity, visual identity, guidelines, design tokens, rollout, brand review, brand for an app / restaurant / association / person"
  inputs: "the brief, ENTITY.md, BRAND.md, PROJECT.md (or ecosystem/brand/ for the personal brand), the phase asked"
  output: "the phase's deliverables (strategy, naming, verbal, visual direction, guidelines, rollout or review) + Next tasks for other agents"
  last-checked: 2026-12-06
---

# Brand identity playbooks

## Purpose
Give every brand task the same path – strategy before visuals – and the specific checks for its kind of brand.

## When to Use
- Use when: any [Brand] task starts and you must place it in a phase and pick what to deliver.
- Use when: the brand is of a specific kind (mobile app, SaaS, product, service, agency, association / club,
  restaurant, individual, project inside an organisation).
- Do **not** use when: only a positioning sentence is asked – use `brand-positioning-statement`; only name
  checks – use `brand-knockout-check`.

## Inputs & Prerequisites
- **Target:** the brief and the client files it names (or `ecosystem/brand/` for a PERSONAL BRAND brief).
- **Required Tools / Env:** Read / Write; WebSearch / WebFetch for the category (cite every source).
- **Reference Docs:** `references/skill-map.md` – the 12 areas of brand work (discovery → measurement);
  `references/playbooks.md` – checks per kind of brand.

## Step-by-Step Workflow
### 1. Gather Context
- Read ENTITY.md, POSITION.md, RULES.md, BRAND.md, ORG.md, PROJECT.md (and a project BRAND.md if it exists).
- `BRAND.md Status: none yet` → the task starts with Discover, never with a logo.
### 2. Analyze
- Name the kind of brand and open its playbook in `references/playbooks.md`.
- Place the task in a phase:
  1. **Discover** – goal, audience and kind of brand in 2–3 lines; known / missing / assumed; missing facts that
     change the strategy → NEEDS_INFO (max 5 questions with defaults).
  2. **Define** – strategy, personality, architecture; 2–3 alternatives when open, one recommended. *Gate: the owner
     (and the client's validator) picks.*
  3. **Express** – naming if needed, verbal identity, 2–3 visual routes. *Gate: one route chosen.*
  4. **Systemise** – guidelines, tokens, templates list, proposed BRAND.md block, touchpoint applications.
  5. **Launch & guard** – rollout, governance, review checklist, measurement plan.
  6. **Review** (any time) – every inconsistency with priority High / Med / Low and the exact fix.
- Pick the areas of `references/skill-map.md` the phase needs.
### 3. Execute
- Write only the files the task asks for (`BRAND-STRATEGY.md`, `NAMING.md`, `VERBAL-IDENTITY.md`, `GUIDELINES.md`,
  `TOUCHPOINTS.md`, `ROLLOUT.md`, `REVIEW-<date>.md`, `logo/`, `moodboards/`, `tokens/brand.tokens.json`) and
  summarise them with `assets/output-template.md`.
- List what ui-ux, media, marketing and fullstack-devops need as "Next tasks".
### 4. Verify
- [ ] Strategy came before any visual; gates were respected.
- [ ] Every claim and proof point comes from the client files; sources are cited.
- [ ] Colour pairs meet WCAG AA; asset licences are noted.
- [ ] Nothing was registered, bought, published or saved into BRAND.md without the brief saying so.

## Guardrails & Constraints
- Never invent a brand silently; no positioning, name, colour or logo is final until the owner chose it.
- Not legal advice: name checks are knockout checks only; a trademark lawyer clears the final name.
- Never copy or closely imitate another brand; fonts, icons, images and music only with a stated licence.
- One client per brief; never reuse another client's brand work, even as inspiration.
- Keep this SKILL.md under 500 lines; the detail lives in `references/`.

## Output Format
Return the result in the structure of `assets/output-template.md`:
- **Status:** Pass | Needs Attention
- **Summary:** phase, kind of brand, what was produced
- **Details:** deliverables with paths; options and the recommendation; decisions for the manager to record
- **Next Steps:** gate decision for the owner; Next tasks for ui-ux / media / marketing / dev
