---
name: backend-verification
description: "Trigger: verify backend, run backend tests, static analysis, dynamic analysis, PostgreSQL smoke. Collect bounded static and live HTTP evidence for this backend."
license: Apache-2.0
metadata:
  author: gentleman-programming
  version: "1.0"
---

## Activation Contract
Use after a scoped backend change or to plan its evidence. Do not call static or dynamic checks an exhaustive security audit.

## Hard Rules
- Use [public project rules](../../../README.md) and [checks](references/checks.md) as command sources; honor active AGENTS instructions when provided. If instructions conflict with checked artifacts, report the exact conflict and evidence; seek clarification when it blocks a decision. Never invent a missing baseline or override guards. Set `COMPOSE_DISABLE_ENV_FILE=1` on every Compose command; never inspect `.env` or credentials.
- Run static lint, types, tests, and build as the actual configured checks; report exactly what ran.
- Use a unique Compose project, loopback ephemeral port, `up --wait --wait-timeout`, and the URL returned by `docker compose port`. Preserve existing services and volumes.
- Distinguish mocked `Pool` unit proof, real-PostgreSQL smoke, and full database persistence coverage.

## Decision Gates
| Situation | Action |
| --- | --- |
| No behavior change | Run structural or relevant configured checks; do not claim RED. |
| Live behavior is affected | Probe public HTTP response status and exact JSON. |
| Outage/recovery is required | Stop only PostgreSQL proven owned by this task; install recovery before stopping it. |
| Runtime or registry failure | Capture the exact failure; do not edit Docker auth or inspect stored credentials. |

## Execution Steps
1. Run the CI-aligned static sequence in the reference, focused tests first when applicable.
2. Start an isolated runtime and record its actual URL. Verify `200` and exact `{"status":"ok"}`.
3. For readiness changes, run the bounded outage/recovery sequence: exact `503` JSON without internal details, then restored exact `200` JSON.
4. Keep or clean up only task-owned resources according to user instruction; report either choice.

## Output Contract
Return commands, exit results, test totals when available, actual URL/port, static versus dynamic evidence, mocked versus real database scope, cleanup state, and skipped checks with reasons.

## References
- [Checks and runtime evidence](references/checks.md)
- [Public project rules](../../../README.md)
- [Issue flow](../backend-issue-flow/SKILL.md)
