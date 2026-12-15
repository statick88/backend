# Issue 192: Google-verified incoming API access
Branch: `feat/issue-192-google-ingress`; base: `5f22908598231b8cd89e687b50e074ae9436dd73`.
Scope: backend ingress only; issue187/S9 remains terminal and untouched.

## Specs
S1. Human requirement: «Proteger las APIs antes de publicarlas».
S2. Human requirement: «Google, solo cuentas autorizadas».
S3. Human requirement: «Admins modifican; colaboradores consultan».
S4. Human requirement: «Solo /health público, sin datos sensibles».
S5. Coordinator-approved design: "mandatory validated audience/server-owned sub→role configuration, sanitized startup failure on absent/invalid config (document that no health can be served before successful boot); official Google SDK by DEFAULT with signature/issuer/audience/time verification; verified principal only".
S6. Coordinator-approved design: "explicit per-handler query/write policies, admin=query+write, collaborator=query, unknown policy denied; only existing GET /health public, preserving200/503 status-only DB-readiness. Auth failures401/403 sanitized with no token/claims/cause echoes."
S7. Coordinator-approved design: "No open registration, implicit domains, client roles, service identity, or outbound AI auth."
S8. Coordinator-approved CI boundary: "CI workflow: synthetic verify-job env only, keep required sequence/failure reporting/cleanup. Base Compose: forward mandatory names on backend only; NO synthetic defaults or fake-mode selectors."
S9. Coordinator-approved test boundary: "New overlay explicitly uses existing check target + TEST-ONLY bootstrap; normal image/entrypoint stays real Google and excludes bootstrap. Bootstrap overrides ONLY verifier via Nest testing DI, retains real guard/policy/config/DatabaseService."
S10. Coordinator-approved preservation rule: "Preserve ALL current real-PG positive/body/state and authorized400/404/rejected-write oracles; add collaborator-write denial/no-mutation across3collections. Never convert success checks to401 to greenwash. Restore existing DB-error and missing-DB test reachability with synthetic auth context. Do not claim injected identity proves live Google auth."
S11. Coordinator-approved verification: "Use meaningful test-first HTTP RED/GREEN for requested rules, preserve authorized existing behavior, focused/full/contract/runtime/real-PG checks." "Standard assessment read-only with named risks2/5 and its applicable independent verification; RDDoff/no lifecycle." "Do not invent a new one-attempt restriction; honor actual bounded outcomes/budgets and unavailable verifiers."
S12. Coordinator-approved scope/delivery: "No Dockerfile/.dockerignore/tsconfig/main.ts/database/schema/migration/source187/image/harness/AI/frontend/Render/private-value changes." "Existing authorized delivery cycle: PR exacthead/currentbase CI → normal protected merge → exactpostmerge CI → observed issue/Project outcome; no Render deployment authorized here."
S13. Coordinator-approved dependency/review boundary: "SDK addition may update package+lock only; choose a documented compatible version, no unrelated dependency upgrades or system installs." "No line golf, fake size exception, separating tests away, or independent writers for dependent units. Disclose unavoidable overage before expanding a slice."

## Tasks
T1 | S2,S5,S7,S11,S13 | parent inline SDK/config foundation, unit RED/GREEN and docs; Risk: item2/config and item5/dependency | in_progress | commit pending
T2 | S1-S7,S11,S13 | parent inline real guard + semantic policy, HTTP RED/GREEN and test fixtures; dependent on T1 | pending | commit pending
T3 | S1-S13 | parent inline actual AppModule/controller integration + existing HTTP preservation + exact approved CI/Compose/PG wiring, docs and live evidence; dependent on T2 | pending | commit pending
T4 | S1-S13 | parent read-only assessments over work-unit commits, self-checks plus feature-end independent verify for risks2/5 and parent spotcheck; never187verification | pending | commit pending
T5 | S1-S13 | authorized feature-chain delivery, current ADMIN/MAINTAIN/policy, exact-head/base CI, protected merge/postmerge and observed issue/Project disposition | pending | commit pending

## Log
L1. Coordinator request/authorization df3770a83e93e6c7e389cfbd455856d9 (verbatim):
SCOPE #192 APPROVED — implementation is now authorized, including the exact CI/PG delta in c82d64. No further product decision blocks this incoming-backend unit; AI trust remains outside it.
Before the first source write, create a clean isolated feature branch/worktree from current main, register it, and create odd/tasks/issue-192-google-ingress.md + its explicit-project Engram mirror + visible todo. Quote the human requirements verbatim: «Proteger las APIs antes de publicarlas»; «Google, solo cuentas autorizadas»; «Admins modifican; colaboradores consultan»; «Solo /health público, sin datos sensibles». Record the approved technical design/constraints as coordinator decisions, not invented human quotes. Keep historical #49/#87 documentary outcomes intact.
Approved design: mandatory validated audience/server-owned sub→role configuration, sanitized startup failure on absent/invalid config (document that no health can be served before successful boot); official Google SDK by DEFAULT with signature/issuer/audience/time verification; verified principal only; explicit per-handler query/write policies, admin=query+write, collaborator=query, unknown policy denied; only existing GET /health public, preserving200/503 status-only DB-readiness. Auth failures401/403 sanitized with no token/claims/cause echoes. No open registration, implicit domains, client roles, service identity, or outbound AI auth.
## Allowed edit surfaces
src/app.module.ts
src/app.controller.ts
src/products/products.controller.ts
src/orders/orders.controller.ts
src/distributions/distributions.controller.ts
src/auth/access.guard.ts
src/auth/google-token.verifier.ts
src/auth/auth.config.ts
src/auth/access-policy.ts
test/auth.e2e-spec.ts
test/auth.config.spec.ts
test/google-token.verifier.spec.ts
test/helpers/auth-fixture.ts
test/helpers/auth-smoke.bootstrap.cjs
test/health.e2e-spec.ts
test/products.e2e-spec.ts
test/orders.e2e-spec.ts
test/distributions.e2e-spec.ts
test/app-configuration.e2e-spec.ts
test/database-errors.e2e-spec.ts
.github/workflows/ci.yml
compose.yaml
compose.auth-smoke.yaml
scripts/verify-products-postgres.sh
tests/test_ci_workflow_contract.py
tests/test_compose_contract.py
README.md
docs/authentication-strategy.md
docs/access-needs-matrix.md
package.json
package-lock.json
odd/tasks/issue-192-google-ingress.md
## Hard boundaries
CI workflow: synthetic verify-job env only, keep required sequence/failure reporting/cleanup. Base Compose: forward mandatory names on backend only; NO synthetic defaults or fake-mode selectors. New overlay explicitly uses existing check target + TEST-ONLY bootstrap; normal image/entrypoint stays real Google and excludes bootstrap. Bootstrap overrides ONLY verifier via Nest testing DI, retains real guard/policy/config/DatabaseService. Preserve ALL current real-PG positive/body/state and authorized400/404/rejected-write oracles; add collaborator-write denial/no-mutation across3collections. Never convert success checks to401 to greenwash. Restore existing DB-error and missing-DB test reachability with synthetic auth context. Do not claim injected identity proves live Google auth.
No Dockerfile/.dockerignore/tsconfig/main.ts/database/schema/migration/source187/image/harness/AI/frontend/Render/private-value changes. SDK addition may update package+lock only; choose a documented compatible version, no unrelated dependency upgrades or system installs. Scope delta beyond this list: report concrete need before writing.
Use meaningful test-first HTTP RED/GREEN for requested rules, preserve authorized existing behavior, focused/full/contract/runtime/real-PG checks. No real tokens, secrets, external Google login probes, production DB/data, other projects, or volume deletion. Standard assessment read-only with named risks2/5 and its applicable independent verification; RDDoff/no lifecycle. This is NEW192 verification, NEVER repair/retry/substitute proof for187S9. Do not invent a new one-attempt restriction; honor actual bounded outcomes/budgets and unavailable verifiers.
Plan cohesive reviewable work-unit commits around400 authored lines with tests/docs alongside behavior; separate SDK/config, guard/policy integration, and test/CI wiring only where each is coherent and verified. No line golf, fake size exception, separating tests away, or independent writers for dependent units. Disclose unavoidable overage before expanding a slice. Route writer by actual triggers, not file count.
ADMIN/MAINTAIN must be current before remote metadata changes: human2297 permits approved scope label+one canonical feature type; read repo policy/read back, no guard bypass. Existing authorized delivery cycle: PR exacthead/currentbase CI → normal protected merge → exactpostmerge CI → observed issue/Project outcome; no Render deployment authorized here. Keep187/8 terminal frozen; no operations53/52.
L2. Before source edits: main public ref verified5f229; canonical original branch test/issue-62-configuration-rules with foreign untracked tests/__pycache__ preserved. Created clean .worktrees/issue-192-google-ingress at5f229, new branch feat/issue-192-google-ingress; Docker29.10.1/Compose5.8.1/base Compose config exit0. No187/53/52 operations.
L3. Parent technical plan (not new human quotes): Google SDK official documented version10.5.0 candidate; audience required; account JSON map keyed by verified stable Google sub with role admin|collaborator, strict parser and generic startup error. Exact settings names GOOGLE_CLIENT_ID and AUTH_AUTHORIZED_ACCOUNTS, no values read. Official Context7 /googleapis/google-auth-library-nodejs verifies signature/issuer/aud/time and stable sub.
L4. Forecast about1100 authored lines excluding generated lockfile; coherent unit estimates T1~300, T2~400, T3~450-550 due inseparable global-guard/positive-realPG wiring. Advisory400 is not code-golf; disclose measured overage before expanding slices. Selected feature-branch-chain under standing delivery-shape discretion, not an inherited192human quote or a single oversizedPR. Source units dependent, no independent writer trigger; inline implementation, one final independent192verification after all units. Native RDD remains off. No public default partial auth.
