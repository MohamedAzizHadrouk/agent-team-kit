---
name: marketing-on-page-seo-audit
description: "Audits pages for on-page SEO and rewrites titles, metas and H1 when SEO, rankings or a content brief are asked. Use this skill whenever the user mentions SEO, Google ranking, keywords, page title, meta description, content brief, blog article, site audit, local SEO."
license: MIT
user-invocable: false
metadata:
  author: wakil-ecosystem
  version: "1.0"
  agent: marketing
  category: seo
  use-when: "SEO, Google ranking, keywords, page title, meta description, content brief, blog article, site audit, local SEO"
  inputs: "URL(s) or page drafts, target audience, languages, location (local SEO)"
  output: "per-page table of issues + rewritten title / meta / H1 + content brief"
  last-checked: 2026-11-13
---

# On-page SEO audit

## Purpose
Give each page one intent, the right on-page signals and a clear content brief.

## When to Use
- Use when: SEO, Google ranking, keywords, titles and meta descriptions.
- Use when: a site audit, blog article brief or local SEO.
- Do **not** use when: AI answer engines are the goal – use `marketing-ai-search-visibility`.

## Inputs & Prerequisites
- **Target:** URL(s) or page drafts, target audience, languages, location (local SEO).
- **Required Tools / Env:** WebSearch / WebFetch; the pages; SEO tools when available (cited).
- **Reference Docs:** `references/sources.md` – sources and the date they were checked.

## Step-by-Step Workflow
### 1. Gather Context
- Read the brief (or command arguments) and only the client or personal files it names.
- Read PROJECT.md (site, markets, keywords) and the pages in the brief.

### 2. Analyze
#### Steps
1. **Intent first**: for each page, the main query and its intent (know / do / buy / local). One page = one intent.
2. **Keywords**: cluster related queries; never invent search volumes – cite the tool used or say "not measured".
3. **Per page check**: unique `<title>` (~50–60 chars, query near the start), meta description that earns the click,
   one H1, logical H2/H3, answer in the first paragraph, descriptive URL, internal links with clear anchors,
   image alt text, canonical, `hreflang` when there are several languages.
4. **Helpful content**: people-first, first-hand experience, author / company info visible (E-E-A-T signals);
   no thin or duplicated pages.
5. **Technical basics**: indexable (robots.txt, noindex), XML sitemap, HTTPS, mobile friendly, Core Web Vitals
   (ask the manager to hand it to fullstack-devops' `core-web-vitals` skill).
6. **Structured data** when it fits the page (Organization, LocalBusiness, Product, Article; FAQ only for real Q&A).
7. **Local SEO**: consistent name / address / phone across the web, Google Business Profile complete.

### 3. Execute
- Produce the result with `assets/output-template.md` – per-page table of issues + rewritten title / meta / H1 + content brief.

#### Output
| Page | Query / intent | Issue | Fix | Priority |

### 4. Verify
- [ ] One row per page with issues and rewrites.
- [ ] No invented search volumes.

## Guardrails & Constraints
- Keyword stuffing, one page targeting many intents, invented volumes or rankings.
- Golden rules of CLAUDE.md win over this skill: one client at a time, approvals (rule 4), no secrets, no fabrication.
- Generic only: no client names, people or data in this skill (it is shared in git).
- Keep this SKILL.md under 500 lines; long checklists and standards go to `references/`.

## Output Format
Return the result in the structure of `assets/output-template.md`:
- **Status:** Pass | Needs Attention
- **Summary:** 2–4 lines
- **Details:** per-page table of issues + rewritten title / meta / H1 + content brief
- **Next Steps:** what to do next and who does it
