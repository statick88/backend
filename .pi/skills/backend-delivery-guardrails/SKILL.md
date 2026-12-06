---
name: backend-delivery-guardrails
description: "Trigger: deliver backend issue, push backend branch, open backend PR, merge backend PR. Guard authorized delivery after verified backend work."
license: Apache-2.0
metadata:
  author: gentleman-programming
  version: "1.0"
---

## Activation Contract
Use only after implementation and local verification evidence exist and either a user explicitly authorizes the remote action or project policy provides host-provided standing authorization. This skill never creates consent; do not use it to grant approval or close tracking work.

## Hard Rules
- Discover the repository's current default branch, branch protection, and required checks at delivery time; honor active AGENTS instructions when provided. If instructions conflict with checked artifacts, report the exact conflict and evidence; seek clarification when it blocks a decision. Never invent a missing baseline or override guards; do not assume `main`, labels, approval policy, status, or merge rules.
- Treat native review, user-owned RDD, and the current authority as controlling. Report unavailable assessment honestly; it is neither an automatic delivery ban nor permission.
- Never push, open or merge a PR, close issues, or alter Projects without explicit authorization or host-provided standing authorization allowed by project policy. Never inspect credentials or change Docker registry authentication after failure.

## Decision Gates
| Situation | Action |
| --- | --- |
| Local evidence incomplete | Return to [verification](../backend-verification/SKILL.md). |
| Required check or policy cannot be discovered | Report the limitation and request an authorized next step. |
| Registry or remote authentication fails | Record exact failure; require an authorized safe remedy. |
| Explicit or policy-valid standing authority exists | Push the verified head, create/update the PR, and wait for discovered required checks. |

## Execution Steps
1. Confirm the intended issue, verified commit/head, target default branch, authorized scope, and authorization provenance.
2. Discover live required checks and merge conditions. Present evidence and unresolved authority limits.
3. Perform only authorized remote actions. Verify required CI applies to the exact head SHA before merge.
4. Merge only when valid current authority explicitly covers merge (a direct user grant or an eligible host standing grant that includes merge) and all requirements pass; never infer merge from a push or PR grant. Do not silently close issues or update Projects.

## Output Contract
Return authorized actions performed, target branch, exact head SHA, discovered required-check results, review/RDD status as observed, and any unchanged tracking or publication action.

## References
- [Public project rules](../../../README.md)
- [Verification skill](../backend-verification/SKILL.md)
- [CI workflow](../../../.github/workflows/ci.yml)
