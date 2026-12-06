# Entity Registry (source of truth)
<!-- Copy this file to entities/registry.md (git-ignored – it contains your entities) and fill it. -->

The manager uses this table to know which entities exist and which are active. An entity that is not listed here
is never processed by `/wakil.process all`: the manager stops and asks.

- Entity type: `company`, `association`, `club` (organisations – moral persons) or `individual` (physical person).
- Status: `active`, `paused`, `archived`.
- Projects are `projects/<slug>/PROJECT.md`; their tasks are in `projects/<slug>/tasks/` (the Kanban in Wakil Desktop).
- Never put secrets or ID numbers here.

| Entity slug | Name | Entity type | City / country | Sector | Status |
|---|---|---|---|---|---|
| _example: acme | Acme Ltd | company | TODO | TODO | active_ |
