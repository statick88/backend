---
name: backend-issue-flow
description: "Trigger: analyze backend issue, understand acceptance criteria, implement backend issue. Turn a scoped backend issue into bounded, test-first work."
license: Apache-2.0
metadata:
  author: gentleman-programming
  version: "1.0"
---

## Activation Contract
Use for one backend issue from readiness through its authorized delivery and retirement. Do not invent product contracts, approve work, publish without authority, or infer tracking closure.

## Hard Rules
- Read the exact issue, acceptance criteria, dependencies, and [public project rules](../../../README.md); honor active AGENTS instructions. Report a conflict with checked evidence; verify prerequisite artifacts, not labels or claims.
- State need, constraints, observable acceptance, out-of-scope work, and unknowns. Do not infer approvals, schemas, APIs, metrics, or academic decisions.
- Preserve unrelated changes. Never read `.env` or credentials. Every Compose command needs `COMPOSE_DISABLE_ENV_FILE=1`; do not add `env_file` or credential mounts.
- For each candidate, independently confirm its issue, prerequisites, scope, owner, fresh default-branch base, allowed surface, and authority for commit and later operations. A previously delivered issue is not a new candidate; do not invent enough candidates to satisfy a count.

## Decision Gates
| Situation | Action |
| --- | --- |
| Behavior changes with deterministic public test | Add the failing behavior test, observe RED, then minimally implement. |
| Docs, coverage-only, or no meaningful executable behavior | Do not fabricate RED; record the exception and use proportionate checks. |
| Prerequisite, acceptance, scope, or owner is missing | Retain the work and report the concrete gap. |
| Database claim is needed | Use real-PostgreSQL smoke guidance, not mocked-pool proof alone. |
| Local implementation is authorized and evidence passes | Continue to [verification](../backend-verification/SKILL.md), then delivery; do not stop merely because changes are local. |
| Authorized own changes are uncommitted | Inspect them, verify them, stage only exact allowed paths, and create a Conventional Commit only when commit authority covers it; continue to delivery. |
| Unrelated dirty state, ownership ambiguity, or incomplete operation grant | Preserve it; do not commit, publish, merge, or retire it. |

## Execution Steps
1. Map each acceptance rule to public HTTP behavior, including rejected-input snapshots and observable unchanged collections or counters where applicable.
2. When behavior coverage is meaningful, run focused RED, implement only the issue, then focused GREEN and one preservation case for shared paths; otherwise record the exception.
3. Follow [verification](../backend-verification/SKILL.md) for static, runtime, and recovery evidence. Record exact commands, exits, URL, and limits.
4. After passing evidence, hand off to [delivery guardrails](../backend-delivery-guardrails/SKILL.md) with issue, change evidence, intended target, authority provenance, and unfulfilled operations. Continue only as each operation is authorized.

## Output Contract
Return issue/acceptance mapping, candidate-readiness evidence, files changed, RED/GREEN or exception, commands/results, actual runtime URL, commit state, delivery state, unresolved prerequisites, and risks. State the precise condition if work remains local; otherwise report the observed commit, publication, merge, receipt, and owned-worktree disposition.

## References
- [Public project rules](../../../README.md)
- [Verification skill](../backend-verification/SKILL.md)
- [Delivery guardrails](../backend-delivery-guardrails/SKILL.md)
