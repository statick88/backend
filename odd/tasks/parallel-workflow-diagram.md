# Explained parallel issue workflow diagram
Create a reproducible native Archify workflow diagram, editable source and step-by-step runbook in docs.
Delivery branch: docs/reference-and-workflow-repair; original docs/parallel-workflow-diagram retained as immutable archival worktree. Generator: Archify v3.3.2 at a0199aab7bc1e87821c286f9b297afb8f98894ec, cached only under ignored .atl/.

## Specs
S1. User: "genera al finalizar un diagrama con archify en docs del proyecto para que cualquiera pueda replicarlo"
S2. User: "explica cada paso en el diagrama"

S3. User: "corrijamos esta seccion Siguen declarados los dos enlaces rotos heredados del registro y el diagrama bloqueado"
S4. Selected: "Fuente + captura PNG (recomendado)"
S5. Selected preview: "Se versionan el JSON de Archify, una captura PNG comprobada y la guía con licencia. Los HTML/SVG originales se preservan sin modificar, pero no se incluyen en el commit. Hay que comprobar la captura antes de publicarla."

## Tasks
T1 | S1-S2 | worker (context backstop): read pinned Archify authoring contract; author JSON and an explanatory runbook using current project evidence | done: Workflow v2 candidate with 13 explained steps, runbook and pinned license authored; structural checks passed | commit: 17ac100b0a5c0d973442a4282959f6d6dea8f752.
T2 | S1-S5 | parent: preserve original verified exports; check selected PNG/source, adapted guide and fresh pinned reproduction in clean delivery worktree | done: PNG checked; current finalize all4gatesPASS/0diagnostics; HTML/SVGbyte-identical after owned short-TMPDIR correction; guide/13steps verified | commit: pending.
T3 | S1-S5 | parent: publish source/checked PNG/runbook/license with exact-head CI and receipt ACK; retire only clean delivery worktree, retain unchanged original export archive | in_progress | commit: pending.

## Log
L1. User: "genera al finalizar un diagrama con archify en docs del proyecto para que cualquiera pueda replicarlo"
L2. User: "explica cada paso en el diagrama"
L3. Parallel cycle65/100 completed: PR132 merged34496bc, PR133 merged6a3e475; both issue worktrees removed after Engram receipts. Main6a3e475 is the evidence base. Issues remain OPEN; diagram must not equate merge with full business acceptance.
L4. Archify is tt-a1i/archify (archify.si), an agent skill rather than an installed executable. Source-only pinned cache .atl/archify-v3.3.2 is ignored; Node and Chromium are already installed. No global tools, dependency manifests, shell configuration, network uploads, secrets, credentials or native review authority modifications.
L5. Model authorization, prerequisite validation, separate branches/worktrees/allowed surfaces, per-issue specs and Engram mirror, parallel implementation, static and dynamic checks, PR/exact-head CI, sequential merge with second-branch revalidation, confirmed Engram archive and guarded cleanup. Every numbered step needs action, retained evidence and exit condition; failure routes must preserve work. Failed Engram save or dirty/unpreserved worktree forbids cleanup. Do not make source/README claims unsupported by existing artifacts.
L6. Deliver under docs/workflow/ with editable Archify JSON, standalone HTML and SVG if supported by the pinned tool, plus README instructions to open, edit and regenerate against the pinned source. Keep machine-specific browser receipts/cache out of committed docs; retain license/attribution required for generated artifacts. Do not change unrelated project code or existing issue candidates. No meaningful RED for passive documentation; run applicable functional artifact checks.

L7. User: "corrijamos esta seccion Siguen declarados los dos enlaces rotos heredados del registro y el diagrama bloqueado". Selected "Fuente + captura PNG (recomendado)" with exact S5 preview. Format block resolved: clean current-main delivery does not version or reformat HTML/SVG. Original worktree/staging/cache/receipts remain unchanged as an archival copy; this published continuation supersedes its historical blocked task snapshot.
L8. Current correction plan: odd/tasks/reference-workflow-repair.md. Exact original source88ca0ba.../PNG4f6f8989.../Apache license copied; original PNG inspected directly and signature/dimensions1440x2400 checked. New local reproduction job96 under isolated owned .atl; no result claimed yet. Historical 2026-12-07 receipts remain historical, not reused as new provenance.

L9. Current job97 officialfinalize all4gatesPASS/0diagnostics plusSVGexportPASS; HTMLc016918... andSVG30d078b8...byte-identical, JSON88ca0ba.../PNG4f6f8989...unchanged. Firstattempt96failedonlyChromiumsocketpathlength; actualcallercontextfixedwithshort ownedprojectTMPDIR, new output/evidence, no sandbox/tool/generator change. Source/PNG/guide/license publication choice honored; HTML/SVG keptlocal, no whitespace-check suppression. Original archivedworktree/staging untouched. Main delivery/CI/receipts remain pending.

L10. Versioned source/PNG/runbook/license unit17ac100b0a5c0d973442a4282959f6d6dea8f752; functional/visual/reference/whitespace verification observed. Slice strategy single-pr (~464ownlines plus202third-partylicense), original archival staging unchanged. Native assessment currentlyMEDIUM/reviewDuefalse; normal CI/publication/EngramACK and correction-worktree retirement pending. Original archive is intentionally retained under human S5, not a still-blocked delivery.
