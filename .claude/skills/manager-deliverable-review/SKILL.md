---
name: manager-deliverable-review
description: "Checks a specialist's deliverable against the brief and acceptance criteria when a specialist returns. Use this skill whenever the user mentions review a specialist's result, Step 4 check, in-review, accept or send back, before asking the owner to approve."
license: MIT
user-invocable: false
metadata:
  author: wakil-ecosystem
  version: "1.0"
  agent: manager
  category: review
  use-when: "review a specialist's result, Step 4 check, in-review, accept or send back, before asking the owner to approve"
  inputs: "the brief, the specialist report, the deliverable files / links"
  output: "pass → Review flow; fail → specific, actionable feedback in the task file"
  last-checked: 2026-12-06
---

# Review a deliverable (your check – agent tasks)

## Purpose
Accept only complete, correct, on-brand work before reviewers and the owner see it.

## When to Use
- Use when: a specialist returned a report (Step 4 of the loop).
- Use when: a task is in in-review.
- Do **not** use when: the work is a person's – use `manager-review-flow` / `manager-human-task-flow`.

## Inputs & Prerequisites
- **Target:** the brief, the specialist report, the deliverable files / links.
- **Required Tools / Env:** Read; the deliverable's links and files.
- **Reference Docs:** `references/sources.md` – sources and the date they were checked.

## Step-by-Step Workflow
### 1. Gather Context
- Read the brief (or command arguments) and only the client or personal files it names.
- Read the task file (criteria, Status log) and the specialist's report.

### 2. Analyze
#### Steps
Set the task to `in-review`. Check the deliverable against EACH acceptance criterion and against BRAND.md /
PROJECT.md / RULES.md. Actually open/verify (run tests, read the files, view the design) – do not trust the summary.
- Pass → summary with links in **Results & links**; tick the acceptance criteria → skill `manager-review-flow`.
  The owner always has the final word (`done` is theirs). Always list exactly what happens on approval and how to
  roll back when the work has an external effect (production deploy, public posting, spending, deletion).
- Fail → write specific, actionable feedback in the Status log; set `needs-changes`; re-delegate (same specialist).
  After 2 failed rounds, stop and escalate to the owner with what's wrong.
- NEEDS_INFO from a specialist → treat like a failed readiness check (`blocked`).

#### Checklist
- [ ] **Report format** complete (STATUS, SUMMARY, DELIVERABLES, HOW TO VERIFY, ASSUMPTIONS, OPEN QUESTIONS, RISKS, SKILLS USED, NEXT AGENT / ACTION); with `SKILLS ONLY`, no other skill used.
- [ ] **Acceptance criteria**: check each one against the deliverable itself (open the file / link), not the summary.
- [ ] **Client isolation**: nothing from another client (names, assets, copy, code).
- [ ] **No fabrication**: no invented stats, testimonials, sources; claims trace back to the brief or a cited source.
- [ ] **Brand**: colours, fonts, voice and languages match BRAND.md / ENTITY.md.
- [ ] **Gates**: nothing published, deployed to prod, sent or paid without recorded approval.
- [ ] **Privacy**: no secrets, no personal data, likeness only with recorded consent.
- [ ] **Skills**: the relevant `<agent>-*` skills of the specialist were used (e.g. WCAG check on a design, OWASP review on auth code).

### 3. Execute
- Produce the result with `assets/output-template.md` – pass → Review flow; fail → specific, actionable feedback in the task file.

#### Feedback when it fails
Per problem: what is wrong → where (file / slide / line) → what "good" looks like. Max 5 points, most important first.

### 4. Verify
- [ ] Every acceptance criterion is checked.
- [ ] Pass → review flow; fail → specific feedback written in the task file.

## Guardrails & Constraints
- Golden rules of CLAUDE.md win over this skill: one client at a time, approvals (rule 4), no secrets, no fabrication.
- Generic only: no client names, people or data in this skill (it is shared in git).
- Keep this SKILL.md under 500 lines; long checklists and standards go to `references/`.

## Output Format
Return the result in the structure of `assets/output-template.md`:
- **Status:** Pass | Needs Attention
- **Summary:** 2–4 lines
- **Details:** pass → Review flow; fail → specific, actionable feedback in the task file
- **Next Steps:** what to do next and who does it
