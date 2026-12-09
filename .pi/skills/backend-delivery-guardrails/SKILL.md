---
name: backend-delivery-guardrails
description: "Trigger: deliver backend issue, push backend branch, open backend PR, merge backend PR. Guard authorized delivery after verified backend work."
license: Apache-2.0
metadata:
  author: gentleman-programming
  version: "1.0"
---

## Activation Contract
Use after implementation and local evidence exist to complete each authorized delivery operation: commit, publish, PR, exact-head CI, merge, receipt, and owned-worktree retirement. It never creates consent, grants approval, closes tracking work, or bypasses native controls.

## Hard Rules
- Discover the current default branch, protection, required checks, merge method, and PR state at delivery time. Do not assume `main`, labels, approval policy, status, or merge rules. Report instruction/artifact conflicts with evidence.
- Resolve direct user authority or an eligible host standing grant separately for each operation, including commit. Carry valid authority through the sequence, but local-edit, push, or PR-only authority never escalates to commit or merge. Do not ask again for generic confirmation when a valid grant covers that operation.
- Native review, user-owned RDD, and native consent/maintenance requirements remain controlling. A required exact token must still be obtained; repository guidance cannot manufacture it. Unavailable review is neither permission nor an automatic ban.
- Never commit, push, open/merge a PR, remove a worktree, close issues, or alter Projects without applicable authority. For an authorized commit, inspect changes, stage only exact allowed paths, and use a Conventional Commit; preserve unrelated dirt. Project actions need their own scope grant; approval, merge, and receipt never imply issue or Project closure. Never inspect credentials or alter registry authentication.
- Preserve the primary branch, volumes, branches, unrelated edits/worktrees, and failed evidence. Retire only a clean, owned, published, confirmed-merged worktree; never force removal or delete volumes.

## Decision Gates
| Situation | Action |
| --- | --- |
| Local evidence incomplete | Return to [verification](../backend-verification/SKILL.md). |
| Required check, policy, default branch, or merge condition cannot be discovered | Preserve work; report the limitation and authorized next step. |
| Registry or remote authentication fails | Record it; require an authorized safe remedy. |
| Authorized own changes are uncommitted | Inspect and verify them; stage only exact allowed paths and create a Conventional Commit when commit authority covers it. |
| Authority covers publish/PR but not merge | Perform only the covered operations and retain the worktree. |
| Required CI fails/unavailable, PR head changes, or target base advances | Do not merge; synchronize correctly when authorized and wait for fresh required CI on the new exact head. |
| Valid merge authority and required exact-head CI pass | Perform the discovered normal merge, then confirm it reached the target branch. |
| Merge confirmed and Engram full receipt receives ACK | Verify owned worktree clean/published/merged, including ignored/untracked state, then remove it without force if authorized. |
| Receipt/ACK missing or worktree is dirty/not owned/not merged | Retain it and report the unmet condition. |

## Execution Steps
1. Confirm the issue, current worktree ownership/state, target default branch, operation-by-operation authority provenance, and native-control status.
2. When commit authority covers verified own changes, inspect them, stage only exact allowed paths, and create a Conventional Commit. Do not commit unrelated dirt or proceed when ownership is ambiguous.
3. Discover live required checks and merge conditions. Push/create or update the PR only for covered operations; bind every CI result to the resulting current head SHA.
4. If head/base changes, reconcile from the discovered current default branch under authority, update the PR, and wait for fresh required CI. Never reuse stale CI.
5. Merge only with current authority explicitly covering merge and every discovered requirement passing. Confirm the merge on the target branch using the normal allowed method.
6. Save a full Engram receipt and confirm its ACK: issue, commit/head, PR, target, authority, checks, merge, tests, limits, next step, Git/worktree state, and cleanup decision.
7. Only after receipt ACK, inspect the owned worktree for tracked, untracked, and ignored state; remove it without force only when clean, published, merged, and authorized. Report retained branches, volumes, unrelated work, and untouched tracking actions.

## Output Contract
Return authority provenance and operations performed, including commit; target/default branch; exact head and CI results; merge confirmation; native review/RDD status observed; receipt/ACK; worktree ownership, cleanliness, and retirement result; and every unchanged publication or tracking action.

## References
- [Public project rules](../../../README.md)
- [Verification skill](../backend-verification/SKILL.md)
- [CI workflow](../../../.github/workflows/ci.yml)
