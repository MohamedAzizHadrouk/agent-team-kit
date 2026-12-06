---
name: manager-deliverable-review
description: "manager skill (review) – Review a deliverable. Use when: review a specialist's result, Step 4 check, in-review, accept or send back, before asking the owner to approve. Output: pass → Review flow; fail → specific, actionable feedback in the task file."
user-invocable: false
metadata:
  agent: manager
  category: review
  use-when: "review a specialist's result, Step 4 check, in-review, accept or send back, before asking the owner to approve"
  inputs: "the brief, the specialist report, the deliverable files / links"
  output: "pass → Review flow; fail → specific, actionable feedback in the task file"
  last-checked: 2026-12-06
---

# Review a deliverable (your check – agent tasks)

## Steps
Set the task to `in-review`. Check the deliverable against EACH acceptance criterion and against BRAND.md /
PROJECT.md / RULES.md. Actually open/verify (run tests, read the files, view the design) – do not trust the summary.
- Pass → summary with links in **Results & links**; tick the acceptance criteria → skill `manager-review-flow`.
  The owner always has the final word (`done` is theirs). Always list exactly what happens on approval and how to
  roll back when the work has an external effect (production deploy, public posting, spending, deletion).
- Fail → write specific, actionable feedback in the Status log; set `needs-changes`; re-delegate (same specialist).
  After 2 failed rounds, stop and escalate to the owner with what's wrong.
- NEEDS_INFO from a specialist → treat like a failed readiness check (`blocked`).

## Checklist
- [ ] **Report format** complete (STATUS, SUMMARY, DELIVERABLES, HOW TO VERIFY, ASSUMPTIONS, OPEN QUESTIONS, RISKS, SKILLS USED).
- [ ] **Acceptance criteria**: check each one against the deliverable itself (open the file / link), not the summary.
- [ ] **Client isolation**: nothing from another client (names, assets, copy, code).
- [ ] **No fabrication**: no invented stats, testimonials, sources; claims trace back to the brief or a cited source.
- [ ] **Brand**: colours, fonts, voice and languages match BRAND.md / ENTITY.md.
- [ ] **Gates**: nothing published, deployed to prod, sent or paid without recorded approval.
- [ ] **Privacy**: no secrets, no personal data, likeness only with recorded consent.
- [ ] **Skills**: the relevant `<agent>-*` skills of the specialist were used (e.g. WCAG check on a design, OWASP review on auth code).

## Feedback when it fails
Per problem: what is wrong → where (file / slide / line) → what "good" looks like. Max 5 points, most important first.

## Sources
- Internal method (moved from manager.md › Step 4).
