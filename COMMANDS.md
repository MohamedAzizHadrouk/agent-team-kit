# Commands catalog

Type `/` in Claude Code to see them. Every command starts with `wakil.` (e.g. `/wakil.process`) and is one file in `.claude/commands/wakil.<name>.md` with the same
sections: **Purpose · Arguments · Preconditions · Steps · Rules · Output · Schedulable · Examples**.
Change a command by editing its file; add one with `/wakil.new-command`. Detailed rules live in
`.claude/agents/manager/manager.md` (core) and the manager's skills `.claude/skills/manager-*` (procedures) – command
files point to them, so a rule changed there applies everywhere.

Notation: `<required>` · `[optional]` · `a|b` = one of. `<entity-slug>` = a client from `entities/registry.md`.
After `/wakil.focus`, a missing `<entity-slug>` (and project / team) is taken from the focus; an explicit one always wins.

## Personal ecosystem (`ecosystem/` – private)
| Command | Arguments | What it does | Schedulable |
|---|---|---|---|
| `/wakil.setup` | `[--resume] [--check-only]` | First-run guide: tool check, create `ecosystem/`, interview about you, then skills, news, clients | ❌ |
| `/wakil.profile` | `[--show] [section] [new information]` | Show or update what Claude knows about you (PROFILE.md) | ❌ |
| `/wakil.skills` | `[--show] [--review] [skill]` | Interview about your skills, or show / review learning progress (SKILLS.md) | `--show`, `--review` |
| `/wakil.learn` | `<skill> [goal]` | "I want to learn X": skill folder, level + goal, roadmap with real resources, first practice project | ❌ |
| `/wakil.add-resource` | `<skill> <book\|course\|resource> <title\|link> [notes]` | Add a book, course or resource to a skill | ❌ |
| `/wakil.skill-project` | `<skill> <project-name> [goal]` · `<skill> <project> --done` | Create, update or close a practice (academic) project | ❌ |
| `/wakil.news-preferences` | `[--show] [news\|trends\|general\|todo] [change]` | Interview or update your news & trends preferences | ❌ |
| `/wakil.news` | `[YYYY-MM-DD\|today] [--scope world\|local\|both] [--lang en,fr,ar] [--news-only\|--trends-only] [--refresh]` | Build `news/YYYY/MM/DD/`: TODO.md + one folder per language with `NEWS.world.md`, `NEWS.local.md`, `TRENDS.md` (master language researched, others translated) | ✅ |
| `/wakil.personal-project` | `add <name> [goal]` · `list` · `show <slug>` · `update <slug> <info>` · `status <slug> <status>` | Your personal projects in `ecosystem/projects/` (plan them with `/wakil.plan personal <slug> …`) | `list`, `show` |
| `/wakil.todo` | `show \| add <item> [--learning] \| done <n>` · `[date]` | Today's to-do list | `show` |
| `/wakil.brand` | `[--show]` · `--setup` · `--add-channel <name> [handle]` · `--stop-channel <channel>` · `<section> [info]` · `--ideas [channel]` · `--plan [weeks] [channel]` · `--draft <channel> <topic>` · `--asset <file\|link>` · `--log <channel> <link> [result]` | Your personal brand (`brand/`): strategy, one folder per channel with its content, ideas, plans, post drafts – you post | `--show`, `--ideas` |

## Daily work
| Command | Arguments | What it does | Schedulable |
|---|---|---|---|
| `/wakil.focus` | `[entity-slug] [department] [team] [project]` · `--show` · `--clear` | Select the working context; load only it and use it as the default client/project/team for the next commands | ❌ |
| `/wakil.resume` | `[entity-slug [project\|team\|department]] \| skill <skill> \| personal\|news\|todo\|setup\|profile` · `--save ["note"]` · `--list` · `[--no-focus]` | Where did I stop? Last checkpoint (in general, or for a client, project, team or skill), what changed since, what waits for you, the next step; `--save` bookmarks now | ❌ |
| `/wakil.process` | `<entity-slug\|all> [--dry-run]` | Full loop over the client's task files: replies, peer review, approved tasks (agents + human dispatch by email draft), needs changes, done, blocked → report | ✅ |
| `/wakil.overview` | `<entity-slug> [project\|team]` | Read-only picture: what waits for you, what's blocked, what's in progress | ✅ |
| `/wakil.reply` | `<entity-slug> <task> <pasted reply>` | Record an email reply (a person's result or a reviewer's ✅/🔁) in the right task file | ❌ |

## Tasks & projects
Choose how much tracking you want. Entity / project default to the focus (`/wakil.focus`); `--agent` chooses the
agent (default `auto`: the manager picks the best one per task). Tracked tasks are task files – the project Kanban in
Wakil Desktop; you approve and close them.

### 1 · Do it now (direct – no plan, no task file)
| Command | Arguments | What it does | Schedulable |
|---|---|---|---|
| `/wakil.do` | `[<entity-slug\|personal> [project\|none]] [--agent <agent\|auto>] <request>` | Runs the request **now** with the chosen agent (or the best fit); result in the chat | ❌ |
| *(plain request)* | – | Same as `/wakil.do` with `--agent auto` | – |
| `/wakil.agent` | `<agent> [<entity-slug\|personal> [project\|none]] <task>` | Call one agent by name to do the task now (with its own skills) | ❌ |
| `/wakil.use-skill` | `<skill[,skill…]> [<entity-slug\|personal> [project\|none]] <task>` | Run the task with **only** the named skill(s) | ❌ |
| `/wakil.agent-skill` | `<agent> <skill[,skill…]> [<entity-slug\|personal> [project\|none]] <task>` | An agent + skills you choose (its own or another agent's) for one task | ❌ |
| `/wakil.advise` | `[<entity-slug\|personal>] <question>` | The `advisor` analyses a choice or your situation and suggests – it never decides | ❌ |

### 2 · Track it (task files – project Kanban in Wakil Desktop)
| Command | Arguments | What it does | Schedulable |
|---|---|---|---|
| `/wakil.new-task` | `<entity-slug> <project\|none> <description>` | One task file in 📥 proposed (team, executor, assignee, reviewers, criteria) | ❌ |
| `/wakil.plan` | `[<entity-slug> <project\|none>] [--agent <a>] <goal>` · `approve <plan-id\|T-…>` · `run <plan-id\|T-NNN\|next\|approved>` · `show` | **Plan**: plan file + task files (phases, order, dependencies); approve, then run | `show` |
| `/wakil.plan-project` | `<entity-slug> <project> [--next N]` | Break a whole project (PROJECT.md) into tasks after your OK | ❌ |
| `/wakil.task` | `<entity-slug> <project\|none> [<task-id> show\|status <s>\|note "…"]` | Show / move / annotate task files – how you approve (`approved`) and close (`done`) | ❌ |

### Projects
| Command | Arguments | What it does | Schedulable |
|---|---|---|---|
| `/wakil.new-project` | `<entity-slug> <name> [goal]` | Create PROJECT.md with its `tasks/` and `plans/` folders | ❌ |
| `/wakil.personal-project` | see Personal ecosystem | Your own projects (`personal` in the commands above) | – |

## Entities (organisations & individuals)
| Command | Arguments | What it does | Schedulable |
|---|---|---|---|
| `/wakil.add-entity` | `<company\|association\|club\|individual> [name]` | Add an organisation (company, association, club) or an individual: questionnaire → `entities/<slug>/` from template → registry | ❌ |
| `/wakil.add-people` | `<entity-slug>` + pasted list | Add / update PEOPLE.md (work contacts only) | ❌ |
| `/wakil.add-department` | `<entity-slug> <name> [managed\|not-managed]` | DEPARTMENT.md + ORG.md | ❌ |
| `/wakil.add-team` | `<entity-slug> <department> <team>` | TEAM.md + ORG.md / DEPARTMENT.md updated | ❌ |
| `/wakil.add-document` | `<entity-slug> <file\|link\|text> [about] [--confidential]` | File + index a document and extract facts into the context | ❌ |
| `/wakil.update-context` | `<entity-slug> <information>` | Save new info in the right file with a dated log entry | ❌ |
| `/wakil.consult` | `<entity-slug> <question>` | Ask an entity’s consultant and retain confirmed context | ❌ |


## Agents & skills (`.claude/agents/`, `.claude/skills/` – templates in `.claude/templates/`)
| Command | Arguments | What it does | Schedulable |
|---|---|---|---|
| `/wakil.new-agent` | `<agent-name> <role…>` | Add an agent from the agent template (tools, skills, scope, handoff) | ❌ |
| `/wakil.new-skill` | `<agent> <skill-slug> <purpose> [--preload]` | Add a skill folder (SKILL.md + references/ + assets/ + scripts/) from the skill template | ❌ |
| `/wakil.modify` | `<agent\|skill> <name> <change>` | Change an agent or a skill, keeping its template structure and version | ❌ |
| `/wakil.assign-skill` | `<agent> add\|remove <skill[,skill…]>` | Add or remove skills on an agent (`skills:` list, preloaded) | ❌ |
| `/wakil.chat-to-skill` | `<agent> [skill-slug] [--preload]` | Turn this conversation's method into a generic skill and assign it | ❌ |

## Setup & maintenance
| Command | Arguments | What it does | Schedulable |
|---|---|---|---|
| `/wakil.setup` | see Personal ecosystem | Start here after cloning the repo | ❌ |
| `/wakil.locks` | `[show]` · `release <path…>\|--stale\|--owner <id>\|--all` · `take <path…> --owner <name>` | File locks between agents: who edits which file now; release or take a lock (Codex, manual work) | `show`, `release --stale` |
| `/wakil.schedule-local` | `"<command>" <interval> [days] [hours]` · `--list` · `--remove <name>` | Run a schedulable command automatically on this computer | ❌ |
| `/wakil.check-privacy` | `[--staged-only]` | Check nothing private would be committed / pushed | ✅ |
| `/wakil.sync-tools` | `[--check] [--global]` | Regenerate AGENTS.md, `.agents/skills`, `.cursor/commands`, `.cursor/agents`, `.codex/agents` so the agents, skills and commands work in Cursor and Codex (`--global`: in any folder) | ✅ |
| `/wakil.new-command` | `<name> <purpose>` | Create a new command file from the standard layout | ❌ |
| `/wakil.list-commands` | `[command-name]` | Show this catalog, or one command's details | ❌ |

**Schedulable ✅** = never needs you mid-run and never sends, publishes, deploys or deletes (email = drafts only).
Run one unattended with: `claude -p "/wakil.process <entity-slug>" --agent manager` (or `"/wakil.news"`) – or set it up with `/wakil.schedule-local`.

## Built-in names to avoid
`/status`, `/schedule`, `/review`, `/help`, `/init`, `/config`, `/mcp`, `/agents`, `/permissions`, `/clear`,
`/compact`, `/model`, `/memory` already exist in Claude Code – the `wakil.` prefix keeps our commands apart from them (and we still avoid those names, e.g. `/wakil.overview`, `/wakil.schedule-local`).

## Schedules
<!-- Filled by /wakil.schedule-local: name – command – timetable – created. Use client slugs only, no other client data. -->
- none yet
