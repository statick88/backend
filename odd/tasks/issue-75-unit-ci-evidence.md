# Issue 75 — Native PR unit-test evidence
Branch: `test/issue-75-unit-ci-evidence`; base: `10f760d10e0be47d5ad524cbd91f518f983fb9a6`; delivery: single PR, forecast <200 authored lines.
Runner: existing Compose `backend-check` / manifest `npm run test:ci`; Risk: none (test/evidence only, no workflow or production change).

## Specs
S1. User: "analiza un issue que este abierto, desarrolla la solucion y envia la informacion al agente lider por los hilos de herdr"
S2. Description: "Preparar el workflow PR que ejecutará pruebas unitarias del backend cuando el manifiesto exista."
S3. Acceptance: "Ejecuta las pruebas unitarias declaradas para módulos y validaciones NestJS."
S4. Acceptance: "Una prueba fallida bloquea el check y conserva su diagnóstico en el PR."
S5. Acceptance: "La definición resuelve comandos desde el manifiesto disponible, no desde comandos inventados ahora."
S6. User correction: "el cidclo se acaba cuando esten en done"
S7. Leader constraint: "Una única ejecución remota RED deliberada."
S8. Leader constraint: "Antes de publicar, comprobá que el fallo es de Jest esperado y que lint/types no lo interceptan: fallo de setup/lint NO acredita AC2."
S9. Leader constraint: "Después restaurá EXACTAMENTE la aserción original, no la debilites ni la elimines; readback debe comprobar identidad del archivo respecto del base salvo cambios solicitados (aquí ninguno final)."
S10. Leader constraint: "Ningún merge mientras RED o prueba sin restaurar."

## Tasks
T1 | S1-S5 | delegated bounded preparation: document existing command chain and prepare one temporary failing assertion for native CI proof | done | commit: 82c096299ccd4bb50f1e51cc2840a957472b26e2; diff/whitespace checks exit 0
T2 | S3-S5,S7-S10 | parent: approved draft PR RED run, retain exact head/check/Jest diagnostic, then restore only the temporary assertion and observe GREEN | in_progress | leader scope reviewed; local lint/type/Jest preflight before single native RED pending
T3 | S1,S3-S6 | parent: proportional review, guarded merge, postmerge CI, completed closure, Engram receipt and central Project Done readback | pending | commit/receipts: pending

## Log
L1. User original request: "analiza un issue que este abierto, desarrolla la solucion y envia la informacion al agente lider por los hilos de herdr"
L2. Issue: https://github.com/statick88/backend/issues/75, OPEN/unassigned and no open PRs observed. Existing package.json declares test:ci=jest --runInBand; Dockerfile chains lint && typecheck && test:ci && build; PR verify invokes backend-check. No workflow change is justified. Missing proof is an actual failed unit assertion surfaced as a failing native PR check with diagnostic.
L3. Assumption/technical plan: a draft PR may contain one deliberately wrong expected literal in src/config/port.spec.ts, clearly documented as a controlled CI probe; restore it in the next commit before any merge. Do not modify production config, workflows, contracts or data. Never merge the RED commit. Leader scope review is pending before applying status:approved or publishing; global merge/closure grant does not substitute for protected-label scope review.
L4. Existing rules preserved: no secrets, normal pushes only, no bypass/force/reset/branch or resource deletion; Project remains central. Prior #80/#83 already Done real. Reviewer/CI results must bind to the exact head and base; no historical CI reuse. Native RDD is off; ASSESS only, no review lifecycle. The test is a controlled failure-propagation probe, not a claimed product bug or a business change.
L5. T1 prepared by gentle-ai-worker and spot-checked by parent: only the expected-literal probe/comment and four documentation lines, plus this tracker. Worker diff/whitespace/status checks exit 0. No test execution claimed: native RED/GREEN is T2. Source work unit 82c096299ccd4bb50f1e51cc2840a957472b26e2 committed locally; no push, PR or label applied at that point. ASSESS once returned unassessable due untracked tracker, RDD off/self-verification plan; no retry/lifecycle.
L6. Leader reviewed #75 scope and authorized its protected approval under #2297: "Una única ejecución remota RED deliberada." "Antes de publicar, comprobá que el fallo es de Jest esperado y que lint/types no lo interceptan: fallo de setup/lint NO acredita AC2." "Después restaurá EXACTAMENTE la aserción original, no la debilites ni la elimines; readback debe comprobar identidad del archivo respecto del base salvo cambios solicitados (aquí ninguno final)." "Ningún merge mientras RED o prueba sin restaurar."
L7. Original src/config/port.spec.ts at base 10f760d: blob ee2e03f26f8f9f95f9413aea98022e783dea2ab6, 323 bytes, SHA256 f3d961a650ab6237858b11a983c0e3f9df4211e8d2150955a65cea0ca7ca7dd2. Original assertion exactly `expect(resolvePort(undefined)).toBe(DEFAULT_PORT);`. Readback exit 0. Probe expects DEFAULT_PORT + 1; final file must match original blob exactly. Docker daemon 29.10.1 and Compose config pass. Local preflight job11 runs lint, typecheck and focused Jest before any remote publication.
L8. ADMIN/default main reverified. Neither type:test nor type:chore existed in targeted lookup; created type:chore as skill fallback and applied status:approved to issue75 under explicit leader scope review. Readback issue75 OPEN with status:approved, exit 0. No PR/push yet; eventual draft PR uses exactly type:chore. Project unchanged.
L9. Local pre-publication job11: `COMPOSE_PROJECT_NAME=backend-issue75-preflight COMPOSE_DISABLE_ENV_FILE=1 docker compose -f compose.yaml run --build --rm --no-deps backend-check sh -c 'npm run lint && npm run typecheck && npm run test:ci -- --runTestsByPath src/config/port.spec.ts'` exited 1 as intended. Full log inspected: lint and typecheck completed successfully, Jest ran and failed only the selected assertion with Expected: 3001 / Received: 3000, src/config/port.spec.ts:6:36; one failed/one passed, two total. This is local preflight, NOT AC2 native PR proof. Log: /tmp/gpIVKkZH/gentle-jobs-IXmZqF/job-11.log. No retry. No runtime/database service started; check container auto-removed, project network/image retained.
