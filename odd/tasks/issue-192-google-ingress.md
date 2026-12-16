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
T1 | S2,S5,S7,S11,S13 | parent inline SDK/config foundation, unit RED/GREEN and docs; Risk: item2/config and item5/dependency | done | c18c20bf925815e5048bcad7c72cb800002b926b; self90GREEN125/audit89EXIT0, 252authored+329generated
T2 | S1-S7,S11,S13 | parent inline real guard + semantic policy, HTTP RED/GREEN and test fixtures; dependent on T1 | done | self93GREEN138; core commit to record after creation; activation remainsT3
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

L5. Trackingplancommit3135e7c created before implementation. Nodepublicbase job78EXIT0/digestbe979e5523c76fa4d5ca4ebd3099078f220aa47ec39c48ad5b5df9314debd6eb. IsolatedSDKjob79EXIT1 before npm config resolution: `double-loading config "/dev/null" as "global", previously loaded as "user"`; no registry install/manifests copied to host. Ownedcontainer EXIT trap removed it; package/lock diff readback empty. Bounded preparation correction uses distinct nonexistent /tmp config paths, not credentials or a new registry/version. This is192dependency prep, not187verification/retry. T1 source has deliberateNotImplemented contracts and tests; no RED claimed before execution.

L6. Background job80 started for the same pinned Google SDK10.5.0 manifest-only preparation, with distinct nonexistent /tmp npm user/global config paths. Only package+lock will be copied back after checking all pre-existing locked versions unchanged; exact owned container cleanup installed. T1 config/SDK tests and NotImplemented contract stubs ready, foundation docs added; RED not yet executed, no auth activation or verification claimed. Resume automatically on job80 completion; no polling or187actions.

L7. SDKpreparationjob80EXIT0/10s: exactgoogle-auth-library10.5.0 pinned, allpreviouslockedversionsunchanged, onlypackage+lockcopiedback, ownedcontainerbded5611ccce68a9ab02451097614d12bce7b112231b9b471ad8f4817a7ed8dd removed. No system/npm upgrade. T1focusedREDjob81 nowRUNNING on ownComposeprojectissue192-01a274ef-check, existingchecktarget/current192source; commandsnpm run test:ci -- --runTestsByPath test/auth.config.spec.ts test/google-token.verifier.spec.ts, cleanupinstalledandactualexitpreserved. NotImplementedcontractsremainuntilmeaningfulREDobserved; no tests/featureGREENclaimed.

L8. Root6a4512358ffc2ff318d19e6519972644 accepted~1100authoredforecast/T3~450-550cohesiveactivation+positiveCI/PGwiring, no fakeexception/partialdefault. SDK/configandcoreguardunitsmustnotclaimprotectedruntimebeforeT3activation. Actualcountsrequiredprepublication.
L9. GenuineRED81EXIT1/20testsFAILED(notmoduleload), cleanup0. FirstGreen82focused20PASS/10contractsPASS thenlint3SDKcallback-overloadmockerrors; types/full/buildNOTRUN. CorrectedtestsbyselectingSDKPromiseoverload(no casts/lintsuppression) andoneEOFblank(gitdiffcheck2preserved→now0). Job83focused20PASS/lint/typesPASS/10contractsPASS; full125=123PASS/2FAILdependencysecurity:newSDKgraphgcp-metadata/gaxios7.1.3/rimraf5/glob10 addsminimatch9.0.9 forbiddenbyexistingpolicy. BuildNOTRUN. No business/187sourcechanged.
L10. ONE192ASSESS/escalate5(reasonalsosecurity2)returnednativeunassessable,candidateNULL,untrackedfiles; RDDoffreturnedplanwriterSelfVerificationtrue/independentVerifiertrue. Dockerauto-createdodd/no-docker-credentials builderstate remainsuntracked/unread; NOdelete/declaration/status/lifecycle/reassessretry/bypass. Followseparate192self+featureendindependentplan, never187budgetreuse.
L11. Package+lockapprovedscope correctionofNEWSDKtransitiveonly: addoverridegoogle-auth-library→minimatch11.0.10, keepdependency-security.spec.tsUNCHANGED(notAllowededit). Job84RUNNINGfromMAINoriginalpubliclockinsideownmanifest-onlycontainer; validateeverypre-existingMAINpackageversionunchangedandallminimatch11.0.10beforecopyback. No unrelatedupgrades/fallback/realGoogleprobe. T1stillinprogress, fullGREEN/buildpending.

L12. SDK-onlytransitivecorrectionjob84EXIT0/11s: isolatedpackage-onlycontainer289b1ecc7c9e82f1614ce9c41307d7201d3ec4ed05f0aa7828a68499f2df06be removed, allMAINpre-existingversionspreserved, resolvedminimatchonly11.0.10. ExistingdependencysecuritytestsUNCHANGED. Job85RUNNINGownfocused20+lint/types/fullJest/build+10contractsafterthissingledependency-policycorrection; noGREEN/fullbuildclaimedpendingresult. Thisdoesnotreset187verificationorNativeASSESSavailability. Samecaller-ownedCIprojectcleanupincluded.

L13. Requiredcheckjob85EXIT1/8s: contracts10PASS/cleanup0, butDockerfile'sUNCHANGED`npm ci --ignore-scripts` failedEUSAGElockoutofsync, expectingminimatch9.0.9/brace-expansion2.1.8/balanced-match1.0.2. NOJest/types/buildranin85. Previousjob84'sstructuralversionguardPASSdidNOTestablishcleaninstallability. Diagnosedgeneratorscopedancestoroverridevsnpmciresolvermismatch; NOinstallflags/testpolicy/npmversion/registrychanged.
L14. Boundednormal192npmci-lockcorrection: selectoracotadoEXACTNEWrimraf@5.0.10→minimatch11.0.10, stillonlynewSDKgraph. Job86RUNNINGisolatedmanifestprepfromMAINpubliclock, alloldversionsguardandactual`npm ci --ignore-scripts`requiredBEFOREcopyback. No dynamic/silentfallback/unrelatedupgrade. Existingstandardcheckcorrectionbudgetapplies; no newOneAttemptlimitandnoreset. T1stillinprogress/noSDKunitcommit, globalguardnotactivated. 187S9continuesTerminalSTOP.

L15. Lock-synccorrectionjob86EXIT0/33s: ALLoldMAINpackageversionsunchanged/allminimatch11.0.10, actualnpmci--ignore-scriptsPASS614packages; ownedcontainer5ed5227fbd8899e220551cfc8a4720f1f83ed0d5f7c5aafa2dfa977b321363a6 removed, copybackAFTERvalidatedcleaninstall. npmwarnsdeprecatedglob10.5/node-domexception1 and4moderateauditfindings; NOTzerovulnclaim. Job87ownfullfocused/lint/types/Jest/build+contractsRUNNING. Existingdocs/dependency-security-policy.mdread-onlyrequiresfunctionalANDAUDITvalidation; job88publiclock-onlyauditmetadataRUNNINGwithoutfixes/tokens/Googlelogin/runtimeprobes. Noautoauditfix/secretreads/registryfallback/securitytestchanges. T1stillinprogresspendingactualfull+auditoutcomes; planreviewed, T2-T5orderingunchanged.

L16. Fullselfjob87EXIT0/87s: focused20PASS/full125PASS15suites(12.679s)/lint/types/Nestbuild/10contracts/cleanup0. Separatepolicyrequiredaudit88EXIT1/7s:4moderate0high0critical; newSDKparentrollupsgcp-metadata/gaxios/rimraf→glob10.5.0. ActualadvisoriesGHSA-3g3m-2fjr-6pw4andGHSA-c6wh-w8c3-cv3g affectnewglob, fixavailabletrue. No assertionthatfulltestGREENmeanscleanaudit.
L17. Onecontrolledscopedremediationforthisauditfinding: exactNEWrimraf@5.0.10 overrideglob14.0.6+minimatch11.0.10(versionsalreadyinMAIN; preservealloriginalMAINpins), sameapprovedpackage+locksurfaces. Job89RUNNINGfreshownpublicmanifestcontainer: regenerate+versionguard+actualnpmci+rimraf5/glob14compatibilityonasingleown/tmp/syntheticfile+publiclockauditBEFOREcopyback. No npm auditfix/globalupdates/testsuppression/newCLI/deps/realGoogletokens or otherproject/volumeaccess. Currentdependencycandidatechangedso87proofnotautomaticallyinherited; repeatapplicablefullselfchecksaftervalidatedlock. 192T1notDone/committed; normalexistingcorrectionboundsapply, no extraone-attemptrestriction or187budgetreset.

L18. ScopedSDK-auditremedyjob89EXIT0/27s: allpre-existingMAINversionsunchanged, allglob14.0.6/minimatch11.0.10; actualnpmciPASS; rimraf5/glob14own/tmp/syntheticglob-removalcompatPASS; currentpubliclocknpmAuditEXIT0/0reportedvulnerabilities(allseverities). Container9e4a28e9550fe7fa5ab665d3d045ce1a8716b30e100f81ae5d9d2c504c3fd241removed, lockcopybackAFTERchecks. Thisiscurrentauditfindingcountnotwholeproducttrustguarantee. Job90RUNNINGcurrentcandidatefocused/full/lint/types/build/10contracts+ownedcleanupbeforeT1commit; noinheritanceof87oldgraphGREEN. No independent192verifier/publish/defaultmergeyet. No187/S9/53/52ops.

L19. CurrentSDKgraphjob90EXIT0/88s: focus20PASS/full125PASS15suites15.212s/lint/types/Nestbuild/10contracts/cleanup0, SDKscopedactualnpmci+rimraf/globcompat+publicaudit0already89. OfficialGitHubadvisoryreadbatchEXIT0: c859firstpatched11.0.8; g3hv11.0.1;3924=11.0.10;glob3g=13.0.7/14.0.2;globc6=14.0.6. Allnotwithdrawn. Confirmsselectedminimatch11.0.10/glob14.0.6 patched, notjustallowlisttest. Finalpackage/lockdiffvsMAIN5+0authoredmanifest/321adds8dels329generatedlock; alloldMAINversionsUNCHANGED. Reportactualfullsliceafterfinalstage. T1DONEonlyfoundationverified/notglobalguard/no protectedruntimeclaim; T2-T5stillpending, NativeunassessableNOTapproval.
L20. Coordinator236d8628a7a3c9aa3a18cd7f6473310d (verbatim):
Continue the #192 dependency correction within the approved package.json/package-lock.json scope and existing correction budget. Keep both security failures visible; T1/build are not green or done yet.
A minimatch9→11 override crosses a major version: confirm the official advisory remediation and compatibility with the new SDK/rimraf/glob chain rather than relying only on the allowlist test. Scope it strictly to the newly introduced SDK subtree. Preserve prior main dependency versions and report the lockfile delta; if that cannot be achieved safely, stop with the concrete dependency constraint instead of widening upgrades or weakening policy.
Then run the planned focused/full/security-contract/build checks and retain actual exit codes. No extra unrelated probes or real Google credentials.
Keep the unassessable result and returned self+independent192 plan; do not delete/exclude builder files to force admission, inspect credential material, retry assessment, or invoke lifecycle. Commit only approved source surfaces, never builder state. #187/S9 remains frozen and this correction supplies no substitute proof for it.

L21. T1workunitcommitFULLc18c20bf925815e5048bcad7c72cb800002b926b createdwithALLtests+foundationdocs+lock; exact252authored+329generated(321adds8delslock)=581reviewlines8files. No builderstatecommitted. Branchrefs: feat/issue-192-sdk-config=c18; feat/issue-192-feature-tracker=plan3135; currentfeat/issue-192-google-ingresscontinuesdependentT2/T3withoutbranchswitch/reset. No remotepublication/guardactivation/defaultmerge. T2startsHTTPREDforrealguard/semanticmetadata; productionactivationANDCI/PGwiringremaininseparableT3. T1Nativeassessmentstillunavailable/no retry; applicableindep192featureendpending.

L22. T2HTTPcontracttests+syntheticfixtureswrittenBEFOREauthorizationimplementation: test/auth.e2e-spec.ts13cases; actualAppControllerhealth+test-onlyFixtureControllerquery/write/POST-query/unknownpolicy/public-marker-impostor. ConfigSDKproviderinjectedsyntheticviaNestTestModule, actualguardclassregisteredONLYthere. AccessGuardNEWunimplementedpass-throughcontractstub(noexistingworkingbehaviorreplaced); NOTinAppModule/defaultimageentrypoint. Newmetadatahelpers+healthhandlerannotationdoNOTactivateprotection. Job91RUNNINGfocusedHTTPREDwithownComposeproject/cleanup, noREDorGREENclaimbeforeactualresult. Rejecttestsassertexact401403body, no writes, publicbefore/aftercollectionequalandnextpublicIDcounterunchanged. No globaladminmode/headertrust/realGoogleprobe.

L23. T2meaningfulHTTPRED91EXIT1/14s:7behaviorfailures/6positivepasses13tests5.334s,cleanup0—notcompile/moduleload. MinimalAccessGuardimplementationnowreadsverifiedsubject/servermapandhandlerquery/write, deniesunknownpolicy, sanitizes401403withoutupstreamcause; health exemptionchecksmarkedhandlerANDexactGET /health. Neverusesclientrole/bodyorHTTPverbforpolicy. Job92RUNNINGfocus33(auth13+config15+SDK5), lint/types/fullJest/build+10contracts+ownedcleanup. NoGlobalAppModuleregistration/actualbusinesspolicywiringuntilT3; T2coreonly/noingressdeploymentclaim.

L24. T2firstGreen92EXIT1/22s: focus33PASS(allHTTP13/config15/SDK5),10contractsPASS/cleanup0; lintfailedtwoUNNECESSARYtesttablecasts(auth.e2e:90-91), so types/full/buildNOTRUN. RemovedONLYthosemanualcasts(noauto-fix/no suppression/no sourcebehaviorchange). Job93RUNNINGsamefocused/full/lint/types/build/contracts+owncleanup. T2stillinprogress/notcommitted; NodeSDKgraphunchangedc18/audit89 remainsdependencyproofnotGooglelogin. ActualguardHTTPsemanticoutcomesPASSbutcannotclaimfullunitGREENbefore93.

L25. T2currentself93EXIT0/42s: focus33PASS/full138PASS16suites12.697s/lint/types/Nestbuild/10contracts/cleanup0. HTTP13assertionscoverexactstatus/body/deniedwrite-zero/publicsnapshotcounter/semanticPOSTquery/health200503/unknownpolicy/falsepublicmarker. SourceAppModuleNOTactivatedyet, no productionprotectionorGoogleloginclaim. T2onecoherentcoreunitwithtests/docs, noNativeASSESSretry/builderstatecommits; applicable192independentfeatureendstillrequired.
