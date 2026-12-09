---
name: backend-verification
description: "Trigger: verify backend, run backend tests, static analysis, dynamic analysis, PostgreSQL smoke. Collect bounded static and live HTTP evidence for this backend."
license: Apache-2.0
metadata:
  author: gentleman-programming
  version: "1.0"
---

## Activation Contract
Use after a scoped backend change or to plan its evidence. Do not call static or dynamic checks an exhaustive security audit, and do not treat local success as delivery completion.

## Hard Rules
- Use [public project rules](../../../README.md) and [checks](references/checks.md) as command sources; honor active AGENTS instructions. Report instruction/artifact conflicts with evidence. Never invent a baseline or override guards. Set `COMPOSE_DISABLE_ENV_FILE=1` on every Compose command; never inspect `.env` or credentials.
- Run configured lint, types, tests, and build; report exactly what ran. Keep local evidence tied to the commit/head that delivery will publish.
- Use a unique Compose project, loopback ephemeral port, `up --wait --wait-timeout`, and the URL returned by `docker compose port`. Preserve existing services and volumes.
- Distinguish mocked `Pool` proof, real-PostgreSQL smoke, and full persistence coverage. Do not remove task resources or a worktree merely because checks pass.

## Decision Gates
| Situation | Action |
| --- | --- |
| No behavior change or passive documentation | Run structural or relevant configured checks; do not claim RED or start a runtime unless it is pertinent or configured required PR CI. |
| Live behavior is affected | Probe public HTTP status and exact JSON. |
| Outage/recovery is required | Stop only PostgreSQL proven owned by this task; install recovery first. |
| Runtime or registry failure | Capture it; do not edit Docker auth or inspect credentials. |
| Verified head, configured checks, and delivery authority exist | Hand the exact head and evidence to [delivery guardrails](../backend-delivery-guardrails/SKILL.md). |
| Head or target default branch changes before merge | Reconcile onto the current required base and obtain fresh required CI for the resulting exact head. |
| Required CI is unavailable or failing | Preserve work and report it; do not claim publication, merge, receipt, or cleanup success. |

## Execution Steps
1. Run focused tests first when applicable, then the CI-aligned static sequence in the reference.
2. When public runtime behavior is pertinent, start an isolated runtime and record its actual URL. Verify `200` and exact `{"status":"ok"}`; otherwise record why it was not pertinent. Configured required PR CI still runs.
3. For readiness changes, run bounded outage/recovery: exact `503` JSON without internal details, then restored exact `200` JSON.
4. Record the tested commit/head and cleanup state. Supply this evidence to delivery rather than making a local-only completion claim.

## Output Contract
Return commands, exits, test totals when available, actual URL/port, tested head, static versus dynamic evidence, mocked versus real database scope, cleanup state, skipped checks, and whether fresh CI is needed due to a changed head/base.

## References
- [Checks and runtime evidence](references/checks.md)
- [Public project rules](../../../README.md)
- [Issue flow](../backend-issue-flow/SKILL.md)
