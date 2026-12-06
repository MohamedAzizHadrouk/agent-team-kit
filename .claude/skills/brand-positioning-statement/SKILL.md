---
name: brand-positioning-statement
description: "Drafts 2–3 positioning statements with proof points and recommends one when a brand needs its strategic position, before any visual work. Use this skill whenever the user mentions positioning, value proposition, differentiation, \"what makes us different\", brand strategy phase, before any visual work."
license: MIT
user-invocable: false
metadata:
  author: wakil-ecosystem
  version: "1.0"
  agent: brand
  category: strategy
  use-when: "positioning, value proposition, differentiation, \"what makes us different\", brand strategy phase, before any visual work"
  inputs: "offer, target customers, real alternatives / competitors, proofs the client can show (ENTITY.md, documents)"
  output: "2–3 positioning options + the recommended one, each with its proof points and risks"
  last-checked: 2026-11-13
---

# Positioning statement

## Purpose
Define who the brand is for, what it is and why it is different – in a sentence that passes the "only" test.

## When to Use
- Use when: a new brand, product or rebrand needs its position.
- Use when: the brief asks for a value proposition or differentiation.
- Do **not** use when: the task is to check names – use `brand-knockout-check`.

## Inputs & Prerequisites
- **Target:** offer, target customers, real alternatives / competitors, proofs the client can show (ENTITY.md, documents).
- **Required Tools / Env:** WebSearch / WebFetch for the competitive landscape (cited).
- **Reference Docs:** `references/sources.md` – sources and the date they were checked.

## Step-by-Step Workflow
### 1. Gather Context
- Read the brief (or command arguments) and only the client or personal files it names.
- Read ENTITY.md, BRAND.md and PROJECT.md: audience, offer, competitors, proven facts.

### 2. Analyze
#### Template (Geoffrey Moore, *Crossing the Chasm*)
> **For** (target customer) **who** (need or problem), **(brand)** is a (category) **that** (key benefit).
> **Unlike** (main alternative), **we** (key difference).

Then the **"only" test**: "(Brand) is the only (category) that (difference) for (customer) in (place / time)."
If the sentence is true for a competitor too, it is not a position yet.

#### Steps
1. Write the target as a real segment, not "everyone". Alternatives include "doing nothing" and DIY.
2. List differences the client can **prove** today (facts from the brief – golden rule 6: no invented claims).
3. Draft 2–3 options with different angles (customer, benefit, category); for each: proofs, what it rules out, risks.
4. Recommend one; it becomes the input for personality, messaging and visual identity.

### 3. Execute
- Produce the result with `assets/output-template.md` – 2–3 positioning options + the recommended one, each with its proof points and risks.

### 4. Verify
- [ ] Each option names a real segment and an alternative.
- [ ] Every difference is backed by a fact from the client files.
- [ ] One option is recommended, with what it rules out.

## Guardrails & Constraints
- Golden rules of CLAUDE.md win over this skill: one client at a time, approvals (rule 4), no secrets, no fabrication.
- Generic only: no client names, people or data in this skill (it is shared in git).
- Keep this SKILL.md under 500 lines; long checklists and standards go to `references/`.

## Output Format
Return the result in the structure of `assets/output-template.md`:
- **Status:** Pass | Needs Attention
- **Summary:** 2–4 lines
- **Details:** 2–3 positioning options + the recommended one, each with its proof points and risks
- **Next Steps:** what to do next and who does it
