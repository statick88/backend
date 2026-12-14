# Issue 76 — Native type-error and build evidence
Branch: `test/issue-76-build-ci-evidence`; base: `657fbcaeeb41bc0f0143d65ac5bef1ddf802265a`; delivery: single PR, forecast <200 authored lines.
Runner: existing Compose backend-check / manifest lint, typecheck, test:ci and build; Risk: none (final evidence/docs only, no workflow or production change).

## Specs
S1. User: "analiza un issue que este abierto, desarrolla la solucion y envia la informacion al agente lider por los hilos de herdr"
S2. Description: "Preparar el workflow PR que verificará compilación de backend desde su manifiesto futuro."
S3. Acceptance: "Construye el backend usando la configuración declarada por el proyecto."
S4. Acceptance: "Errores de tipos o compilación quedan visibles en registros del PR."
S5. Acceptance: "No crea despliegues, credenciales ni efectos externos."
S6. User correction: "el cidclo se acaba cuando esten en done"
S7. Leader constraint: "Local lint debe PASS y typecheck debe fallar por TS2345 en ubicación y mensaje esperados, no por otro diagnóstico/setup."
S8. Leader constraint: "Una única ejecución remota RED deliberada en PR DRAFT claramente marcado; guardá run/head/conclusión FAILURE y diagnóstico TS accesible desde PR."
S9. Leader constraint: "Ese RED acredita AC2 error DE TIPOS, no afirmes que ejecutó nest build: registrá explícitamente Jest/build/runtime/smoke omitidos por cadena si aplica."
S10. Leader constraint: "Restaurá archivo completo EXACTO original sin casts/ts-ignore/skip ni debilitamiento; diff final tests/producción/workflow/manifests cero."
S11. Leader constraint: "Docs/evidence/tracker deben estar cerrados en candidato final ANTES de su verify final; resultados posteriores en PR/Engram, no bucle commits CI."

## Tasks
T1 | S2-S5,S7 | delegated bounded preparation and parent local lint/typecheck probe | done | local job22 lint PASS/typecheck expected TS2345 exit2; commit: pending
T2 | S3-S5,S7-S10 | parent: single draft native TS RED, exact original restoration, full local/native GREEN and retained receipts | in_progress | approved local TS2345 observed; single draft native RED pending
T3 | S1,S3-S6,S11 | parent: final fixed evidence candidate, own CI, proportional review, protected merge, postmerge, completed closure and central Project Done | pending | commit/receipts: pending

## Log
L1. User original request: "analiza un issue que este abierto, desarrolla la solucion y envia la informacion al agente lider por los hilos de herdr"
L2. Issue https://github.com/statick88/backend/issues/76 OPEN/unassigned, no overlapping PR observed. Existing package.json declares lint, typecheck=tsc --noEmit, test:ci=jest --runInBand, build=nest build; Dockerfile chains them and required PR verify invokes backend-check. No new workflow/job/command/dependency is needed. #75 evidence is precedent only, not #76 native proof.
L3. Leader explicitly reviewed and approved #76 scope: temporary undefined→{} input to existing resolvePort assertion in src/config/port.spec.ts, without changing helper/production/manifests/workflow. Protected-label standing grant #2297 applies with ADMIN checked. Merge/closure authorization remains global; Project remains central. No decisions of product are pending.
L4. Before mutation: original test from current main657fbcaeeb41bc0f0143d65ac5bef1ddf802265a blobee2e03f26f8f9f95f9413aea98022e783dea2ab6,323bytes,SHA256f3d961a650ab6237858b11a983c0e3f9df4211e8d2150955a65cea0ca7ca7dd2. Exact original assertion `expect(resolvePort(undefined)).toBe(DEFAULT_PORT);`. Base worktree clean; ADMIN/default main and issue OPEN confirmed; Compose config exit0. Test must be restored byte-for-byte before GREEN and merge; no cast/ts-ignore/skip or weaker assertion.
L5. Local preflight must show lint PASS then TypeScript TS2345 for `{}` not assignable to `string` at the selected call. One native RED only; if another cause invalidates it, stop without retry. RED typecheck failure does not execute Jest/Nest build/runtime/smoke. GREEN must actually run declared build. No secrets, new infrastructure, deployment, bypass, force/reset, branch/resource deletion or unauthorized Project changes. Preserve earlier worktrees and ajenos. Final evidence head is fixed before its own verify; later outcome URLs go to PR/Engram and local bookkeeping only, not another published commit.
L6. Bounded worker mxnm5s9u-a-usj6 changed only the authorized assertion input and eight procedure-document lines; diff/whitespace checks exit0, parent diff spot-check agrees. ASSESS called once over implementation: unavailable/unassessable due untracked tracker, RDD off/self-verification plan; no retry/lifecycle. status:approved applied under reviewed #2297 grant with ADMIN; issue76 OPEN readback exit0. Existing type:chore will be the sole PR type label, no label catalog requery.
L7. Local job22 command `COMPOSE_PROJECT_NAME=backend-issue76-preflight COMPOSE_DISABLE_ENV_FILE=1 docker compose -f compose.yaml run --build --rm --no-deps backend-check sh -c 'npm run lint && npm run typecheck'` exited2 as expected. Lint passed; only diagnostic in tsc output: `src/config/port.spec.ts(5,24): error TS2345: Argument of type '{}' is not assignable to parameter of type 'string'.` No setup/other-diagnostic failure and no retry. This is local preflight, NOT native AC2 proof and NOT Nest build proof. Jest/build/runtime/smoke not executed. Log /tmp/gpIVKkZH/gentle-jobs-IXmZqF/job-22.log. Check container auto-removed; task-owned network/image retained, no local runtime/DB started.
