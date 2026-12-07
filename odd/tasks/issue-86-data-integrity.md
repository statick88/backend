# Issue 86 parallel cycle
Scope: Catalog only implemented products/orders/distributions constraints and negative cases, with explicit API-validation versus PostgreSQL-backstop evidence limits. Give a future migration validation plan using known fixture values, not an executed migration or invented runner/table. Inventory remains undefined; dependency48 current-state ER exists but its full scope is not approved complete. Do not claim full inventory model or migration acceptance.
Branch: docs/issue-86-data-integrity; independent registered worktree, base6a3e475. Keep issue open unless full acceptance is separately confirmed.

## Specs
S1. User: "ahora vamos a empezar un ciclo de tomar las issues paralelas y a proceder con el trabajo ncecesario"
S2. Issue description: "Documentar restricciones, integridad y trazabilidad a las capacidades; la migración futura se validará con datos conocidos."
S3. Issue acceptance: "El catálogo identifica restricciones de integridad y el caso que cada una debe rechazar."
S4. Issue acceptance: "La futura migración se valida con datos conocidos sin asumir nombres de tablas o comandos."

## Tasks
T1 | S1-S4 | worker (runtime context backstop, disjoint worktree): edit only docs/data-integrity-catalog.md within scope | done | commit: 537e776a3b674ecd9dd7de5c1191ebf8d0f78255.
T2 | S1-S4 | parent: structural/focused checks, isolated Compose suite and real PostgreSQL/public HTTP evidence; assess risk | done | commit: 537e776a3b674ecd9dd7de5c1191ebf8d0f78255.
T3 | S1 | parent: publish separate PR, exact-head CI, sequential merge/update/revalidation; save Engram archive before clean owned worktree removal | in_progress | commit: final remote receipt under Engram odd/issue-86-data-integrity/tasks.

## Log
L1. User: "ahora vamos a empezar un ciclo de tomar las issues paralelas y a proceder con el trabajo ncecesario"
L2. GitHub confirms issues63/86 OPEN and no PRs; dependency48 is OPEN with partial current ER published. Parallel discovery confirms real smoke success path and controlled400/404 error envelopes already implemented. API rejects are not direct SQL FK-failure injection. No new business contract or full48 approval inferred.
L3. #63 rejection cases: blank product name400, syntactically valid absent product UUID for order404, skipped pending→delivered distribution400 before preserving the successful pending→in_transit update. Snapshot all three public collections and derived lengths around each rejection. Preserve existing command startup and final success stdout; every Compose call disables implicit .env.
L4. Existing code already handles these rejections, so no meaningful production RED; documentation has no RED. Tests must assert exact HTTP status/body and unchanged collections without internal maps or invented counters. Use isolated known task-owned test data; never touch production/shared data.
L5. The blocked Archify diagram worktree and all its staged artifacts remain untouched. Preserve primary tests/__pycache__/, old review worktree, branches/volumes and unrelated environments. Do not auto-close issues or edit Projects. Save full scope/results/PR/CI in Engram and confirm ACK before plain clean worktree removal.

L6. Worker mxdta3gi-e-tugc wrote112-linecatalog,structurallinks/provenancechecksPASS. Parent DDL spotcheck matches exact3tabledefinitions; tightened concretePK/FKnull/typefixtures,unparseablequantityvsintegercoercion,andremovedambiguous63-new-caseswording. No current migration-run/forced-SQL evidence claimed. job34 running isolated fullbaselinechecks. Risk:none(initial, documentation-only); futuremigrationstillunavailable,notinvented.

L7. ParentverificationPASS:45tests/8suites+lint/types/Nestbuild inisolatedCompose (job33for63,job34for86),7/7ComposecontractPythonchecksperbranch. #63liveisolatedPGsmokejob32PASSexact3rejectbodies/statusesandallpublicsnapshots/countsunchanged;health13063 HTTP200 {"status":"ok"}. #86DDLspotcheck+locallinks/constraints/evidencelimitsPASS. NativeASSESS invocationforeachcandidatewasrejectedbytoolwithoutstructuredresult;errorreasonwasnotpreservedbywrapperserialization. AssessmentUNAVAILABLE,NOapprovednativeverdictorlineageclaimed,noSTART/reset/recovery/RDDswitchchangeorretry. Actualdiffonlytestassertions/docs,notstartup/API/schema/sharedconsumercontract,soRisk:none;independenthigh-riskverifiernottriggered. GitHubmainprotectionstrictverify,enforce_admins=true;defaultmainconfirmed. EveryrequiredremoteCIgatewillstillrun. Publishedissueclosure/Projectsnotauthorized;PRsRefs-only.

L8. Implementation work-unit commit: 537e776a3b674ecd9dd7de5c1191ebf8d0f78255. This checkpoint only records verified source ownership; final exact-head CI, merge and cleanup are future facts and will be archived externally in the Engram task mirror before any clean-worktree retirement. Do not infer completed remote delivery from this pre-publication Git snapshot.

L9. PR134 MERGED a50cfb1f3e7c687012d371567803b6f6a039326a at2026-12-07T22:14:00Z after required verify PASS run47931274373 on exact467909bd89ffcff353f464e3f0114b4d001a4ddb. Issue86 integrated origin/main in2fc19c8e594ee3639a1bd6a456824dcde193c858 without conflicts. Catalog now traces the inherited real smoke's three public rejection cases, distinct from forced SQL negatives. T2 reopened for this updated candidate: full Compose/static contracts, actual isolated realPGsmoke, and required CI on the NEW final source head. Prior b33952e CI will not authorize merge.

L10. Revalidation after integration PASS at source2c02ef87e5634fde677ff3bc107d08dc0607a10c: job39 full isolated Docker lint/types/45tests8suites/build exit0;7Composecontract tests exit0;updatedcatalog links/evidencelimits PASS. job40 isolated backend-issue86-01a24 realPGsmoke exit0 with exact3rejections/fullunchangedcollections+counts;health13086 HTTP200 exactly{"status":"ok"}. RDD mode status freshly confirms ON(global),clone-localunset;no switch change. This final log-only checkpoint adds no runtime/test behavior. Requiredverify must still pass on its NEW published head before merge.
