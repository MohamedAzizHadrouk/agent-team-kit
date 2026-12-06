---
name: fullstack-devops-owasp-top10-review
description: "Reviews a change or an app against the OWASP Top 10:2025 when code touches auth, data, uploads, payments or goes to merge or deploy. Use this skill whenever the user mentions security review, auth, login, permissions, API, upload, payment, before merge or deploy, pentest prep, 'is it secure'."
license: MIT
user-invocable: false
metadata:
  author: wakil-ecosystem
  version: "1.0"
  agent: fullstack-devops
  category: security
  use-when: "security review, auth, login, permissions, API, upload, payment, before merge or deploy, pentest prep, 'is it secure'"
  inputs: "repo / PR diff, stack, what data the app handles"
  output: "findings table (risk, file:line, fix) + fixes in the PR"
  last-checked: 2026-11-13
---

# Security review against the OWASP Top 10:2025

## Purpose
Catch the most critical web risks before a change is merged or deployed.

## When to Use
- Use when: a PR adds or changes auth, permissions, APIs, uploads or payments.
- Use when: before a merge or a deploy, or when asked "is it secure?".
- Do **not** use when: the task is the deploy itself – use `fullstack-devops-pre-deploy-checklist`.

## Inputs & Prerequisites
- **Target:** repo / PR diff, stack, what data the app handles.
- **Required Tools / Env:** the repo, dependency audit (npm audit / pip-audit), the test suite.
- **Reference Docs:** `references/sources.md` – sources and the date they were checked.

## Step-by-Step Workflow
### 1. Gather Context
- Read the brief (or command arguments) and only the client or personal files it names.
- Read PROJECT.md and the diff or the parts of the app in the brief.

### 2. Analyze
#### Goal
Check a change or an app against the 10 most critical web risks before it is merged or deployed.

#### Steps – go through each category, note "OK / finding / n.a."
1. **A01 Broken Access Control** – every route and API checks the user's rights server-side; no IDOR (ids in URLs
   checked against the owner); deny by default; SSRF: validate outbound URLs (SSRF is now part of A01).
2. **A02 Security Misconfiguration** – no debug mode / default accounts in prod; security headers (CSP, HSTS,
   X-Content-Type-Options); CORS restricted; cloud buckets private.
3. **A03 Software Supply Chain Failures** – lockfile committed; `npm audit` / `pip-audit` / Dependabot clean of
   high/critical; no abandoned or typo-squatted packages; CI actions pinned; build from a trusted pipeline.
4. **A04 Cryptographic Failures** – HTTPS everywhere; passwords hashed with argon2id / bcrypt; no home-made crypto;
   secrets only in env / secret manager (golden rule 5).
5. **A05 Injection** – parameterised queries / ORM; output encoding against XSS; no `eval` / shell with user input.
6. **A06 Insecure Design** – abuse cases written for sensitive flows (reset password, payments); rate limits.
7. **A07 Authentication Failures** – MFA possible for admins; brute-force protection; secure session cookies
   (HttpOnly, Secure, SameSite); session invalidated on logout / password change.
8. **A08 Software or Data Integrity Failures** – signed / verified updates and webhooks; no unsafe deserialisation.
9. **A09 Security Logging and Alerting Failures** – auth failures and admin actions logged (no secrets / personal
   data in logs) and someone is alerted.
10. **A10 Mishandling of Exceptional Conditions** – errors fail closed, no stack traces to users, timeouts and
    partial failures handled.

### 3. Execute
- Produce the result with `assets/output-template.md` – findings table (risk, file:line, fix) + fixes in the PR.

#### Output
| # | Category | Finding | Where (file:line) | Severity | Fix |
Fix critical/high in the same PR; list the rest under RISKS.

### 4. Verify
- [ ] All 10 categories are marked OK / finding / n.a.
- [ ] Every finding has a file:line and a fix.
- [ ] Fixes are in the PR and tests pass.

## Guardrails & Constraints
- Client-side checks only. Logging tokens or personal data. "We'll add auth later".
- Golden rules of CLAUDE.md win over this skill: one client at a time, approvals (rule 4), no secrets, no fabrication.
- Generic only: no client names, people or data in this skill (it is shared in git).
- Keep this SKILL.md under 500 lines; long checklists and standards go to `references/`.

## Output Format
Return the result in the structure of `assets/output-template.md`:
- **Status:** Pass | Needs Attention
- **Summary:** 2–4 lines
- **Details:** findings table (risk, file:line, fix) + fixes in the PR
- **Next Steps:** what to do next and who does it
