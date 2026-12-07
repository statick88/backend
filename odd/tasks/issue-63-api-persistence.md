# Issue 63 parallel cycle
Scope: Extend only test assertions in the existing real-PostgreSQL smoke: preserve all success paths and startup/Compose/environment semantics; add exactly three controlled rejections with complete public products/orders/distributions snapshots and derived lengths before/after each rejection. No production behavior, schema, dependency, migration, CI or stdout success-message changes.
Branch: test/issue-63-api-persistence; independent registered worktree, base6a3e475. Keep issue open unless full acceptance is separately confirmed.

## Specs
S1. User: "ahora vamos a empezar un ciclo de tomar las issues paralelas y a proceder con el trabajo ncecesario"
S2. Issue description: "Implementar pruebas de integración que comprueben operaciones API contra persistencia aislada."
S3. Issue acceptance: "Las pruebas ejercitan operaciones API contra persistencia aislada y verifican el estado guardado o rechazado."
S4. Issue acceptance: "Un fallo de integridad o persistencia no deja una operación presentada como exitosa."

## Tasks
T1 | S1-S4 | worker (runtime context backstop, disjoint worktree): edit only scripts/verify-products-postgres.sh and docs/test-evidence.md within scope | done | commit: b778e558a86eb975e26ce9e66c13f5793d882d94.
T2 | S1-S4 | parent: structural/focused checks, isolated Compose suite and real PostgreSQL/public HTTP evidence; assess risk | done | commit: b778e558a86eb975e26ce9e66c13f5793d882d94.
T3 | S1 | parent: publish separate PR, exact-head CI, sequential merge/update/revalidation; save Engram archive before clean owned worktree removal | in_progress | commit: final remote receipt under Engram odd/issue-63-api-persistence/tasks.

## Log
L1. User: "ahora vamos a empezar un ciclo de tomar las issues paralelas y a proceder con el trabajo ncecesario"
L2. GitHub confirms issues63/86 OPEN and no PRs; dependency48 is OPEN with partial current ER published. Parallel discovery confirms real smoke success path and controlled400/404 error envelopes already implemented. API rejects are not direct SQL FK-failure injection. No new business contract or full48 approval inferred.
L3. #63 rejection cases: blank product name400, syntactically valid absent product UUID for order404, skipped pending→delivered distribution400 before preserving the successful pending→in_transit update. Snapshot all three public collections and derived lengths around each rejection. Preserve existing command startup and final success stdout; every Compose call disables implicit .env.
L4. Existing code already handles these rejections, so no meaningful production RED; documentation has no RED. Tests must assert exact HTTP status/body and unchanged collections without internal maps or invented counters. Use isolated known task-owned test data; never touch production/shared data.
L5. The blocked Archify diagram worktree and all its staged artifacts remain untouched. Preserve primary tests/__pycache__/, old review worktree, branches/volumes and unrelated environments. Do not auto-close issues or edit Projects. Save full scope/results/PR/CI in Engram and confirm ACK before plain clean worktree removal.

L6. Worker mxdta3iq-f-clom implemented exactly3rejectionchecks+fullpublicsnapshots/counts and documentation; bash-n,whitespaceandpackagemappingPASS. Parent read all helper/case code and preserved positive path. job32 exit0: isolated backend-issue63-01a24 PostgreSQL smokePASS; HTTP13063 health200 exactly{"status":"ok"}; all3negativeexpectedstatus/bodyandno-state-change assertions reached success. job33 exit0: lint/types,45tests/8suites,NestbuildPASS; Composecontract totals to confirm from full log. No production/schema/startup edits. No fakeRED. Risk:none(initial, test assertions/doc only).

L7. ParentverificationPASS:45tests/8suites+lint/types/Nestbuild inisolatedCompose (job33for63,job34for86),7/7ComposecontractPythonchecksperbranch. #63liveisolatedPGsmokejob32PASSexact3rejectbodies/statusesandallpublicsnapshots/countsunchanged;health13063 HTTP200 {"status":"ok"}. #86DDLspotcheck+locallinks/constraints/evidencelimitsPASS. NativeASSESS invocationforeachcandidatewasrejectedbytoolwithoutstructuredresult;errorreasonwasnotpreservedbywrapperserialization. AssessmentUNAVAILABLE,NOapprovednativeverdictorlineageclaimed,noSTART/reset/recovery/RDDswitchchangeorretry. Actualdiffonlytestassertions/docs,notstartup/API/schema/sharedconsumercontract,soRisk:none;independenthigh-riskverifiernottriggered. GitHubmainprotectionstrictverify,enforce_admins=true;defaultmainconfirmed. EveryrequiredremoteCIgatewillstillrun. Publishedissueclosure/Projectsnotauthorized;PRsRefs-only.

L8. Implementation work-unit commit: b778e558a86eb975e26ce9e66c13f5793d882d94. This checkpoint only records verified source ownership; final exact-head CI, merge and cleanup are future facts and will be archived externally in the Engram task mirror before any clean-worktree retirement. Do not infer completed remote delivery from this pre-publication Git snapshot.
