---
name: fullstack-devops-core-web-vitals
description: "Measures and improves LCP, INP and CLS when a page is slow or a landing page is built. Use this skill whenever the user mentions slow site, performance, page speed, Lighthouse, LCP, INP, CLS, SEO technical, landing page build."
license: MIT
user-invocable: false
metadata:
  author: wakil-ecosystem
  version: "1.0"
  agent: fullstack-devops
  category: performance
  use-when: "slow site, performance, page speed, Lighthouse, LCP, INP, CLS, SEO technical, landing page build"
  inputs: "URL or local build, framework"
  output: "before/after metrics + list of changes"
  last-checked: 2026-11-13
---

# Core Web Vitals

## Purpose
Make pages pass Google's Core Web Vitals at the 75th percentile of real visits.

## When to Use
- Use when: a page is slow or fails PageSpeed / Lighthouse.
- Use when: a landing page or SEO-critical page is built or changed.
- Do **not** use when: the issue is security – use `fullstack-devops-owasp-top10-review`.

## Inputs & Prerequisites
- **Target:** URL or local build, framework.
- **Required Tools / Env:** PageSpeed Insights or Lighthouse (Chrome DevTools); the project repo and its build.
- **Reference Docs:** `references/sources.md` – sources and the date they were checked.

## Step-by-Step Workflow
### 1. Gather Context
- Read the brief (or command arguments) and only the client or personal files it names.
- Read PROJECT.md (repo, stack, environments) and the URLs or pages in the brief.

### 2. Analyze
#### Goal
Make pages pass Google's Core Web Vitals ("good" at the 75th percentile of real visits).

| Metric | Measures | Good |
|---|---|---|
| LCP – Largest Contentful Paint | loading | ≤ 2.5 s |
| INP – Interaction to Next Paint | responsiveness | ≤ 200 ms |
| CLS – Cumulative Layout Shift | visual stability | ≤ 0.1 |

#### Steps
1. Measure first: PageSpeed Insights (field + lab data) or Lighthouse in Chrome DevTools; note the numbers.
2. LCP: preload / prioritise the hero image (`fetchpriority="high"`), modern formats (AVIF/WebP), correct sizes,
   CDN, server response time, no render-blocking CSS/JS.
3. INP: split long JS tasks, defer third-party scripts, avoid heavy work in event handlers, reduce hydration.
4. CLS: width/height or aspect-ratio on images and embeds, reserve space for ads/banners, `font-display` strategy.
5. Re-measure and put before/after in the report.

### 3. Execute
- Produce the result with `assets/output-template.md` – before/after metrics + list of changes.

### 4. Verify
- [ ] Before and after numbers are measured, not estimated.
- [ ] Each change is linked to the metric it improves.
- [ ] Build and tests still pass.

## Guardrails & Constraints
- Optimising only the lab score; lazy-loading the LCP image; cookie banners that shift the layout.
- Golden rules of CLAUDE.md win over this skill: one client at a time, approvals (rule 4), no secrets, no fabrication.
- Generic only: no client names, people or data in this skill (it is shared in git).
- Keep this SKILL.md under 500 lines; long checklists and standards go to `references/`.

## Output Format
Return the result in the structure of `assets/output-template.md`:
- **Status:** Pass | Needs Attention
- **Summary:** 2–4 lines
- **Details:** before/after metrics + list of changes
- **Next Steps:** what to do next and who does it
