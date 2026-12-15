# Corrected academic C1 receipt

This is owner SELF evidence, not the single independent final verdict or merge approval.
Backend owned both ephemeral containers under the current operative assignment.
All recorded CIDs are now removed; never copy them as active runtime targets.

## Frozen sources and images

| Item | Observed value |
|---|---|
| Backend executable/test Git ref | `c8491bb26798d58893547e265a111d26c596bae2` |
| Provider blob | `f43cd1a11059551e31f9d3ed053df523b3545b8d` |
| Test blob | `044de3613d3f5f5c0088d2908bef20709c38baaf` |
| AI producer Git ref / target | `157f375b81b9b505e5651d8a8f76e59e2a47361c` / existing `runtime` |
| Python Dockerfile blob | `e15ea2caf367303bf3f128f86100ffd54a7ad110` |
| AI agreement Git ref | `f0ccf6103876929a3e72aad61750957a94892975` |
| Agreement / ODD blobs | `96ad7021bf914f5f8fa210b1596ebda440dccbd2` / `7af779be361c70af6f0a9f59d4e11484c2235778` |
| Node check image | `sha256:72f701b1f5b63bde188163e165937164f87da52e60b4b9ae14758a2e15b2630e` |
| Python runtime image | `sha256:defe7072e33db911e6a5ceaf2a1f0c429c8b39e3248fbdd206e80891d937cf8a` |
| Docker daemon ID | `36bbcb8e-5b57-4c82-ba3d-9ad3f23946bb` |
| Python created CID, now removed | `5598cf5b5d2b827ddafde4b9533e4f6ebd6791c505770036600832236088992d` |
| Node created CID, now removed | `d1db8711a5c2a51e0381c0f695cb685abd005ea6dde5edc24bd737a36b064e2c` |
| Owner session | `01a274ef-c2c7-72e1-a1c4-984a5015dbc5` |

The image reference labels matched their exact source refs. Node code/test was frozen
before the run and unchanged afterward; later documentation-only commits do not
pretend a new executable was tested. Node's build context was an explicit committed
public-file allowlist. Python's context was exactly nine public GitHub files:
Dockerfile, .dockerignore, requirements.txt and the six tracked app files; names
were checked for private patterns before content reads and every blob hash verified.
No full checkout/archive, private env/keys, ambient credentials, source bind or
Docker socket mount entered either build/runtime.

## Actual invocation and isolation

- Python: network `none`, host port bindings `{}`, readonly root, uid1000,
  dropped capabilities, no-new-privileges, bounded CPU/memory/PIDs and temporary /tmp.
- Node: joined `container:<the full Python CID above>` in the same daemon,
  readonly uid1000/cap-drop/no-new-privileges, bounded resources, temporary /tmp/dist,
  no published host ports or host networking.
- Fixed target: `http://127.0.0.1:8000/academic/prototype`, not payload-derived.
- Literal Node environment: PATH=/usr/local/bin:/usr/bin:/bin,
  HOME=/tmp/academic-c1-home, TMPDIR=/tmp, NODE_ENV=test, ACADEMIC_REAL_PYTHON=1.
- Existing command: `npm run test:ci -- --runTestsByPath test/academic-client.http.e2e-spec.ts`.
  Jest/ts-jest compiled the actual TS provider in memory; no prebuilt dist, npx,
  new dependency, duplicate client or AppModule/DB wiring.
- Node used --rm and its own CID file. A separate Python GET /health established
  readiness only; it is not counted as a C1 test or POST receipt.

## Observed cases

The [frozen public test](https://github.com/statick88/backend/blob/c8491bb26798d58893547e265a111d26c596bae2/test/academic-client.http.e2e-spec.ts#L313-L351)
creates a real Nest TestingModule factory, obtains AcademicClientService and calls
evaluate(). Each uses toStrictEqual on the full expected outcome, attempt array[1],
and unchanged input. Expected successful body is the complete published
[reference record](https://github.com/statick88/ai-service/blob/157f375b81b9b505e5651d8a8f76e59e2a47361c/tests/fixtures/academic-reference.json),
not a partial projection or reconstructed producer recommendation.

| Case | Complete outcome assertion | Python access log | Result |
|---|---|---|---|
| Original synthetic snapshot | status=ok + complete configuration/input/prototype/baseline record | POST /academic/prototype 200 | PASS |
| Empty orders/distributions | status=abstain + full record, both methods null/null/no_order_records | POST /academic/prototype 200 | PASS |
| Invalid synthetic name/quantity | exactly status=invalid_input, no record or remote details | POST /academic/prototype 422 | PASS |

Node process exit0; Jest3/3 in one suite, 5.672s. Actual stdout contains only npm/Jest
and three RootTestModule initialization logs; actual stderr lists the three PASS cases.
No payload canary appears. These assertions establish complete expected/observed
body equality; this receipt does not invent a raw-response dump absent from stdout.
Python recorded exactly those three POSTs, separate from readiness; no HTTP500 or
stubbed transport is mislabeled as real Python evidence.

## Failure and bounded cleanup recovery

The enclosing launcher job75 exited1 after successful tests: its case-sensitive
no-such-object check failed on Docker's lowercase `error: no such object` after
Node auto-removal. It conservatively retained Python and CID receipts. This was
not a failed provider test, permission denial, timeout or final verifier attempt.

A separate bounded recovery command exited0: exact Node CID was already absent;
Python CID owner/run/name matched this task before removal; Python was removed last
and its absence verified. The owned empty CLI home was then removed. No requests,
tests or image builds were repeated; no global cleanup, volumes or other tasks'
containers were touched. Preserve job75 exit1 AND recovery exit0, never rewrite
the original launcher's exit result.

## Separate checks and remaining gates

C2 owner job70:21 focused and126 total tests/14suites, lint/types/Nest build,
actual stdout/stderr privacy and malformed-mode rejection PASS; owned cleanup0.
Child PR #191 exact-head CI49601102027/verify152744335412 passed126 tests,
10 Compose/stack/workflow contracts, runtime and PostgreSQL smoke.
Those baseline business smoke checks are not this Nest-to-Python C1.

Native risk-item-2 assessment was unavailable because retained untracked owner logs
needed a declaration; it is not approval. No STATUS/declaration/lifecycle/retry was
used; the returned writer-self plus ONE final independent plan remains controlling.
One final independent verdict, current-base tracker CI, normal integration/postmerge,
and both-repository issue/Project completion remain pending.
