# Issue 103 test evidence guide
Exercise the project skills on a bounded documentation issue and collect current verification evidence.
Branch: docs/issue-103-test-evidence; retain prior skill work as separate commits. No automatic issue closure.

## Specs
S1. User: "para probar los skills y el flijo, tomemos otro issue"
S2. Issue #103 description: "Documentar qué evidencia de pruebas corresponde a cada capacidad sin inventar comandos antes de existir manifiestos."
S3. Issue #103 acceptance: "La guía identifica qué capacidad se verifica, qué resultado se espera y qué evidencia debe conservarse."
S4. Issue #103 acceptance: "No inventa comandos antes de que existan manifiestos aplicables."

## Tasks
T1 | S1-S4 | parent plus scoped explorer: select ready issue, verify actual prerequisite artifacts, define bounded changes | done: contracts, mock HTTP tests and real PostgreSQL script exist; AI integration pending, issue65 not declared complete | commit: 8312088.
T2 | S1-S4 | worker (runtime context backstop): write evidence matrix and README entry; apply all three local skills | done: bounded guide and README link, corrected command-source assertions and script stdout limits; structural checks passed | commit: 8312088.
T3 | S1-S4 | parent checks: links, manifests, Compose contracts, backend-check, real database smoke and healthy HTTP; assess candidate | done: 7 Compose contracts, 39 tests, lint/types/build, real PostgreSQL API smoke and exact HTTP200 passed; ASSESS unavailable with self-verification plan | commit: 8312088.
T4 | S1 | parent delivery: commit reviewable docs unit; publish PR with existing skill commits separately identifiable; require exact-head verify before authorized merge | done: PR128 verify passed on exact head8312088; merged normally as e780b6e, no bypass | commit: 8312088 (delivery receipt retained on feature branch).

## Log
L1. User: "para probar los skills y el flijo, tomemos otro issue"
L2. Selected https://github.com/statick88/backend/issues/103. Its dependency65 remains OPEN; contracts and test artifacts exist, while AI integration is explicitly pending. Issue101 was rejected as unavailable integration work. Scope: docs/test-evidence.md and README discovery link, no runtime/code/schema/CI changes.
L3. Skill paths: .pi/skills/backend-issue-flow/SKILL.md, backend-verification/SKILL.md, backend-delivery-guardrails/SKILL.md. Existing skills commits be451e5/058b444 remain separate. Preserve pre-existing tests/__pycache__/ and running backend-issue90-smoke services at http://127.0.0.1:32768/health.
L4. Current host standing permission covers ordinary delivery choices, not secrets, native consent or bypass. Discover current target policy and CI; do not silently close issues or update Projects. Documentation-only means no meaningful RED. Run the documented applicable checks rather than claiming test presence is proof.
L5. Job1 exit0: Compose configuration, 7 contract tests, 8 Jest suites/39 tests, ESLint, TypeScript and Nest build passed. The documented PostgreSQL script passed against isolated project backend-issue103-1796578594-108782 on port56343; final health was HTTP200 exactly {"status":"ok"}, both services healthy and retained. Links and manifest/CI command provenance passed. Early worker assertion failures were malformed check scripts, not product failures, and were corrected. Native ASSESS unavailable due untracked declaration; returned self-verification, no independent verifier or reviewDue. No native START. Current main protection requires strict verify with enforce_admins true; no bypass. Risk: none (documentation-only).
L6. Delivery observed: PR128 merged at 2026-12-06T17:40:18Z as e780b6e5e25b688fb726ec77b8b51948bc518824. Required verify PASS: run47680376224/job146179790649, exact head83120881448b1ec39ef7787c3f1611f1bce2da85. Skills and guide are on main. This closure receipt is retained separately on the feature branch after merge, not represented as part of the reviewed main candidate. Issue103 and dependency65 remain OPEN; Projects unchanged. Existing environments and Python cache preserved. No post-merge main workflow result claimed.
