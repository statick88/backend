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

The working backend correction uses `status`; the currently published AI document
at `864d82c768e18c254f3e7c89fb22d328ee6717f6` uses `kind`.
Both owners acknowledge this difference. Pin one joint version before changing
source, the discriminator, contract documentation, C1, or the final verification.
The shared recommendation preserves the corrected backend and publishes a new AI
Status-document successor; this recommendation is not the coordinator's decision.
Do not reuse historical AI `d41` as the final agreement by default.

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
- [ ] Joint facade/document pin selected before source changes.
- [ ] Complete child 1 and child 2: risk-item-2 commits with their tests/docs.
- [ ] Actual corrected C1 and C2 evidence, frozen refs, owned cleanup and current-base CI.
- [ ] One final independent verifier over the entire client/matrix and public full-pinned AI docs/ODD.
- [ ] Complete tracker required CI on its current base; only then normal protected merge and postmerge checks.
- [ ] Both-repository integration/CI and coordinated issue/Project completion.

RDD remains off: final executable assessment uses `escalate.item=2`, no native
lifecycle activation. No preliminary docs/baseline verifier, retry/substitution of
an unavailable verifier, or reuse of the frozen historical verifier #17.
This plan starts no runtime resources, closes no issue, and mutates no Project.
