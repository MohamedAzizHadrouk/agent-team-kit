---
name: marketing-ai-search-visibility
description: "Plans how a client becomes citable by AI answer engines (GEO) when AI search visibility is asked. Use this skill whenever the user mentions GEO, AEO, AI Overviews, AI Mode, ChatGPT / Perplexity / Gemini visibility, be cited by AI, llms.txt, answer engines."
license: MIT
user-invocable: false
metadata:
  author: wakil-ecosystem
  version: "1.0"
  agent: marketing
  category: geo
  use-when: "GEO, AEO, AI Overviews, AI Mode, ChatGPT / Perplexity / Gemini visibility, be cited by AI, llms.txt, answer engines"
  inputs: "site URL, brand facts (ENTITY.md / BRAND.md), the main questions customers ask"
  output: "GEO plan – entity facts sheet, pages to (re)write, structured data, citations to earn, how to measure"
  last-checked: 2026-11-13
---

# AI search visibility (GEO)

## Purpose
Make the client's facts clear, consistent and worth citing – without hacks or fake mentions.

## When to Use
- Use when: GEO / AEO, AI Overviews, AI Mode, ChatGPT / Perplexity / Gemini visibility.
- Use when: llms.txt or structured data for answer engines.
- Do **not** use when: classic page SEO is asked – use `marketing-on-page-seo-audit` first.

## Inputs & Prerequisites
- **Target:** site URL, brand facts (ENTITY.md / BRAND.md), the main questions customers ask.
- **Required Tools / Env:** WebSearch / WebFetch; the client's site.
- **Reference Docs:** `references/sources.md` – sources and the date they were checked.

## Step-by-Step Workflow
### 1. Gather Context
- Read the brief (or command arguments) and only the client or personal files it names.
- Read ENTITY.md, BRAND.md and PROJECT.md (site, markets, channels).

### 2. Analyze
#### What is established
- Google: AI Overviews and AI Mode build on the same index and ranking systems; **no special optimisation or markup
  is required** – a page must be indexed and eligible for a snippet. SEO fundamentals come first (`on-page-seo-audit`).
- Google's own guide says llms.txt does not help its AI features. Other answer engines may read it: optional, low
  cost, never a priority. Do not promise "GEO hacks" and never create inauthentic mentions.

#### Steps
1. **Entity clarity**: one short, consistent definition of the client (who, what, where, for whom) used on the site,
   social profiles, directories and Google Business Profile. Same name, same facts everywhere.
2. **Answer-first pages**: list the real questions customers ask; answer each clearly in the first lines, then detail.
   Comparisons and FAQs only with true information.
3. **Evidence**: original data, real examples, named authors, cited sources – what makes a page worth citing.
4. **Structured data** that matches the visible content (Organization, Product, LocalBusiness, Article).
5. **Earned mentions**: real reviews, press, partners, communities – never fake or paid fake mentions.
6. **Measure**: Search Console (incl. its generative AI reporting where available), referral traffic from AI
   assistants, manual prompt checks on the main questions (date + prompt + result; no invented numbers).

### 3. Execute
- Produce the result with `assets/output-template.md` – GEO plan – entity facts sheet, pages to (re)write, structured data, citations to earn, how to measure.

### 4. Verify
- [ ] The entity facts sheet uses only facts from client files.
- [ ] Every recommendation cites a source or is marked as an assumption.

## Guardrails & Constraints
- Golden rules of CLAUDE.md win over this skill: one client at a time, approvals (rule 4), no secrets, no fabrication.
- Generic only: no client names, people or data in this skill (it is shared in git).
- Keep this SKILL.md under 500 lines; long checklists and standards go to `references/`.

## Output Format
Return the result in the structure of `assets/output-template.md`:
- **Status:** Pass | Needs Attention
- **Summary:** 2–4 lines
- **Details:** GEO plan – entity facts sheet, pages to (re)write, structured data, citations to earn, how to measure
- **Next Steps:** what to do next and who does it
