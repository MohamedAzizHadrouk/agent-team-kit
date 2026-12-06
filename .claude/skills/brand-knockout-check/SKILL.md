---
name: brand-knockout-check
description: "Screens candidate names against trademarks, web and stores, domains, handles and languages when a name is proposed, before any shortlist goes to the owner. Use this skill whenever the user mentions naming, name ideas, product name, company name, check a name, trademark, domain, handle availability."
license: MIT
user-invocable: false
metadata:
  author: wakil-ecosystem
  version: "1.0"
  agent: brand
  category: naming
  use-when: "naming, name ideas, product name, company name, check a name, trademark, domain, handle availability"
  inputs: "candidate names, countries / markets, classes of goods and services (Nice), languages"
  output: "knockout table per name (pass / risk / fail) – never a legal opinion"
  last-checked: 2026-11-13
---

# Name knockout check

## Purpose
Remove obviously risky names early with a knockout screening – never a legal clearance.

## When to Use
- Use when: naming candidates need a first risk screening.
- Use when: the owner asks whether a name, domain or handle is free.
- Do **not** use when: the positioning is not agreed yet – use `brand-positioning-statement` first.

## Inputs & Prerequisites
- **Target:** candidate names, countries / markets, classes of goods and services (Nice), languages.
- **Required Tools / Env:** WebSearch / WebFetch (trademark databases, stores, registers, domain and handle lookups).
- **Reference Docs:** `references/sources.md` – sources and the date they were checked.

## Step-by-Step Workflow
### 1. Gather Context
- Read the brief (or command arguments) and only the client or personal files it names.
- Read the naming brief, the markets and languages in ENTITY.md and the candidate list.

### 2. Analyze
#### Goal
Remove obviously risky names early. This is a **screening, not legal clearance**: always say a trademark lawyer
must clear the final name before use. Never register a name, a domain or a handle (owner approval + spend = gate).

#### Steps (per candidate)
1. **Identical / close marks** in the relevant Nice classes and markets:
   WIPO Global Brand Database (worldwide), EUIPO eSearch / TMview (EU), the national office of each market
   (e.g. INPI France, USPTO USA).
2. **Web and stores**: search engine, app stores, company registers – same or similar name in the same sector?
3. **Domains and handles**: main TLD + local ones; Instagram, TikTok, LinkedIn, YouTube, X (availability only).
4. **Language check**: meaning, pronunciation and slang in every language in ENTITY.md (and dialects listed).
5. Score: ✅ pass · ⚠️ risk (similar mark, other class, taken domain) · ❌ fail (identical mark same class, bad meaning).

### 3. Execute
- Produce the result with `assets/output-template.md` – knockout table per name (pass / risk / fail) – never a legal opinion.

#### Output
| Name | Trademark (where, class) | Web / stores | Domain / handles | Languages | Verdict |

### 4. Verify
- [ ] Every candidate has a pass / risk / fail row with the evidence link.
- [ ] The report says a trademark lawyer must clear the final name.
- [ ] Nothing was registered, bought or reserved.

## Guardrails & Constraints
- Golden rules of CLAUDE.md win over this skill: one client at a time, approvals (rule 4), no secrets, no fabrication.
- Generic only: no client names, people or data in this skill (it is shared in git).
- Keep this SKILL.md under 500 lines; long checklists and standards go to `references/`.

## Output Format
Return the result in the structure of `assets/output-template.md`:
- **Status:** Pass | Needs Attention
- **Summary:** 2–4 lines
- **Details:** knockout table per name (pass / risk / fail) – never a legal opinion
- **Next Steps:** what to do next and who does it
