# Proposed future integration gate policy

> **Status: PROPOSED FUTURE POLICY — not active configuration or enforcement.**
>
> This document describes a future decision rule for pull requests targeting `main`.
> It does not configure branch protection, rulesets, workflow permissions, required
> checks, auto-merge, or any security control. Future adoption requires separately
> authorized owner decisions and implementation evidence.

## Purpose and boundary

The future policy makes a pull request **eligible for separate authorized review
and merge** only after every required check has actually executed successfully
for the current pull-request head and base. Eligibility never authorizes or
performs an automatic merge. A human authorization and the normal delivery
controls remain separate prerequisites.

A **required check/job** is a named future-required result selected by the owner
for the applicable target base and event. Logs, uploaded artifacts, cleanup, and
failure diagnostics are optional supporting steps unless the owner explicitly
records them as required. An optional diagnostic or artifact step skipped because
its success condition did not apply is neither a failed required check nor a
fabricated `PASS`.

The current [CI workflow](../../.github/workflows/ci.yml) is context only. Its
existence, events, jobs, permissions, or artifacts do not implement this proposal
or prove that any check is currently required.

## Proposed eligibility invariant

Before evaluating results, the owner MUST establish the applicable required-check
set for the current base and event. An unknown, unverified, or empty required set
is **BLOCK — proof missing**, never vacuous success.

For each required check/job, the future evaluator MUST match one actual execution
record to the current pull-request head SHA and current target-base SHA. It is
successful only when its execution completed with `success`. Every required
record must meet that rule before the pull request is eligible for separate,
authorized review and merge.

The evaluator MUST use fail-closed handling. It MUST NOT infer success from a
name, an earlier run, a green optional step, a log, an artifact, an absent record,
or a status it does not understand.

| Required-check observation for current head/base | Proposed result | Required handling |
| --- | --- | --- |
| Actually executed and `success` | Satisfied | Retain the execution record as eligibility evidence. |
| Failure | **BLOCK** | Report the actual diagnostic; do not treat another result as a substitute. |
| Unknown, unavailable, or missing record | **BLOCK** | Mark proof missing; do not infer pass or protection state. |
| Required check skipped | **BLOCK** | Record it as skipped required work, not a pass. |
| Required check not executed | **BLOCK** | Record missing execution; do not manufacture a run. |
| Pending, queued, or in progress | **BLOCK** | Wait for a terminal, matched execution; do not merge. |
| Cancelled, timed out, neutral, action needed, or other unsupported terminal status | **BLOCK** | Preserve the observed status and request an authorized correction. |
| Record is for a stale head or stale base | **BLOCK** | Obtain an actual successful execution for the current head and base. |

A changed head SHA or target-base SHA invalidates prior eligibility evidence until
all required checks have actual successful executions for the new pair. The
future policy does not claim any particular platform status vocabulary beyond the
fail-closed categories above.

## Future coverage and ownership invariants (AC3)

Before any future adoption, the repository owner MUST verify and retain evidence
for all of the following:

1. Repository visibility, availability of any private-repository rule capability,
   applicable entitlements, the owner's read permissions, and the applicable
   branch/ruleset rules. If any item is unavailable, the outcome is **BLOCK —
   proof missing**. Do not infer that the repository is protected or unprotected.
2. Event, target-base, and path-filter coverage such that every pull request that
   needs a required result can receive it. The future design must avoid routing in
   which a required check remains permanently pending because an event, base, or
   path filter prevented it from running.
3. The trust boundary for untrusted pull requests: no secrets and no write tokens
   in their execution. The owner must review event trust boundaries, checkout
   credential persistence, privilege elevation, reusable-workflow inheritance,
   and implicit platform tokens where relevant.
4. A public, names-only inventory of secret references relevant to the future
   design. It may list reference names only; it must never include values, private
   paths, or event payloads.

These are future requirements, not evidence that a private protection capability
exists, that a rule is applied, that a fork execution occurred, or that secrets
were withheld. They also do not transfer a narrower invariant from another issue.
Execution proof remains pending until a separately authorized future adoption.

## Proposed PR feedback record

When eligibility is blocked, feedback MUST be based on the actual record and use
this template. It must not invent a cause, URL, execution, or passing result.

```text
PROPOSED POLICY EXAMPLE — not an observed test or result

Required check/job: <required identifier>
Expected head SHA / base: <current head SHA> / <current base SHA>
Observed head SHA / base: <observed values, or unavailable>
Status / execution: <actual status and whether an execution occurred>
Run/log URL: <actual URL, or honestly “unavailable”>
Exact diagnostic: <verbatim available diagnostic, or “unavailable”>
Suggested correction: <next action supported by the actual record; no invented cause>
Unmet owner evidence: <missing coverage, visibility, entitlement, rule, or permission proof>
Next authorized step: <separate authorized review, correction, or evidence collection>
```

For a required check that was skipped, the record says `skipped` and identifies
that it is required; it does not convert a successful optional diagnostic into a
pass. For a missing or unknown record, the diagnostic and URL may honestly be
`unavailable`; the correct result remains **BLOCK**.

## Future adoption checklist

A future owner may consider implementation only after separately authorizing the
change and collecting evidence that:

- the complete fail-closed matrix is represented by the chosen platform and
  process;
- required checks have event/base/path coverage without permanent pending states;
- current-head/current-base matching is available for every required result;
- visibility, capability, entitlements, read permissions, and applicable rules
  are verified rather than assumed; and
- untrusted-PR token, secret, checkout, elevation, reusable-inheritance, and
  implicit-token boundaries have been reviewed where applicable.

Until then, this policy is documentation only. It creates no guard, permission,
security implementation, command, workflow job, or merge behavior.

## Evidence limits

Examples in this document are policy examples, not observed tests. Passive
documentation has no meaningful RED test: no runtime behavior, guard, or target
execution changed. Structural documentation checks may confirm that the matrix,
feedback fields, and links are present, but native CI and any future exact-head
execution evidence remain separate from this proposal.
