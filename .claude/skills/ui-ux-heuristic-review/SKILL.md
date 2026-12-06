---
name: ui-ux-heuristic-review
description: "Reviews screens against Nielsen's 10 usability heuristics and rates each issue when a UX audit or redesign is asked. Use this skill whenever the user mentions UX review, audit an existing app or site, what is wrong with this screen, redesign, usability, before handoff."
license: MIT
user-invocable: false
metadata:
  author: wakil-ecosystem
  version: "1.0"
  agent: ui-ux
  category: evaluation
  use-when: "UX review, audit an existing app or site, what is wrong with this screen, redesign, usability, before handoff"
  inputs: "screens, prototype or URL; the main user tasks"
  output: "issues table rated by severity + recommendations"
  last-checked: 2026-11-13
---

# Heuristic review (Nielsen's 10 usability heuristics)

## Purpose
Find usability problems early, rated by severity, with a fix per issue.

## When to Use
- Use when: a UX review or audit of an app or site.
- Use when: before a redesign or a handoff.
- Do **not** use when: accessibility conformance is asked – use `ui-ux-wcag-22-check`.

## Inputs & Prerequisites
- **Target:** screens, prototype or URL; the main user tasks.
- **Required Tools / Env:** Figma connector or the live site / prototype.
- **Reference Docs:** `references/sources.md` – sources and the date they were checked.

## Step-by-Step Workflow
### 1. Gather Context
- Read the brief (or command arguments) and only the client or personal files it names.
- Read PROJECT.md and the screens, prototype or URL in the brief; list the main user tasks.

### 2. Analyze
#### Steps
1. List the 3–5 main user tasks; walk through each one screen by screen.
2. Check every screen against the 10 heuristics:
   1. Visibility of system status · 2. Match between system and the real world · 3. User control and freedom ·
   4. Consistency and standards · 5. Error prevention · 6. Recognition rather than recall ·
   7. Flexibility and efficiency of use · 8. Aesthetic and minimalist design ·
   9. Help users recognize, diagnose, and recover from errors · 10. Help and documentation
3. Rate each issue: 0 not a problem · 1 cosmetic · 2 minor · 3 major · 4 catastrophe.
4. Propose a fix per issue; group quick wins vs redesign.
5. Say it is an expert review, not user testing – for major decisions recommend testing with ~5 real users.

### 3. Execute
- Produce the result with `assets/output-template.md` – issues table rated by severity + recommendations.

#### Output
| Task / screen | Heuristic | Issue | Severity | Fix |

### 4. Verify
- [ ] Each issue names the heuristic, severity 0–4 and a fix.
- [ ] The report says it is an expert review, not user testing.

## Guardrails & Constraints
- Golden rules of CLAUDE.md win over this skill: one client at a time, approvals (rule 4), no secrets, no fabrication.
- Generic only: no client names, people or data in this skill (it is shared in git).
- Keep this SKILL.md under 500 lines; long checklists and standards go to `references/`.

## Output Format
Return the result in the structure of `assets/output-template.md`:
- **Status:** Pass | Needs Attention
- **Summary:** 2–4 lines
- **Details:** issues table rated by severity + recommendations
- **Next Steps:** what to do next and who does it
