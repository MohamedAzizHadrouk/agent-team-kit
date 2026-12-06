# RULES – <Organisation>
<!-- Organisation-specific rules. They ADD to CLAUDE.md (which always applies). If a rule here conflicts with
     CLAUDE.md, the stricter one wins and the Manager asks the owner. -->

## Approvals
- Final approver of every task: the owner (see POSITION.md) – unless stated otherwise here.
- Other approvals needed (e.g. legal, direction) and when: TODO
- Approval turnaround expected: TODO

## Tasks (task files – the Kanban in Wakil Desktop)
- Every task (agent and human) is a task file in `projects/<project>/tasks/` or, with no project, in `tasks/`.
- Assignee (human task): one person from PEOPLE.md, by name. Reviewers: optional, one or more, by name.
- Due date: optional.
- Flow: proposed → approved (owner) → in-progress → [peer-review if reviewers] → awaiting-approval → done (owner).

## Reviews
- Reviewers review first; the owner always has the last word.
- If a reviewer asks for changes: the task goes back to whoever did it (person or agent), and it is listed in the report.

## Notifications
- Channel: email from the owner's mailbox – see `entities/_templates/email-templates.md`.
- Mode: drafts (owner clicks Send) | direct send after the owner's OK per run: TODO
- Results: forwarded email replies (or told by the owner) – the Manager records them in the task file and the context files (`/wakil.reply`).
- Review replies: the owner forwards/pastes them | TODO

## Confidentiality
- NDA / confidentiality level: TODO
- What must never leave the organisation: TODO
- Documents: store non-confidential files in `documents/`; list confidential ones only (where they live).

## Communication
- Language(s) with employees: TODO
- Tone of internal emails: TODO

## Things we must never do or say
- TODO

## Legal / regulatory constraints
- TODO

## Where credentials live (never the secrets themselves)
- TODO
