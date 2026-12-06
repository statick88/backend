---
name: backend-issue-flow
description: "Trigger: analyze backend issue, understand acceptance criteria, implement backend issue. Turn a scoped backend issue into bounded, test-first work."
license: Apache-2.0
metadata:
  author: gentleman-programming
  version: "1.0"
---

## Activation Contract
Use for a backend issue from analysis through local implementation. Do not use it to invent product contracts, approve work, or publish it.

## Hard Rules
- Read the exact issue, acceptance criteria, linked dependencies, and [public project rules](../../../README.md); honor active AGENTS instructions when provided. If instructions conflict with checked artifacts, report the exact conflict and evidence; seek clarification when it blocks a decision. Never invent a missing baseline or override guards. Verify prerequisite artifacts, not labels or claims.
- State the need, constraints, observable acceptance, out-of-scope work, and unknowns. Escalate ambiguity; never infer approvals, schemas, APIs, metrics, or academic decisions.
- Preserve unrelated changes. Never read `.env` or credentials. Every Compose command must set `COMPOSE_DISABLE_ENV_FILE=1`; do not add `env_file` or credential mounts.

## Decision Gates
| Situation | Action |
| --- | --- |
| Behavior changes with deterministic public test | Add the failing behavior test, observe RED, then minimally implement. |
| Docs, coverage-only, or no meaningful executable behavior | Do not fabricate RED; record the exception and use proportionate checks. |
| Prerequisite or acceptance is missing | Stop and report the concrete gap. |
| Database claim is needed | Use the real-PostgreSQL smoke guidance, not a mocked-pool test alone. |

## Execution Steps
1. Map each acceptance rule to public HTTP behavior, including rejected-input snapshots and observable unchanged collections or counters where applicable.
2. When the decision gate finds meaningful behavior coverage, run focused RED, implement only the issue, then run focused GREEN and one preservation case for shared paths; otherwise record the applicable exception.
3. Follow [verification](../backend-verification/SKILL.md) for static, runtime, and recovery evidence. Record exact commands, exit results, URL, and limits.
4. Follow [delivery guardrails](../backend-delivery-guardrails/SKILL.md) only after local evidence exists.

## Output Contract
Return issue/acceptance mapping, files changed, RED/GREEN or exception, commands and results, actual runtime URL, unresolved prerequisites, and remaining risks. State that work remains local unless explicitly authorized otherwise.

## References
- [Public project rules](../../../README.md)
- [Verification skill](../backend-verification/SKILL.md)
- [Delivery guardrails](../backend-delivery-guardrails/SKILL.md)
