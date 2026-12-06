# Issue 48 partial documentation
Scope: Document only the implemented products/orders/distributions ER and constraints, with inventory explicitly absent and business decisions pending. This partial deliverable does not complete issue48. Do not invent inventory tables, keys, migration commands, commercial semantics or approvals.
Branch: docs/issue-48-data-model; separate worktree and PR. Never close the issue from this partial delivery.

## Specs
S1. User: "si tienes mi decision utiliza los skills al respecto"
S2. Issue description: "Documentar entidades y relaciones requeridas por productos, inventario, pedidos y distribución."
S3. Issue acceptance: "El diagrama muestra entidades, relaciones y claves necesarias para productos, inventario, pedidos y distribución."
S4. Issue acceptance: "Las claves y relaciones se pueden revisar contra las operaciones aprobadas."

## Tasks
T1 | S1-S4 | worker (context backstop, independent worktree): write docs/data-model-er.md within the partial scope | done: partial document written, explicit limitations and source links checked | commit: pending.
T2 | S1-S4 | parent: structural evidence/link checks, applicable Compose checks and candidate assessment | done: independent Compose checks and healthy runtime passed; Mermaid not rendered; native assessment unavailable, self-verification plan | commit: pending.
T3 | S1 | parent: publish partial PR, require exact-head CI and merge; save Engram receipt before removing clean owned worktree | in_progress | commit: pending.

## Log
L1. User: "si tienes mi decision utiliza los skills al respecto"
L2. Previous proposal offered current-state documentation and explicit gaps instead of inventing missing inventory/AI business definitions. This accepts that bounded partial documentation; S3-S4 remain unfulfilled wherever evidence is missing.
L3. Parallel discovery receipts: Engram issue48 observation1621 and issue50 observation1622. Both original worktrees were clean at main12f217a. Use only this task's worktree, preserve original workspace, existing services, Python cache and old review worktree. No production/schema/CI/credentials modifications. No meaningful RED for passive documentation. Use refs, never automatic issue-closing references.
