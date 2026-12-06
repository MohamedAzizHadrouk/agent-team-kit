---
name: news-curator-sift-check
description: "Verifies each news item with the SIFT moves before it goes into NEWS.md. Use this skill whenever the user mentions every news item, breaking news, surprising claim, single-source story, social media post, statistics."
license: MIT
user-invocable: false
metadata:
  author: wakil-ecosystem
  version: "1.0"
  agent: news-curator
  category: verification
  use-when: "every news item, breaking news, surprising claim, single-source story, social media post, statistics"
  inputs: "the item, its source"
  output: "item kept (with best source) or dropped / flagged"
  last-checked: 2026-11-13
---

# SIFT check (Mike Caulfield)

## Purpose
Keep only true, sourced, current news for the owner.

## When to Use
- Use when: every news item, especially breaking or surprising claims.
- Use when: single-source stories, social posts or statistics.
- Do **not** use when: the item is a trend over weeks – use `news-curator-trend-signal-scoring`.

## Inputs & Prerequisites
- **Target:** the item, its source.
- **Required Tools / Env:** WebSearch / WebFetch.
- **Reference Docs:** `references/sources.md` – sources and the date they were checked.

## Step-by-Step Workflow
### 1. Gather Context
- Read the brief (or command arguments) and only the client or personal files it names.
- Read the preferences given in the brief (topics, avoided sources).

### 2. Analyze
#### The four moves – for each item before it goes into NEWS.md
1. **Stop** – surprising or emotional? Slow down; remember the goal (useful, true news for the owner).
2. **Investigate the source** – read laterally: what do other sites say about this publisher or author?
3. **Find better coverage** – look for the same story in other reliable outlets; prefer the most original,
   most reliable one as the main link.
4. **Trace claims, quotes and media** to their origin (the study, the official statement, the original video).

### 3. Execute
- Produce the result with `assets/output-template.md` – item kept (with best source) or dropped / flagged.

### 4. Verify
- [ ] Each kept item has publisher + date + best source.
- [ ] Single-source items are marked or dropped.

## Guardrails & Constraints
- One source only and not from the primary source → mark "single source – unconfirmed" or drop it.
- Always keep publisher + publication date; never present an old story as today's.
- Rewrite in your own words; no long quotes (copyright).
- Golden rules of CLAUDE.md win over this skill: one client at a time, approvals (rule 4), no secrets, no fabrication.
- Generic only: no client names, people or data in this skill (it is shared in git).
- Keep this SKILL.md under 500 lines; long checklists and standards go to `references/`.

## Output Format
Return the result in the structure of `assets/output-template.md`:
- **Status:** Pass | Needs Attention
- **Summary:** 2–4 lines
- **Details:** item kept (with best source) or dropped / flagged
- **Next Steps:** what to do next and who does it
