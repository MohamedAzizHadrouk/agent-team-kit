# Setup guide – Agent Team (about 15 minutes)

> **Fastest way:** open this folder in Claude Code (`claude --agent manager`) and type **`/wakil.setup`**. It checks the
> tools, builds your private `ecosystem/` (profile, skills, news) and guides you through the steps below.
> This file is the detailed manual version.

## What this kit contains
- CLAUDE.md (shared rules), the 9 agents and their skills (with templates to add your own), the personal ecosystem skeleton (`ecosystem/_templates/`),
  the entity system: `entities/_templates/` with an **organization** (company, association, club) and an
  **individual** skeleton folder (ENTITY, POSITION, RULES, BRAND, ORG, PEOPLE, departments, teams, projects,
  documents), the task and plan file formats, email templates, onboarding questionnaires, registry example.
- `tools/outlook-draft.ps1` – creates email drafts in your Outlook (Windows, Outlook desktop). Never sends.
- **No client data.** Everything you add under `entities/` (except `_templates/`) is git-ignored and stays on your
  computer. Share the repo freely – your clients, people and documents are never committed.

## How tasks work
Every task (agent or human) is a markdown file in the client's `tasks/` folders – the Kanban of each project in
Wakil Desktop. You approve (`approved`) and close (`done`) every task; the Manager does the rest. People (assignees,
reviewers) never see these files: they get email drafts you send, and you paste their replies with `/wakil.reply`.

## What you do (one time)

### 1. Put the kit on your computer and open it in Claude Code
1. Unzip `agent-team-kit` somewhere permanent (for example `~/agency`).
2. Open a terminal in that folder.
3. Make it a git repo (recommended, so you can see/undo every change the agents make to client files):
   `git init && git add -A && git commit -m "Agent team kit"`
   (Keep client CODE in separate repos, one per client. This folder holds only context and deliverables.)

### 2. Connect Figma and GitHub (for the UI/UX and Dev agents)
Use `/mcp` inside Claude Code (or the plugin marketplace) to add the Figma and GitHub servers, and sign in.
The agents work without them but will be limited (no Figma files, no pull requests).

### 3. Check that the agents are loaded
Inside Claude Code type `/agents`. You should see: manager, brand, ui-ux, fullstack-devops, marketing, media, learning-coach, news-curator, advisor.

### 4. Your private registry and email drafts
- Copy `entities/_templates/registry.example.md` to `entities/registry.md` (git-ignored) – or let the Manager do it.
- Email notifications: Outlook desktop must be installed and signed in on this Windows computer (any account type,
  including on-premises Exchange). Test without creating anything:
  `powershell -NoProfile -File tools/outlook-draft.ps1 -To you@company.com -Subject test -BodyFile <any .txt> -DryRun`

### 5. Start the Manager as the main agent
```
claude --agent manager
```
(If your version does not have `--agent`, start `claude` normally and say:
"Act as the manager agent defined in .claude/agents/manager/manager.md and delegate to the other agents".)
The Manager must be the main agent because sub-agents cannot launch other sub-agents.

## First run (test with something harmless)
1. Run **`/wakil.add-entity <company|association|club|individual> [name]`** (or say "Add a new client / association / club").
   It runs the matching questionnaire, creates `entities/<slug>/…` (teams + projects for organisations) and the
   registry row.
2. Run `/wakil.new-task <client> <project|none> [UI/UX] Homepage wireframe – goal + 3 acceptance criteria`.
   A task file appears in 📥 proposed (and in the Wakil Desktop Kanban).
3. Approve it: `/wakil.task <client> <project> T-001 status approved` (or say "approve T-001").
4. Say: **"Process <client>"** (`/wakil.process <client>`).
   Expected: in-progress → in-review → 🛑 awaiting-approval → you set it to `done`.
5. Test a human task: `/wakil.new-task <client> <project> Human: <name from PEOPLE.md> prepares …`, approve it, process.
   An email draft appears in your Outlook – send it; paste the reply with `/wakil.reply`. Finished work →
   peer-review (if reviewers) → awaiting-approval.
6. Deliberately test the "ask me" behaviour: a task with an empty goal must go to `blocked` with questions.

## Adding entities and projects later (dynamic)
- New entity: `/wakil.add-entity <company|association|club|individual> [name]`.
- New project / initiative for an existing client: `/wakil.new-project` (or say "New project for <client>: <description>").
- New team for an organisation: `/wakil.add-team` (creates TEAM.md and updates ORG.md).
- New info about a client: just tell it; it updates ENTITY.md / BRAND.md / TEAM.md / PROJECT.md and logs the change.
- Archiving: say "Archive client <name>" → it sets Status: archived in the registry.

## Daily commands (full list: COMMANDS.md, or type `/wakil.list-commands`)
- `/wakil.process <client>` – the daily run · `/wakil.overview <client> [project|team]` – where things stand (read-only)
- `/wakil.new-task <client> <project|none> <description>` – draft a task · `/wakil.plan` / `/wakil.plan-project` – plan
- `/wakil.task <client> <project> <T-NNN> status approved|done` – approve or close · `/wakil.reply` – record an email answer
- `/wakil.add-people`, `/wakil.add-document`, `/wakil.update-context` – keep the client context up to date
- `/wakil.check-privacy` before every commit/push

## Daily use
- Draft tasks (`/wakil.new-task`, `/wakil.plan`) → approve the complete ones.
- Run: `/wakil.process <client>` (or `/wakil.process all`), send the email drafts it lists.
- Paste replies from people with `/wakil.reply`.
- Decide everything in 🛑 awaiting-approval: `done` or `needs-changes` (with your remarks).

## Later: automation (after 1–2 weeks of manual runs)
- Run a schedulable command automatically with `/wakil.schedule-local "/wakil.process <client>" 30m mon-fri 08:00-18:00`
  (it runs `claude -p "/wakil.process <client>" --agent manager` on this computer). Test the command by hand first.
  Start with 30–60 min during working hours, not every minute (each run costs usage).
- Agent SDK / webhooks for real-time triggers: only if you need it.

## Good habits
- Fill ENTITY.md / BRAND.md properly: the agents are only as good as the context.
- Keep each task small and verifiable.
- Never put passwords or ID numbers in task or context files.
- Review every PR and every post before it goes live.

## Troubleshooting
- Agent not listed in /agents → check the folder is `.claude/agents/` at the root where you start `claude`
  (subfolders are scanned).
- Manager can't delegate → make sure you started it as the main agent (step 5).
- A tool name differs (e.g. Agent vs Task) → run `/agents` and ask Claude to adapt the frontmatter of manager.md.
