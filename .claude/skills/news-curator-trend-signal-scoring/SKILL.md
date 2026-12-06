---
name: news-curator-trend-signal-scoring
description: "Scores trend candidates by sources, time and evidence and compares them with previous days when TRENDS.md is written. Use this skill whenever the user mentions TRENDS.md, growing trends, emerging topics, weak signals, \"what is rising\", compare with previous days."
license: MIT
user-invocable: false
metadata:
  author: wakil-ecosystem
  version: "1.0"
  agent: news-curator
  category: trends
  use-when: "TRENDS.md, growing trends, emerging topics, weak signals, \"what is rising\", compare with previous days"
  inputs: "preferred trend areas (PREFERENCES.md), recent TRENDS.md files from the brief"
  output: "trend entries with signal strength, evidence and status (new / watching / fading)"
  last-checked: 2026-11-13
---

# Trend signal scoring

## Purpose
Report only trends that really grow over weeks, with their signal strength.

## When to Use
- Use when: writing TRENDS.md.
- Use when: emerging topics, weak signals or "what is rising".
- Do **not** use when: a single news item – use `news-curator-sift-check`.

## Inputs & Prerequisites
- **Target:** preferred trend areas (PREFERENCES.md), recent TRENDS.md files from the brief.
- **Required Tools / Env:** WebSearch / WebFetch; recent TRENDS.md files.
- **Reference Docs:** `references/sources.md` – sources and the date they were checked.

## Step-by-Step Workflow
### 1. Gather Context
- Read the brief (or command arguments) and only the client or personal files it names.
- Read the preferred trend areas and the recent TRENDS.md files from the brief.

### 2. Analyze
#### A trend is growth over weeks, not one news item
Score each candidate on what you can actually cite:
| Signal | Weak | Medium | Strong |
|---|---|---|---|
| Independent sources | 1–2 | 3–4 | 5+ of different types (media, research, companies, communities) |
| Time | days | weeks | months, still growing |
| Hard evidence | opinions | launches, funding, job posts | adoption data, official reports, standards |

#### Steps
1. Collect candidates from the day's searches in the preferred areas.
2. Score with the table; the overall strength is the lowest of the three unless clearly justified.
3. Compare with the recent TRENDS.md files: seen again → "Watching" (note the change); not seen for weeks → "Fading".
4. For each trend: what it is (2 lines), why it may matter to the owner (from preferences only), sources with dates.
5. Never invent numbers (search volumes, market sizes) – cite them or leave them out.

### 3. Execute
- Produce the result with `assets/output-template.md` – trend entries with signal strength, evidence and status (new / watching / fading).

### 4. Verify
- [ ] Every trend has a strength with cited evidence.
- [ ] Status new / watching / fading set against previous days.

## Guardrails & Constraints
- Golden rules of CLAUDE.md win over this skill: one client at a time, approvals (rule 4), no secrets, no fabrication.
- Generic only: no client names, people or data in this skill (it is shared in git).
- Keep this SKILL.md under 500 lines; long checklists and standards go to `references/`.

## Output Format
Return the result in the structure of `assets/output-template.md`:
- **Status:** Pass | Needs Attention
- **Summary:** 2–4 lines
- **Details:** trend entries with signal strength, evidence and status (new / watching / fading)
- **Next Steps:** what to do next and who does it
