# Backend 197: capability context and browser transport
Branch: `feat/auth-context-browser-transport`; base: `5ccb4f06ba64a49f60e144b0f9a9a7ab10924d9c`.
Scope: LOCAL additive ingress integration; #192 remains Done, #187/#8 S9 terminal. Remote code publication is not authorized.

## Specs
S1. Human direction preserved verbatim (not newly inferred): “Proteger las APIs antes de publicarlas”; “Google, solo cuentas autorizadas”; “Admins modifican; colaboradores consultan”; “Solo /health público, sin datos sensibles”.
S2. ROOT technical decision, verbatim: “GET /api/auth/context, existing real SDK/global guard/server allowlist/@RequiresAccess('query'). 200 admin EXACT {"capabilities":["query","write"]}; collaborator EXACT {"capabilities":["query"]}, deterministic order, Cache-Control:no-store on success. Preserve exact existing401/403 envelopes.”
S3. ROOT technical decision, verbatim: “No subject/email/role/rawclaims/token/allowlist, no business/DB calls per context request. Existing DB provider startup still exists—do not claim DB-independent app startup. After normal guard success attach immutable request-local SERVER projection; no client-derived fields, second verification, shared last-principal/singleton cache.”
S4. ROOT technical decision, verbatim: “NO expiry field/evolution now: preserve GoogleTokenVerifier.verify():Promise<string>, existing verifier-only fixtures/bootstrap and AuthConfig shape. No token exchange, sessions, persistence, refresh or cookies.”
S5. ROOT technical decision, verbatim: “Browser config: optional BROWSER_ALLOWED_ORIGINS as explicit JSON array of exact scheme/host/port origins; absent/empty list disables CORS, invalid supplied config sanitized startup failure. No wildcard/null/userinfo/path/query/fragment/implicitpreview domains. No real production origin invented or private env read. Frontend API base and actual origin/client-ID are later PUBLIC human deployment config, not source blockers.”
S6. ROOT technical decision, verbatim: “Use one shared HTTP transport setup imported by main AND CORS tests. Exact allowlisted origin/Vary:Origin, only GET/POST/PATCH + Authorization/Content-Type, credentials=false/no cookie grant. Middleware handles configured preflight before guards with empty transport response and zero verifier/DB/business calls. Actual business/context requests retain Bearer+policy. NO universal OPTIONS exemption in AccessGuard. Disallowed/unsupported origin/method/header gets no usable grant; don't invent universal HTTP403 for standard CORS behavior. Allowed-origin401/403 must remain readable. Document public-health as the application-data exception; preflight metadata is not authentication/admission.”
S7. ROOT allowed edits only:
- src/auth/auth-context.controller.ts
- src/auth/auth-context.ts
- src/auth/access.guard.ts
- src/app.module.ts
- src/config/browser-origins.ts
- src/http/browser-transport.ts
- src/main.ts
- test/auth-context.e2e-spec.ts
- test/browser-transport.e2e-spec.ts
- test/browser-origins.spec.ts
- README.md
- docs/authentication-strategy.md
- docs/auth-context.md
- compose.yaml
- tests/test_compose_contract.py
- odd/tasks/auth-context-browser-transport.md
ROOT restriction, verbatim: “Compose/test-contract changes ONLY if needed for OPTIONAL browser-origin name passthrough, no defaults/values/env_file/mandatoryCIsecret. No packages/lock/Dockerfile/CI/verifier/helper-bootstrap/database/schema/187/AI/frontend changes. Report a concrete additional-surface need before writing outside this list.”
S8. ROOT verification and authority, verbatim: “Test-first through public HTTP: role-specific exact context/no-store/errors/forgedcap ignored, one-verifier/noDB after init, no mutable cross-request state; actual shared bootstrap CORS allowlisted preflight/no-cookie/zero effects; scheme/port/lookalike/null and unsupported method/header grant rejection; originless auth unchanged; allowed-origin401403 readable; preserve health200503/all existing authorized positives400404/collab403/PGthreecollectionimmutability. No live Google/network probes/credentials. Self focused/full/contracts/runtime/realPG as applicable, own Risk2 (and concurrency/shared-state risks if actually changed) read-only assessment + applicable independent verification, RDDoff/no lifecycle/unavailable retry. Standard actual budgets, NO187S9 substitute or artificial one-attempt restriction.”
“Local implementation is approved; remote code publication/protected labels/merge still require the applicable exact/native authority and verified guards—do not import192's closed outcome as this unit's proof.”

## Tasks
T1 | S1,S7-S8 | parent: one issue/Project membership, clean registered worktree and explicit backend tracking | done | d4942838af715c224d0729a1231458c6682e9fbc; issue197OPENlabels[]/Projectmembership/cleanregisteredWT observed
T2 | S1-S4,S7-S8 | parent inline capability context + HTTP tests/docs; Risk:item2(authentication/authorization) | done | 112RED8failed;e929c4355f0eec6b0b1dbc43116ab7421c620357;112RED8/113GREENfocus8/full17017suites+13contracts/cleanup0
T3 | S5-S8 | parent inline browser config/shared transport + HTTP tests/docs/optional Compose contract; Risk:item2(CORS security policy) | done | 114RED31failed4pass35/Compose1error;115GREENfocus43/full20519suites/14contracts/cleanup0; commit pending
T4 | S1-S8 | parent focused/full/contracts/runtime/realPG + assess(item2) and own independent verifier, then parent reported-command spotcheck | in_progress | self115GREEN205/14; runtime/PG/assessment/ownindependent/parentspot pending
T5 | S7-S8 | parent local work-unit freeze and Root evidence handoff; remote code/labels/PR/merge NOT part of authority | pending | source remains local

## Log
L1. Delegated ROOT authorization verbatim, technical decisions are NOT literal human statements:
NEW ADDITIVE SCOPE APPROVED: capability-context v1 + optional exact-origin browser transport. #192 stays Closed/Done; this is not its repair or amendment.
First create ONE concrete new backend issue, linked to the frontend3/11/23 login gap, under the human's existing authorization for necessary Project9 issues. Follow the issue-creation skill/form/policy and current target/actor checks; initial issue WITHOUT protected labels or inferred approval. Add it to Project9 only through the established authorized path/readback. No duplicate existing-card sweep; your bounded result already established the gap. Uncertain publication/denial stops remote mutations—no retries or capability probing. Return actual number/URL. The explicit LOCAL source grant below is not permission to infer protected-label authority from memory; ROOT handles exact metadata consent later if needed.
Before source: clean registered feature worktree/branch from current main; create odd/tasks/auth-context-browser-transport.md + explicit backend mirror + todo. Preserve human Google/allowlist/admin-query+write/colab-query/health strings and attribute the technical contract as ROOT decisions, not human quotes.
Approved v1:
GET /api/auth/context, existing real SDK/global guard/server allowlist/@RequiresAccess('query'). 200 admin EXACT {"capabilities":["query","write"]}; collaborator EXACT {"capabilities":["query"]}, deterministic order, Cache-Control:no-store on success. Preserve exact existing401/403 envelopes. No subject/email/role/rawclaims/token/allowlist, no business/DB calls per context request. Existing DB provider startup still exists—do not claim DB-independent app startup. After normal guard success attach immutable request-local SERVER projection; no client-derived fields, second verification, shared last-principal/singleton cache.
NO expiry field/evolution now: preserve GoogleTokenVerifier.verify():Promise<string>, existing verifier-only fixtures/bootstrap and AuthConfig shape. No token exchange, sessions, persistence, refresh or cookies.
Browser config: optional BROWSER_ALLOWED_ORIGINS as explicit JSON array of exact scheme/host/port origins; absent/empty list disables CORS, invalid supplied config sanitized startup failure. No wildcard/null/userinfo/path/query/fragment/implicitpreview domains. No real production origin invented or private env read. Frontend API base and actual origin/client-ID are later PUBLIC human deployment config, not source blockers.
Use one shared HTTP transport setup imported by main AND CORS tests. Exact allowlisted origin/Vary:Origin, only GET/POST/PATCH + Authorization/Content-Type, credentials=false/no cookie grant. Middleware handles configured preflight before guards with empty transport response and zero verifier/DB/business calls. Actual business/context requests retain Bearer+policy. NO universal OPTIONS exemption in AccessGuard. Disallowed/unsupported origin/method/header gets no usable grant; don't invent universal HTTP403 for standard CORS behavior. Allowed-origin401/403 must remain readable. Document public-health as the application-data exception; preflight metadata is not authentication/admission.
## Allowed edit surfaces
src/auth/auth-context.controller.ts
src/auth/auth-context.ts
src/auth/access.guard.ts
src/app.module.ts
src/config/browser-origins.ts
src/http/browser-transport.ts
src/main.ts
test/auth-context.e2e-spec.ts
test/browser-transport.e2e-spec.ts
test/browser-origins.spec.ts
README.md
docs/authentication-strategy.md
docs/auth-context.md
compose.yaml
tests/test_compose_contract.py
odd/tasks/auth-context-browser-transport.md
Compose/test-contract changes ONLY if needed for OPTIONAL browser-origin name passthrough, no defaults/values/env_file/mandatoryCIsecret. No packages/lock/Dockerfile/CI/verifier/helper-bootstrap/database/schema/187/AI/frontend changes. Report a concrete additional-surface need before writing outside this list.
Test-first through public HTTP: role-specific exact context/no-store/errors/forgedcap ignored, one-verifier/noDB after init, no mutable cross-request state; actual shared bootstrap CORS allowlisted preflight/no-cookie/zero effects; scheme/port/lookalike/null and unsupported method/header grant rejection; originless auth unchanged; allowed-origin401403 readable; preserve health200503/all existing authorized positives400404/collab403/PGthreecollectionimmutability. No live Google/network probes/credentials. Self focused/full/contracts/runtime/realPG as applicable, own Risk2 (and concurrency/shared-state risks if actually changed) read-only assessment + applicable independent verification, RDDoff/no lifecycle/unavailable retry. Standard actual budgets, NO187S9 substitute or artificial one-attempt restriction.
Disclose authored estimate before expanding a review unit, keep tests/docs with behavior/~400 advisory/no golf. Route writer by actual independence/size triggers and current policy, not file count. Local implementation is approved; remote code publication/protected labels/merge still require the applicable exact/native authority and verified guards—do not import192's closed outcome as this unit's proof.
L2. Root reviewed COMPLETE proposal2654, one captured source batch f29 integrated into currentmain5ccb; no additional discovery needed. No duplicate sweep per explicit ROOT instruction. Fresh statick88ADMIN/backend target/issues+blank-enabled/no matching forms or CONTRIBUTING; blank structured issue197 created ONCE/110EXIT0, exact body/title/readback OPEN labelsEMPTY. One Project9membership add/readback itemPVTI_lAHOAEMR8s4BrZ68zhR7PIY; Status absent, not inferred approved/Todo. Native/uncertain remote failures stop mutation, no permission probing.
L3. Worktree111EXIT0 exact fetched currentmain5ccb, clean new feature branch registered .worktrees/auth-context-browser-transport. Root estimate disclosed before source: capabilities300–400 authored; transport350–500 cohesive authored, tests/docs together, advisory400/no golf. No generated changes planned. Background subagent policy OFF: independent parallel-background writer reason cannot be delivered, so default dependent execution is sequential inline; no writer by file count. A future actual context-backstop routing signal will be honored, not invented.
L4. This document + explicit backend Engram mirror + visible Todo created BEFORE first implementation/test source write. No source/private env/credentials/system installations/Render/outbound AI auth/192amendment/187S9 repair. Scope is local validated work units; no remote-code delivery or protected metadata inferred from issue creation.

L5. Tracking plancommitd4942838af715c224d0729a1231458c6682e9fbc73? actual72addedlines observed. T1DONE; T2starts8-rule publicHTTPcontextRED, existing SDK/fixtures/bootstrap/AuthConfig untouched. Parent work sequential inline because background writer policyOFF; full/independentverification follows ownRisk2 plan, no192proofinheritance.

L6. Context112ACTUALHTTPRED8failed/8/6.722sEXIT1/cleanup0, no moduleload/setupfailure. Implementedminimumnewquerycontroller+guardPOST-admissionfreshfrozenprojection+docs; currentSDK/AuthConfig/helper/bootstrap untouched. Sourcechangesonlyallowedpaths. GREENfocused/full/contractsnext; no claimbeforeobserved.

L7. Context113GREENEXIT0/50s: focus8PASS, full170/17suites16.753s, lint/types/Nestbuild and13PythoncontractsPASS; cleanup0/networkremoved/scratchremoved/no-v. SourcebehaviorexactS2/S3, existingS4verifier/AuthConfig/fixture/bootstrap untouched; docs/readme updatedwithinallowlist. T2DONEoutcomeandchecksobserved; T3startsnext, no independent/nativeapproval/runtimeGoogle/Renderclaims. Todo planreviewedmatchesactualwork, no source/codepublication.

L8. ContextcohesiveLOCALcommit e929c4355f0eec6b0b1dbc43116ab7421c620357 actual208authored/9files belowforecastwithoutgolf. T3publicparser/sharedactualHTTPtests written, newmoduleBOUNDARYSTUBS(noCORS/configbehavior) allowmeaningfulREDnotmoduleloaderrors. OptionalComposecontractaddedtestfirst; existinghelpersunchangedexceptallowedcontractparameter. NoComposeforwardbeforeRED. Attemptedunnecessaryexacteditreturnedno-match/nochange; inspectedexistinglinealreadyvalidescapednewline, no syntaxfailure/testevidenceinvented. Todo reviewedT3inprogress/T4T5pending.

L9. Browser114actualRED31failed4passed/35Jest2suites4.233s, functionalpreflight/header/body/configerrors(no modulefailure); separateCompose7tests1missingoptionalpassERROR/6PASS; cleanup0. ImplementedvalidatedcanonicalexactJSONorigins/sanitizederror, sharedstandardNestCORSsetupbeforeguards(no guardOPTIONSexemption), mainvalidatesBEFORENestcreation/listen, ComposeBAREnameonlypassthrough(no defaults/values/env_file/CIsecret). CurrentSDK/bootstrap/package/database untouched. GREENnext; no claimbeforeobserved.

L10. Browser115GREENEXIT0/32s: focused43/3suitesPASS, full205/19suites9.587s, lint/types/Nestbuild14PythoncontractsPASS/cleanup0. StandardCORSallnamedpublicHTTPcasespassed, canonicalJSONvalidationandoptionalComposebare-nameforwardverified. Sharedsetupimportedbyactualmain/tests, no guardOPTIONSbypass. Docs/readmeupdatedinsideallowlistafterfunctionalcode(no executablechangeswhilecheckran). T3DONEchecksobserved, T4startsownruntime/realPG/read-onlyASSESSRisk2/independent—notnativeapprovalor192proof. No cookies/expiry/sdk/helper/CI/package/DBchanges.
