---
name: fullstack-devops-pre-deploy-checklist
description: "Runs the pre-deploy checklist (approval, CI, migrations, secrets, staging, rollback, monitoring) when a release goes to staging or production. Use this skill whenever the user mentions deploy, release, go live, staging, production, CI/CD, launch, migration."
license: MIT
user-invocable: false
metadata:
  author: wakil-ecosystem
  version: "1.0"
  agent: fullstack-devops
  category: delivery
  use-when: "deploy, release, go live, staging, production, CI/CD, launch, migration"
  inputs: "project, environments, approval status in the task file's Status log (or the brief)"
  output: "filled checklist in the PR / the report to the manager"
  last-checked: 2026-11-13
---

# Pre-deploy checklist

## Purpose
Ship safely and reversibly, with production only after a recorded approval.

## When to Use
- Use when: a deploy, release, go-live or migration is prepared.
- Use when: CI/CD or an environment is changed.
- Do **not** use when: only a security review is asked – use `fullstack-devops-owasp-top10-review`.

## Inputs & Prerequisites
- **Target:** project, environments, approval status in the task file's Status log (or the brief).
- **Required Tools / Env:** the repo and CI; hosting connector or CLI (the approval gate asks the owner before production).
- **Reference Docs:** `references/sources.md` – sources and the date they were checked.

## Step-by-Step Workflow
### 1. Gather Context
- Read the brief (or command arguments) and only the client or personal files it names.
- Read PROJECT.md (environments, deploy target, staging rules) and the task file's Status log for the approval.

### 2. Analyze
#### Goal
Ship safely and reversibly. Production needs a recorded approval – in the task file's Status log, or the owner's "yes" in the
chat in direct mode (golden rule 4).

#### Checklist
- [ ] Approval for production recorded (task Status log or brief; otherwise: staging only, report `RISKS / APPROVAL NEEDED`).
- [ ] CI green: build, lint, tests; no high/critical dependency alerts.
- [ ] Database migration tested on a copy; backward compatible or with a rollback script; backup taken.
- [ ] Env vars / secrets present in the target environment (names only in docs, never values).
- [ ] Deployed and smoke-tested on staging / preview URL (main flows, login, forms, payments in test mode).
- [ ] Rollback plan written (previous release / tag, how long it takes).
- [ ] Monitoring: error tracking and uptime check on; who watches the first hour.
- [ ] Changelog / release notes in the PR; DNS, domains and billing untouched unless approved.

### 3. Execute
- Produce the result with `assets/output-template.md` – filled checklist in the PR / the report to the manager.

### 4. Verify
- [ ] Every checklist line is ticked or explained.
- [ ] Production was not touched without a recorded approval.
- [ ] Rollback steps are written.

## Guardrails & Constraints
- Golden rules of CLAUDE.md win over this skill: one client at a time, approvals (rule 4), no secrets, no fabrication.
- Generic only: no client names, people or data in this skill (it is shared in git).
- Keep this SKILL.md under 500 lines; long checklists and standards go to `references/`.

## Output Format
Return the result in the structure of `assets/output-template.md`:
- **Status:** Pass | Needs Attention
- **Summary:** 2–4 lines
- **Details:** filled checklist in the PR / the report to the manager
- **Next Steps:** what to do next and who does it
