# Issue 50 partial documentation
Scope: Document an explicit AI contract gap register and planned boundary, not an approved or executable contract. No exact schemas, payloads, endpoints, transport, statuses or timeout may be invented. Pending requirement mentions are not approved inputs. This partial deliverable does not complete issue50.
Branch: docs/issue-50-ai-contract; separate worktree and PR. Never close the issue from this partial delivery.

## Specs
S1. User: "si tienes mi decision utiliza los skills al respecto"
S2. Issue description: "Documentar solicitud, respuesta, errores e indisponibilidad entre backend y servicio IA."
S3. Issue acceptance: "El contrato nombra campos de solicitud, respuesta, error e indisponibilidad entre backend y servicio IA."
S4. Issue acceptance: "Cada caso enlaza la operación de recomendaciones que lo consume."

## Tasks
T1 | S1-S4 | worker (context backstop, independent worktree): write docs/ai-service-contract.md within the partial scope | done: partial document written, explicit limitations and source links checked | commit: pending.
T2 | S1-S4 | parent: structural evidence/link checks, applicable Compose checks and candidate assessment | done: independent Compose checks and healthy runtime passed; native assessment unavailable, self-verification plan | commit: pending.
T3 | S1 | parent: publish partial PR, require exact-head CI and merge; save Engram receipt before removing clean owned worktree | in_progress | commit: pending.

## Log
L1. User: "si tienes mi decision utiliza los skills al respecto"
L2. Previous proposal offered current-state documentation and explicit gaps instead of inventing missing inventory/AI business definitions. This accepts that bounded partial documentation; S3-S4 remain unfulfilled wherever evidence is missing.
L3. Parallel discovery receipts: Engram issue48 observation1621 and issue50 observation1622. Both original worktrees were clean at main12f217a. Use only this task's worktree, preserve original workspace, existing services, Python cache and old review worktree. No production/schema/CI/credentials modifications. No meaningful RED for passive documentation. Use refs, never automatic issue-closing references.
