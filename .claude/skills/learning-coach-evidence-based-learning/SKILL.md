---
name: learning-coach-evidence-based-learning
description: "Builds a learning roadmap with milestones, spaced practice and self-tests when the owner starts or reviews a skill. Use this skill whenever the user mentions learning roadmap, study plan, milestones, how to learn, practice schedule, progress review, revision."
license: MIT
user-invocable: false
metadata:
  author: wakil-ecosystem
  version: "1.0"
  agent: learning-coach
  category: roadmap
  use-when: "learning roadmap, study plan, milestones, how to learn, practice schedule, progress review, revision"
  inputs: "the skill, current level (SKILLS.md), time per week, goal and deadline (PROFILE.md fields in the brief)"
  output: "roadmap with milestones, weekly rhythm, practice and self-tests"
  last-checked: 2026-11-13
---

# Evidence-based learning plan

## Purpose
Turn a learning goal into milestones the owner can prove, using methods with strong evidence.

## When to Use
- Use when: /wakil.learn or a new learning roadmap.
- Use when: a progress review of a skill (/wakil.skills --review).
- Do **not** use when: the task is to find resources – use `learning-coach-resource-vetting`.

## Inputs & Prerequisites
- **Target:** the skill, current level (SKILLS.md), time per week, goal and deadline (PROFILE.md fields in the brief).
- **Required Tools / Env:** Read / Write in the skill folder named in the brief.
- **Reference Docs:** `references/sources.md` – sources and the date they were checked.

## Step-by-Step Workflow
### 1. Gather Context
- Read the brief (or command arguments) and only the client or personal files it names.
- Read the brief: level now, target, time per week, target date, preferred formats.

### 2. Analyze
#### Principles (rated "high utility" by Dunlosky et al., 2013)
- **Practice testing / retrieval** – recall before re-reading: quizzes, flashcards, explain without notes.
- **Distributed practice (spacing)** – short sessions spread over days and weeks beat cramming.
Also useful: **interleaving** related topics, and **deliberate practice** – a specific weakness, immediate feedback,
just beyond the current level. Re-reading and highlighting alone are low utility.

#### Steps
1. Define the end goal as something the owner can **do** (a project, a test, a task at work).
2. Split into 3–6 milestones; each ends with a proof (mini-project, exercise set, quiz score).
3. Weekly rhythm from the time available: new material → retrieval the next day → review after ~1 week → ~1 month.
4. Every milestone gets a practice project (`/wakil.skill-project`) and a short self-test.
5. Progress review: what can be done now without help, what is still weak, adjust the plan.

### 3. Execute
- Produce the result with `assets/output-template.md` – roadmap with milestones, weekly rhythm, practice and self-tests.

### 4. Verify
- [ ] Each milestone ends with a proof (project, exercise, quiz).
- [ ] The plan fits the weekly time (or says it does not).
- [ ] Retrieval and spacing are scheduled.

## Guardrails & Constraints
- Golden rules of CLAUDE.md win over this skill: one client at a time, approvals (rule 4), no secrets, no fabrication.
- Generic only: no client names, people or data in this skill (it is shared in git).
- Keep this SKILL.md under 500 lines; long checklists and standards go to `references/`.

## Output Format
Return the result in the structure of `assets/output-template.md`:
- **Status:** Pass | Needs Attention
- **Summary:** 2–4 lines
- **Details:** roadmap with milestones, weekly rhythm, practice and self-tests
- **Next Steps:** what to do next and who does it
