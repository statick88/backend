# Academic consumer: feature tracker and review chain

This tracker is **DRAFT / NO-MERGE**. Its initial change is this plan only, not a
client implementation, integration receipt, or independent approval.
Refs: [backend #187](https://github.com/statick88/backend/issues/187) and
[AI #8](https://github.com/statick88/ai-service/issues/8).

## Decision and baseline

Human selection #2476: “Feature con PR tracker — recomendado”.
`chain_strategy=feature-branch-chain`; the previous owner single-PR plan is superseded.
Verified default: `main`, commit `5f22908598231b8cd89e687b50e074ae9436dd73`.
Tracker branch: `feat/ai-8-feature-tracker`, created directly from that commit.
The separate historical `feat/ai-8-academic-consumer` worktree and its uncommitted
corrections remain preserved; no reset, force push, amend, or history replacement.
No partial client is merged into the default branch.

## One coherent partition

| Unit | Planned branch | Deliverable and tests/docs | Estimate |
|---|---|---|---|
| Tracker | `feat/ai-8-feature-tracker` | This plan; later accumulates reviewed children | Count this plan separately |
| Child 1 | `feat/ai-8-client-core` | Complete isolated client; 15 fundamental/configuration-safety HTTP cases; fixtures/executor and short usage docs | Approximately 635 authored lines |
| Child 2 | `feat/ai-8-client-matrix` | Five remaining security cases, actual stdout/stderr privacy assertion, three explicit real-Python cases, full integration/harness docs | Approximately 195 authored lines |

These are forecasts, not measured PR diffs. One read-only partition pass retained
all cases and formatting. Child 1 exceeds the advisory 400-line budget because the
complete client, record validation, fixtures, shared HTTP executor, and fundamental
tests/docs form one coherent unit. Do not trim cases, comments, or formatting,
repeat slicing to force a number, or invent a destination size exception.
Record actual additions plus deletions for each authored commit and PR.
Child 1 is expected to retain the existing 105 tests plus 15 cases; child 2 restores
the complete 126-test default suite. Explicit C1 remains three separate cases.

## Chain Context

| Field | Value |
|---|---|
| Chain | Academic Nest consumer / backend #187 |
| Tracker | This draft PR; base `main` |
| Depends on | Verified default baseline above |
| Follow-up | Child 1, then Child 2; both accumulate into the feature |
| Starts at | Reviewed default, without academic client code |
| Ends with | Complete client, matrix, real C1/C2, CI, one final independent verdict |

```text
main
 └── 📍 feat/ai-8-feature-tracker       tracker: DRAFT / NO-MERGE
      └── feat/ai-8-client-core        child 1: base tracker
           └── feat/ai-8-client-matrix child 2: base immediate parent
```

Each child PR includes its own diagram with the current position marked, scope,
dependencies, follow-up, authored-line count, and truthful verification checklist.
While child 1 is pending, child 2 targets child 1. After child 1 is normally merged
into the feature, retarget child 2 normally to the feature. Do not force-push or
rewrite the parent's history to manufacture a clean diff.

## Current contract and evidence boundary

The current public AI agreement is pinned at
`f0ccf6103876929a3e72aad61750957a94892975` (consumer blob
`96ad7021bf914f5f8fa210b1596ebda440dccbd2`, exact CI49596452032 SUCCESS).
Its `status` facade matches backend providerf43. AI864d/Kind and d41 remain historical;
there is no pending discriminator, product/ML or review-strategy choice.
The corrected code/test candidate is `c8491bb26798d58893547e265a111d26c596bae2`.
[Current C1 evidence](../evidence/ai-8-c1-current/receipt.md) records actual3/3 calls,
serverPOST200/200/422, and original launcher failure plus successful owned cleanup
recovery; no historical receipt is renamed. Source/test blobs remain unchanged.

The corrected working validator checks representation/configuration/input/FKs,
method states/reasons/count types, abstention and a zero-count baseline; it does
not rebuild producer UUID ordering, counts, winners, rankings, or fallback records.
Historical backend `4935cd51880fa5c1b476cff646bbb54d7fb46cae` is not that corrected
candidate. Preserve genuine RED63/GREEN64 and the historical C1 receipt without
claiming historical job58 verifies the current corrected candidate.

## Runner, ownership and CI

The existing `check` image uses Node 22.23.5 and Jest/ts-jest. Literal
`ACADEMIC_REAL_PYTHON=1` selects the real Nest TestingModule/provider C1 cases;
default selects C2. No new CLI, manifest, retained `dist`, or generic-fetch substitute.
Python source is pinned to `157f375b81b9b505e5651d8a8f76e59e2a47361c`, target `runtime`.
Backend owns both ephemeral C1 containers and their CID-scoped cleanup; AI owns
documentation/coordination only. Python has network `none`; Node joins the exact
owned full Python CID namespace. Fixed origin `http://127.0.0.1:8000`, path
`/academic/prototype`, no host ports, synthetic fixtures, no secrets or ambient DB.
Use the actual frozen Git refs/image IDs/CIDs; none are created or implied here.

The current workflow runs on all pull-request bases, but push runs only on `main`.
A tracker/child branch push is not CI proof. Observe each PR's actual head/base and
required `verify` check; re-evaluate after retarget or base updates. Never infer
success from a filtered/nonexistent run. Every Compose command disables implicit
env-file loading with `COMPOSE_DISABLE_ENV_FILE=1`.

## Integration gates

- [x] Human feature-chain selection and default baseline recorded.
- [x] Existing dirty source/history preserved, independent plan-only tracker created.
- [x] Current joint Status agreement publicly pinned and aligned; no facade flip.
- [x] Child1 #190 /00d and child2 #191 /c849: risk-item-2 source/tests/docs with current-base CI.
- [x] Corrected executable snapshot c849: real C1, C2, own cleanup/recovery and per-base CI observed.
- [ ] One final independent verifier over the entire client/matrix and public full-pinned AI docs/ODD.
- [ ] Complete tracker required CI on its current base; only then normal protected merge and postmerge checks.
- [ ] Both-repository integration/CI and coordinated issue/Project completion.

RDD remains off: final executable assessment uses `escalate.item=2`, no native
lifecycle activation. No preliminary docs/baseline verifier, retry/substitution of
an unavailable verifier, or reuse of the frozen historical verifier #17.
This plan starts no runtime resources, closes no issue, and mutates no Project.
