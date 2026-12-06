# Backend issue workflow skills
Create project-local skills for the requested issue-to-delivery workflow.
Branch: docs/backend-issue-workflow-skills. Publication is not part of this skills request.

## Specs
S1. User: "en base a los issue realizados, genera los skills necesrios del flujo que deberiamos tener"
S2. User: "analizar issue, entender y comprender la necesidad, desarrollar la solucion, correr las pruebas, analizar codigo estatico/dinamico con el entorno levantado, push/merge"

## Tasks
T1 | S1-S2 | worker (runtime context backstop): create three concise project-local skills, verification reference and README discovery link | done: worker structural/shell safety checks passed; no runtime edits | commit: be451e5.
T2 | S1-S2 | inline structural checks plus scoped read-only agent application: validate discovery/frontmatter/local links, exercise workflow scenarios, refresh local skill registry | done: three skills structurally valid, shell syntax/safety checks passed, eight agent scenarios applied and ambiguities corrected; project registry regenerated | commit: be451e5.
T3 | S1-S2 | inline: review final diff, commit the verified skills unit and report usage and delivery boundaries | done: verified local work unit committed; usage documented in README; publication not performed | commit: be451e5.

## Log
L1. User: "en base a los issue realizados, genera los skills necesrios del flujo que deberiamos tener"
L2. User: "analizar issue, entender y comprender la necesidad, desarrollar la solucion, correr las pruebas, analizar codigo estatico/dinamico con el entorno levantado, push/merge"
L3. Evidence: issues 89/90/91/94 established real dependency checks, coverage-only GREEN when behavior exists, HTTP snapshots proving no mutation, synthetic configuration, mocked versus real PostgreSQL checks, isolated outage/recovery, and exact-head delivery after required verify. PR126 merged c9c6542; PR127 merged b95c97b with required verify PASS. Preserve pre-existing tests/__pycache__/ and running backend-issue90-smoke at http://127.0.0.1:32768/health.
L4. Design: use .pi/skills/backend-issue-flow, backend-verification, backend-delivery-guardrails. Keep long commands in backend-verification/references; skills add no authority, do not modify runtime/policies/credentials, and defer to current project instructions and native review. Static analysis means actual lint/types; dynamic analysis means public HTTP verification against running isolated services, not a claim of exhaustive audit. Avoid global skills duplication, fixed future ports/issue IDs, and inferred academic/product approval.
L5. Validation: three skill frontmatters, required section order, discovery paths, local links, shell syntax, bounded HTTP requests, ownership/recovery gates and git whitespace checks passed. Read-only agent applied eight decision scenarios; merge scope, private onboarding links and host Python prerequisites were corrected. No meaningful RED or application suite rerun for passive instructions. No live Pi reload performed; README documents /reload. Local registry includes only these three project skills; global discovery remains runtime-owned. Native ASSESS unavailable due untracked declaration; self-verification plan, no independent verifier or review start. Risk: none (new instructions/docs only, no existing runtime/API changed).
