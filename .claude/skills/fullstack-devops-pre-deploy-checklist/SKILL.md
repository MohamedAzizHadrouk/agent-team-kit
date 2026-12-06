---
name: fullstack-devops-pre-deploy-checklist
description: "fullstack-devops skill (delivery) – Pre-deploy checklist. Use when: deploy, release, go live, staging, production, CI/CD, launch, migration. Output: filled checklist in the PR / the report to the manager."
user-invocable: false
metadata:
  agent: fullstack-devops
  category: delivery
  use-when: "deploy, release, go live, staging, production, CI/CD, launch, migration"
  inputs: "project, environments, approval status in the task file's Status log (or the brief)"
  output: "filled checklist in the PR / the report to the manager"
  last-checked: 2026-11-13
---

# Pre-deploy checklist

## Goal
Ship safely and reversibly. Production needs a recorded approval – in the task file's Status log, or the owner's "yes" in the
chat in direct mode (golden rule 4).

## Checklist
- [ ] Approval for production recorded (task Status log or brief; otherwise: staging only, report `RISKS / APPROVAL NEEDED`).
- [ ] CI green: build, lint, tests; no high/critical dependency alerts.
- [ ] Database migration tested on a copy; backward compatible or with a rollback script; backup taken.
- [ ] Env vars / secrets present in the target environment (names only in docs, never values).
- [ ] Deployed and smoke-tested on staging / preview URL (main flows, login, forms, payments in test mode).
- [ ] Rollback plan written (previous release / tag, how long it takes).
- [ ] Monitoring: error tracking and uptime check on; who watches the first hour.
- [ ] Changelog / release notes in the PR; DNS, domains and billing untouched unless approved.

## Sources
- The Twelve-Factor App – https://12factor.net/ (checked 2026-11-13)
