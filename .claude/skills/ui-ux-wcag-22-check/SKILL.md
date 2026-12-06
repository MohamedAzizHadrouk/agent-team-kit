---
name: ui-ux-wcag-22-check
description: "Checks screens against WCAG 2.2 AA, including the new 2.2 criteria, when accessibility is in scope or a design is reviewed. Use this skill whenever the user mentions accessibility, a11y, WCAG, contrast, keyboard, focus, screen reader, forms, login, touch targets, design review."
license: MIT
user-invocable: false
metadata:
  author: wakil-ecosystem
  version: "1.0"
  agent: ui-ux
  category: accessibility
  use-when: "accessibility, a11y, WCAG, contrast, keyboard, focus, screen reader, forms, login, touch targets, design review"
  inputs: "screens / prototype / URL"
  output: "checklist with pass / fail per item + fixes in the design"
  last-checked: 2026-11-13
---

# WCAG 2.2 AA check

## Purpose
Make designs usable by everyone and conformant with WCAG 2.2 AA.

## When to Use
- Use when: accessibility, a11y, contrast, keyboard or screen reader questions.
- Use when: forms, login or a design review before handoff.
- Do **not** use when: general usability is asked – use `ui-ux-heuristic-review`.

## Inputs & Prerequisites
- **Target:** screens / prototype / URL.
- **Required Tools / Env:** Figma connector or the live site; a contrast checker.
- **Reference Docs:** `references/sources.md` – sources and the date they were checked.

## Step-by-Step Workflow
### 1. Gather Context
- Read the brief (or command arguments) and only the client or personal files it names.
- Read PROJECT.md (languages, RTL) and the screens, prototype or URL in the brief.

### 2. Analyze
#### Core checks (levels A + AA)
- [ ] Text contrast ≥ 4.5:1 (large text ≥ 3:1); UI parts and focus indicators ≥ 3:1.
- [ ] Everything works with the keyboard; visible focus; logical focus order.
- [ ] Images have alt-text notes; icon-only buttons have labels.
- [ ] Form fields have visible labels; errors say what is wrong and how to fix it.
- [ ] Colour is never the only signal; text resizable to 200 %; content reflows at 320 px wide.
- [ ] Headings and landmarks structure; page language set (and RTL when Arabic is used).

#### New in WCAG 2.2 (A / AA) – check explicitly
- [ ] **2.4.11 Focus Not Obscured (Minimum)** – sticky headers, cookie banners and chat widgets never fully hide the focused element.
- [ ] **2.5.7 Dragging Movements** – every drag action has a single-pointer alternative (buttons, tap).
- [ ] **2.5.8 Target Size (Minimum)** – targets ≥ 24×24 CSS px or enough spacing (house rule stays 44 px on mobile).
- [ ] **3.2.6 Consistent Help** – help / contact link in the same place on every page.
- [ ] **3.3.7 Redundant Entry** – never ask for the same information twice in a flow (prefill or let users pick).
- [ ] **3.3.8 Accessible Authentication (Minimum)** – no memory or puzzle test to log in; allow paste and password managers.

### 3. Execute
- Produce the result with `assets/output-template.md` – checklist with pass / fail per item + fixes in the design.

### 4. Verify
- [ ] Every checklist line is pass / fail with a fix.
- [ ] The six new 2.2 criteria are checked explicitly.

## Guardrails & Constraints
- Golden rules of CLAUDE.md win over this skill: one client at a time, approvals (rule 4), no secrets, no fabrication.
- Generic only: no client names, people or data in this skill (it is shared in git).
- Keep this SKILL.md under 500 lines; long checklists and standards go to `references/`.

## Output Format
Return the result in the structure of `assets/output-template.md`:
- **Status:** Pass | Needs Attention
- **Summary:** 2–4 lines
- **Details:** checklist with pass / fail per item + fixes in the design
- **Next Steps:** what to do next and who does it
