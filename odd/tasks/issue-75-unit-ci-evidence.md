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

## Tasks
T1 | S1-S5 | delegated bounded preparation: document existing command chain and prepare one temporary failing assertion for native CI proof | in_progress | commit: pending
T2 | S3-S5 | parent: approved draft PR RED run, retain exact head/check/Jest diagnostic, then restore only the temporary assertion and observe GREEN | pending | commit/receipts: pending
T3 | S1,S3-S6 | parent: proportional review, guarded merge, postmerge CI, completed closure, Engram receipt and central Project Done readback | pending | commit/receipts: pending

## Log
L1. User original request: "analiza un issue que este abierto, desarrolla la solucion y envia la informacion al agente lider por los hilos de herdr"
L2. Issue: https://github.com/statick88/backend/issues/75, OPEN/unassigned and no open PRs observed. Existing package.json declares test:ci=jest --runInBand; Dockerfile chains lint && typecheck && test:ci && build; PR verify invokes backend-check. No workflow change is justified. Missing proof is an actual failed unit assertion surfaced as a failing native PR check with diagnostic.
L3. Assumption/technical plan: a draft PR may contain one deliberately wrong expected literal in src/config/port.spec.ts, clearly documented as a controlled CI probe; restore it in the next commit before any merge. Do not modify production config, workflows, contracts or data. Never merge the RED commit. Leader scope review is pending before applying status:approved or publishing; global merge/closure grant does not substitute for protected-label scope review.
L4. Existing rules preserved: no secrets, normal pushes only, no bypass/force/reset/branch or resource deletion; Project remains central. Prior #80/#83 already Done real. Reviewer/CI results must bind to the exact head and base; no historical CI reuse. Native RDD is off; ASSESS only, no review lifecycle. The test is a controlled failure-propagation probe, not a claimed product bug or a business change.
