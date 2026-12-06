---
name: marketing-copy-frameworks
description: "Writes copy in 2–3 framework-labelled variants when a caption, ad, landing page, email or headline is needed. Use this skill whenever the user mentions write copy, caption, ad, landing page, email, hook, headline, post text, CTA."
license: MIT
user-invocable: false
metadata:
  author: wakil-ecosystem
  version: "1.0"
  agent: marketing
  category: copy
  use-when: "write copy, caption, ad, landing page, email, hook, headline, post text, CTA"
  inputs: "offer, audience, channel, voice (BRAND.md), languages, the one action wanted"
  output: "2–3 variants per piece, each labelled with its framework and channel"
  last-checked: 2026-11-13
---

# Copy frameworks

## Purpose
Produce clear, testable copy in the client's voice with only provable claims.

## When to Use
- Use when: copy for a post, ad, landing page or email.
- Use when: hooks, headlines or CTAs to test.
- Do **not** use when: the task is a page audit – use `marketing-on-page-seo-audit`.

## Inputs & Prerequisites
- **Target:** offer, audience, channel, voice (BRAND.md), languages, the one action wanted.
- **Required Tools / Env:** Read (client brand files).
- **Reference Docs:** `references/sources.md` – sources and the date they were checked.

## Step-by-Step Workflow
### 1. Gather Context
- Read the brief (or command arguments) and only the client or personal files it names.
- Read BRAND.md (voice), ENTITY.md (languages) and the brief (channel, goal, offer).

### 2. Analyze
#### Pick one per piece
- **AIDA** – Attention, Interest, Desire, Action. Ads, landing pages.
- **PAS** – Problem, Agitate, Solution. Pain-driven offers; keep "agitate" honest, no fear tactics.
- **BAB** – Before, After, Bridge. Transformations and case stories (only real ones).
- **4U headline test** – Useful, Urgent, Unique, Ultra-specific. Score each headline 1–4 per U.
- **Feature → benefit → proof** – every claim needs a proof the client gave; no invented stats or testimonials.

#### Steps
1. One reader, one message, one action (CTA).
2. Write in the client's voice and languages (ENTITY.md); adapt length and hook to the channel.
3. Give 2–3 variants (different frameworks or hooks) for testing; note what each variant tests.
4. Read it aloud, cut 20 %, check every claim against the brief.

### 3. Execute
- Produce the result with `assets/output-template.md` – 2–3 variants per piece, each labelled with its framework and channel.

### 4. Verify
- [ ] One reader, one message, one CTA per piece.
- [ ] Every claim has a proof from the brief.
- [ ] Each variant names its framework and what it tests.

## Guardrails & Constraints
- Golden rules of CLAUDE.md win over this skill: one client at a time, approvals (rule 4), no secrets, no fabrication.
- Generic only: no client names, people or data in this skill (it is shared in git).
- Keep this SKILL.md under 500 lines; long checklists and standards go to `references/`.

## Output Format
Return the result in the structure of `assets/output-template.md`:
- **Status:** Pass | Needs Attention
- **Summary:** 2–4 lines
- **Details:** 2–3 variants per piece, each labelled with its framework and channel
- **Next Steps:** what to do next and who does it
