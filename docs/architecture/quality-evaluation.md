# Proposed architecture quality evaluation

Status: proposed technical evaluation; this document does not declare any quality attribute satisfied.
Input snapshot: backend main `320165f9e52d69c44dc9eee52f389ae40678cc68`.

## Scope and evidence vocabulary

This versioned evaluation supports issue #115 before difficult-to-reverse decisions are consolidated.
It is neither business acceptance nor academic approval. It assigns no dates, owners, iterations, points, performance targets, or fabricated measurements.

- **Observed input:** behavior or structure present in the linked repository artifact; not a new test execution.
- **Planned validation:** a reproducible check still to be run against isolated, rebuildable state.
- **Pending decision:** an unresolved input; neither an implementation commitment nor an approval.

The [C4 context](c4-context.md), [C4 containers](c4-containers.md), and [architecture status](README.md) are the diagram inputs.
NestJS/PostgreSQL is implemented; Angular/FastAPI integration and identity decisions are not inferred from that fact.
Dependencies [#12](https://github.com/statick88/backend/issues/12), [#15](https://github.com/statick88/backend/issues/15), and [#16](https://github.com/statick88/backend/issues/16) are not declared resolved.
No UML artifact or UML approval was observed; existing C4 is linked rather than inventing UML.

## Verifiable quality scenarios

### Q1 — Performance

- **Stimulus:** an isolated client attempts connection and a known valid database operation.
- **Context:** task-owned Compose state and a recorded configuration; distinguish connection, schema initialization, and ordinary operation.
- **Expected response:** collect elapsed observations and success/error outcomes; compare connection failure with the configured pool timeout, not an invented end-to-end SLO.
- **Component:** [DatabaseService](../../src/database/database.service.ts) and PostgreSQL.
- **Risk:** cold initialization, database waits, and workload differences can invalidate a latency inference.
- **Future evidence:** monotonic start/end observations, exact operation/status, configuration/version, and fixture description; define any acceptance threshold only after an approved workload/target exists.

### Q2 — Security

- **Stimulus:** a scratch-only candidate lock contains an affected version, unapproved tarball origin, or missing integrity metadata.
- **Context:** dependency-policy checks in a bounded sandbox; do not acquire packages from attacker-controlled sources to exercise metadata rejection.
- **Expected response:** the configured dependency gates reject the candidate, and the acquisition recipe retains disabled lifecycle scripts.
- **Component:** [dependency security policy](../dependency-security-policy.md), [policy tests](../../test/dependency-security.spec.ts), and [Dockerfile](../../Dockerfile).
- **Risk:** a valid SRI value proves expected bytes, not publisher identity, complete runtime isolation, HTTP authorization, or absence of future advisories.
- **Future evidence:** rejected candidate input, exit code/stdout/stderr, unchanged approved lock, and sandbox controls. Identity/access approval remains a separate prerequisite.

### Q3 — Availability

- **Stimulus:** the database becomes unavailable and later recovers.
- **Context:** only a proven task-owned instance; install recovery before stopping it, never use shared or production data.
- **Expected response:** health reports the documented `503` contract without connection/SQL internals, then restored `200` with exactly `{"status":"ok"}`.
- **Component:** NestJS readiness and PostgreSQL; [health HTTP tests](../../test/health.e2e-spec.ts).
- **Risk:** mocked-provider proof or a successful ordinary smoke does not establish live outage recovery, concurrency safety, or business-process readiness.
- **Future evidence:** controlled outage/recovery transcript with exact public responses and ownership/cleanup proof; keep substituted-provider and real-database evidence distinct.

### Q4 — Maintainability

- **Stimulus:** a bounded implementation change violates a configured static, HTTP-contract, or build rule.
- **Context:** the configured [verification workflow](../../.github/workflows/ci.yml) and [evidence guide](../test-evidence.md), with isolated fixtures where needed.
- **Expected response:** the relevant configured check fails and exposes actionable evidence; an accepted change preserves the existing contracts and checks.
- **Component:** NestJS modules/controllers, TypeScript, tests, and CI.
- **Risk:** passing checks do not prove low coupling, complete test coverage, or ease of an unexercised future change.
- **Future evidence:** exact commands/exits, test totals, affected public contracts, and build result. No coverage percentage or maintainability score is invented.

## Applicable patterns and tradeoffs

| Pattern or boundary | Evidence/status | Benefit | Cost and limit |
| --- | --- | --- | --- |
| Dependency injection | Observed Nest providers in [AppModule](../../src/app.module.ts) and provider replacement in health tests | Explicit dependencies and replaceable test boundaries | Replacement tests do not establish PostgreSQL semantics or deployment behavior |
| Request/data-access boundary | Observed controllers calling DatabaseService; see [technical contracts](../technical-contracts.md) | Separates HTTP validation from SQL mapping | A central service can concentrate unrelated change; consider a narrower port only when change evidence justifies it |
| Relational integrity | Observed runtime DDL and [constraint catalog](../data-integrity-catalog.md) | PK/FK/CHECK rules can protect stored relationships | Runtime initialization is not a versioned migration strategy; application guards are not forced-SQL rejection proof |
| Explicit process interfaces | C4 proposes backend/front-end/IA boundaries; [IA contract status](../ai-service-contract.md) remains pending | A reviewed interface can bound future integration | Process names alone do not define payloads, failure semantics, retries, or an approved deployment |

These are observed or applicable patterns, not newly approved architecture decisions.
Do not add abstractions merely to claim use of a named pattern.

## Prospective antipatterns and detection

| Plausible risk, not a confirmed defect | How to avoid or detect it | Validation boundary |
| --- | --- | --- |
| Treating runtime schema initialization as a migration plan | Require a separately approved/versioned migration approach and known-data compatibility checks | No migration runner or command is invented here |
| Treating mocks or public reference guards as complete persistence proof | Label evidence by layer; use real PostgreSQL cases for claims that depend on storage semantics | Current smoke does not deliberately force SQL FK failures or association races |
| Consolidating identity or IA design before its inputs are approved | Preserve pending records, compare future choices against C4 boundaries, and require explicit contracts before implementation | No provider, role, protocol, payload, or academic approval is selected |
| Equating dependency-policy success or health with whole-system quality | Trace each claim to the specific scenario, state, and observable response that supports it | No security certification, performance SLO, or business acceptance follows from a green check |

## Versioned decision and commitment register

| ID | Record | Status and tradeoff | Diagram/evidence link |
| --- | --- | --- | --- |
| D1 | Retain the current NestJS/PostgreSQL boundary as an evaluation input | Observed baseline, not a new approval; simple current data access versus growing coupling | C4 containers and DatabaseService above |
| D2 | Choose performance workload and targets before judging Q1 | Pending; realistic observations versus an unsupported numerical target | C4 backend/database interaction |
| D3 | Define identity/access and IA contracts before consolidating those interfaces | Pending dependencies #15/#16; explicit validation versus premature provider/interface lock-in | C4 context/containers and IA status above |
| D4 | Decide versioned migration and compatibility strategy separately | Pending; repeatability/evolution versus the present runtime initialization | Architecture status and constraint catalog above |

This Markdown register is the versioned decision format for this evaluation; it does not replace missing ADR/UML approvals.

## Acceptance traceability

| Spec | Artifact |
| --- | --- |
| S3 | Q1-Q4 each identify stimulus, context, and a measurable or verifiable expected response |
| S4 | Every scenario identifies components, risks, and future evidence |
| S5 | Pattern table records benefits, costs, limits, and observed/proposed status |
| S6 | Antipattern table states prevention/detection and evidence limits |
| S7 | D1-D4 versioned records link to existing C4 and explicit pending inputs |
