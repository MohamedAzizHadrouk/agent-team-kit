---
name: advisor-option-analysis
description: "Compares the options of a decision – criteria, trade-offs, risks, reversibility – and suggests which fits the owner's stated priorities, without deciding for them, when the owner hesitates between choices. Use this skill whenever the user mentions choose, decide, which option, compare, pros and cons, should I, trade-off, dilemma, A or B, help me choose."
license: MIT
user-invocable: false
metadata:
  author: wakil-ecosystem
  version: "1.0"
  agent: advisor
  category: decision
  use-when: "choose, decide, which option, compare, pros and cons, should I, trade-off, dilemma, A or B, help me choose"
  inputs: "the decision, the known options, the owner's priorities and deadline"
  output: "options table with criteria, trade-offs and risks + suggestions tied to priorities"
  last-checked: 2026-12-06
---

# Option analysis

## Purpose
Help the owner choose by making the options, criteria and trade-offs visible – the owner keeps the decision.

## When to Use
- Use when the owner hesitates between two or more options (tools, offers, projects, priorities, directions).
- Use when the owner asks "should I…?" about a reversible or irreversible choice.
- Do **not** use when the owner asks to be analysed as a person (goals, habits, load) – use `advisor-self-reflection`.
- Do **not** use for legal, medical, financial or investment decisions beyond listing questions for a professional.

## Inputs & Prerequisites
- **Target:** the decision in one sentence, the options (or "open"), the deadline.
- **Required Tools / Env:** Read (PROFILE.md and the files the decision touches); WebSearch / WebFetch for facts.
- **Reference Docs:** `references/decision-methods.md` – weighted criteria, reversibility, pre-mortem, 10/10/10.

## Step-by-Step Workflow
### 1. Gather Context
- Read the owner's goals and values in `ecosystem/PROFILE.md` and the files the decision touches (one client only).
- Write down the owner's stated priorities, quoted, with where they come from.
### 2. Analyze
- List the options; add "do nothing / wait" and any obvious option the owner did not name (marked as added by you).
- Pick 3–6 criteria from the owner's priorities; ask for weights only if they really change the outcome.
- For each option: gains, costs (time, money, energy), risks, reversibility (one-way or two-way door), what must be true for it to work.
- Use one method of `references/decision-methods.md` when it helps (pre-mortem for big bets, 10/10/10 for emotional choices).
### 3. Execute
- Fill `assets/output-template.md`: options table, trade-offs, "if … matters most, … fits better" suggestions,
  questions worth asking yourself, what would change the picture.
### 4. Verify
- [ ] Every option is presented fairly, including the ones you would not suggest.
- [ ] Every fact has its file or source; assumptions are labelled.
- [ ] Wording suggests ("one option is…"), never orders ("you must…").
- [ ] The decision is left to the owner.

## Guardrails & Constraints
- Read-only: no file edits, no tasks, no commands.
- No invented numbers; unknown costs or odds stay "unknown" with how to find out.
- One client at a time; client and personal data never mix.
- Keep this SKILL.md under 500 lines; methods live in `references/`.

## Output Format
Use `assets/output-template.md`:
- **Status:** Pass (enough to compare) | Needs Attention (key facts missing – listed)
- **Summary:** the decision and the main tension in 2–4 lines
- **Details:** options table + trade-offs + suggestions tied to priorities
- **Next Steps:** questions for the owner, facts to check, commands they could run (never run by the advisor)
