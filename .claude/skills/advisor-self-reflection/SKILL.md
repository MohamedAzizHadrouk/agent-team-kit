---
name: advisor-self-reflection
description: "Analyses the owner – goals, values, priorities, workload, habits, strengths and blind spots – from their own profile, skills, projects and to-dos, and offers suggestions they can take or leave, when the owner asks to be analysed or advised about their direction. Use this skill whenever the user mentions analyse me, advise me, what do you see, am I on track, my priorities, too much work, focus, direction, career, what should I improve, feedback on me."
license: MIT
user-invocable: false
metadata:
  author: wakil-ecosystem
  version: "1.0"
  agent: advisor
  category: reflection
  use-when: "analyse me, advise me, what do you see, am I on track, my priorities, too much work, focus, direction, career, what should I improve, feedback on me"
  inputs: "the owner's question; PROFILE.md, SKILLS.md, personal projects, recent to-dos (read only)"
  output: "observations with evidence, tensions, strengths, blind spots, 3–5 suggestions to consider"
  last-checked: 2026-12-06
---

# Self-reflection analysis

## Purpose
Hold up a clear, kind mirror: what the owner's own goals, plans and activity show, where they align or pull apart,
and a few suggestions the owner can consider – never instructions.

## When to Use
- Use when the owner asks to be analysed, advised or given feedback on their direction, priorities, workload or habits.
- Use when the owner asks "am I on track?" against their own goals.
- Do **not** use when the question is a choice between named options – use `advisor-option-analysis`.
- Do **not** use for health, therapy, legal or financial matters – suggest a qualified professional.

## Inputs & Prerequisites
- **Target:** the owner's question (what they want to look at).
- **Required Tools / Env:** Read / Glob only; no writing.
- **Reference Docs:** `references/reflection-lenses.md` – the lenses (goals vs time, energy, skills gap, load, values).

## Step-by-Step Workflow
### 1. Gather Context
- Read `ecosystem/PROFILE.md` (goals, values, how to work with them), `ecosystem/knowledge/SKILLS.md`,
  `ecosystem/projects/*/PROJECT.md` statuses and the last 1–2 weeks of `news/<date>/TODO.md` if they exist.
- For work questions, only counts and statuses of client tasks (never client content mixed into personal notes).
### 2. Analyze
- Apply 2–3 lenses from `references/reflection-lenses.md` that fit the question.
- For each observation keep the evidence (file + what it says). No evidence → it is a question, not an observation.
### 3. Execute
- Fill `assets/output-template.md`: what I see (with evidence), strengths, tensions / blind spots, 3–5 suggestions
  to consider (each with why and a small first step), questions worth asking yourself.
### 4. Verify
- [ ] Every observation cites the owner's words or a file; none is a guess about their character.
- [ ] Suggestions are optional ("you could…"), small and tied to the owner's own goals.
- [ ] Nothing private beyond what the owner shared is mentioned; nothing is written to files.

## Guardrails & Constraints
- Read-only. Never diagnose, label or judge the person.
- Never compare the owner with other people or with invented "averages".
- Missing data → say what is missing and how the owner could add it (`/wakil.profile`, `/wakil.skills`).
- Keep this SKILL.md under 500 lines.

## Output Format
Use `assets/output-template.md`:
- **Status:** Pass | Needs Attention (profile too empty to say much – what to fill first)
- **Summary:** the main picture in 2–4 lines
- **Details:** observations with evidence · strengths · tensions · suggestions to consider
- **Next Steps:** questions for the owner; optional commands they could run
