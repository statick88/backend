# Isolated academic consumer

This backend unit belongs to backend #187 and coordinates with `statick88/ai-service#8`.
It is an isolated Nest provider, not an application route or an operational recommender.
`AppModule`, controllers, PostgreSQL, production configuration and the legacy operational
AI contract are unchanged.

## Protocol and current implementation

The reference is AI commit `157f375b81b9b505e5651d8a8f76e59e2a47361c`,
[`docs/contract/academic-api.md`](https://github.com/statick88/ai-service/blob/157f375b81b9b505e5651d8a8f76e59e2a47361c/docs/contract/academic-api.md).
The [synthetic reference record](https://github.com/statick88/ai-service/blob/157f375b81b9b505e5651d8a8f76e59e2a47361c/tests/fixtures/academic-reference.json)
and [feature tracker plan](../odd/plans/ai-8-feature-chain.md) retain the review boundary.

`AcademicClientService` is supplied by an isolated `TestingModule` factory. Its trusted
harness options are `targetUrl` and `onAttempt`; `evaluate(snapshot)` returns a promise.
The target is copied at construction, must use HTTP and `/academic/prototype`, and has
no credentials, query or fragment. The payload cannot choose the target. Origin/resource
ownership must be established by the harness, not inferred from a hostname or container name.

Each JSON request creates at most one native `http.ClientRequest`; there are no retries
or automatic redirects. The observer records request creation, not server receipt.
A refused connection can therefore have one client attempt and no received server request.
The absolute deadline is 2000 ms, not a socket-inactivity timeout. Terminal paths clear
the timer, and expiration destroys the outgoing request.

| Observed response | Consumer result |
| --- | --- |
| Complete, consistent academic 200 record | `ok` with the validated record |
| Valid empty-order abstention | `abstain` with the validated record |
| HTTP 422 | `invalid_input` |
| Absolute deadline | `timeout` |
| Connection/transport failure or HTTP 5xx | `unavailable` |
| Malformed UTF-8/JSON, incompatible record or unexpected status, including redirects | `invalid_response` |

Only `ok` and `abstain` contain `record`. Error outcomes contain only `status`: no remote
errors, partial record, exception/cause, payload values or traces. The provider does not
log raw input, responses or transport/parser exceptions. Unserializable local input is
rejected without inventing a network attempt.

The 200 record includes `configuration`, `input`, `prototype` and `baseline`, including
`trained: false`, exact input correspondence, and both complete method representations.
Method keys/status/reasons, product UUID references and integer/null counts are validated;
nonnegative candidate counts cannot exceed the snapshot's total order rows. A zero-count
baseline is valid. The client does not sort products, count orders per product, choose a
winner or rebuild either method: the Python producer owns the algorithm. The client never returns a locally
generated fallback record when Python is unavailable. Only synthetic fixtures may be
used: validation is not a detector for real data or credentials, and this proves no
business recommendation, learned model, demand or stock semantics.

## C2: owned real-HTTP failure harness

`test/academic-client.http.e2e-spec.ts` uses an isolated Nest testing context and actual
loopback HTTP servers. It does not import `AppModule`, replace the HTTP transport, or mock
console/process writes. A literal-environment child run captures real stdout/stderr to
check synthetic canaries on success and failure paths. The child flag is an internal
recursion guard, not production configuration or a switch to bypass a required test.

Canonical repository checks, from this backend root:

```sh
COMPOSE_DISABLE_ENV_FILE=1 docker compose -f compose.yaml run --build --rm --no-deps backend-check
```

Focused C2 execution:

```sh
COMPOSE_DISABLE_ENV_FILE=1 docker compose -f compose.yaml run --build --rm --no-deps backend-check npm run test:ci -- --runTestsByPath test/academic-client.http.e2e-spec.ts
```

The normal check also runs lint, types, the existing regression suite and the build.
A failed or timed-out command is not a successful run. The feature log distinguishes
actual hardened local-run evidence from these canonical invocation instructions.

## C1: real Python is a separate required gate

C2 does **not** prove Nest-to-Python integration. Explicit `ACADEMIC_REAL_PYTHON=1`
selects three separate real-provider tests: the complete reference record, abstention,
and an actual Python 422. Each asserts the complete outcome, one client attempt and
unchanged input. Any other defined mode value fails closed. Normal checks select C2;
they do not silently claim C1. Neither curl nor a Python-only TestClient substitutes
for these Nest-provider calls.

The existing conditional C1 GO requires a corrected frozen candidate and current
writer checks before the C1 milestone; an image or CID is not a prerequisite for
implementing the client or its C2 tests. The coordinated receipt identifies the
Python owner responsible for its pinned `runtime` image, readiness and cleanup,
and the Node owner responsible for its check image and isolated Nest test. This
component boundary does not silently reassign actors from an older proposal.
Do not use Python's development Compose service, application bind mounts or a parent
Compose file. The responsible owner supplies actual full Python container/image IDs
at the C1 milestone; never invent them or substitute a historical container ID.
The current backend uses `status`, while published AI864d uses `kind`; pin one joint
agreement before changing the discriminator, AI contract, real C1 or final verdict.

Python uses `--network none` and no published ports. Node joins that exact owned
container's namespace with `--network container:<full-owned-ID>`. This establishes
literal `http://127.0.0.1:8000/academic/prototype` in the same namespace; it is not an
assumption about localhost across independent containers. Node uses no publish/expose,
hostname, DNS, add-host, MAC-address or host-network flags. Readiness is not C1 proof.

At the coordinated C1 milestone, backend builds the existing `check` target from the verified corrected
commit, recording its actual image ID and `academic.backend-ref` label. The Node-only
invocation below requires those owner-supplied receipts; its variables are harness
metadata, never production configuration or a target chosen from request data:

```bash
set -euo pipefail
: "${PYTHON_OWNED_ID:?Python owner must supply the created full container ID}"
: "${BACKEND_CORRECTED_SHA:?Record the corrected verified full Git commit}"
: "${BACKEND_IMAGE_ID:?Record the actual check image ID built from that commit}"
[[ "$PYTHON_OWNED_ID" =~ ^[0-9a-f]{64}$ ]]
[[ "$BACKEND_CORRECTED_SHA" =~ ^[0-9a-f]{40}$ ]]
[[ "$BACKEND_IMAGE_ID" =~ ^sha256:[0-9a-f]{64}$ ]]
umask 077
client_home=$(mktemp -d)
d() { timeout 120s env -i PATH=/usr/local/sbin:/usr/local/bin:/usr/bin:/bin HOME="$client_home" docker "$@"; }
cleanup() {
  result=$?
  trap - EXIT
  if [ -f "$client_home/node.cid" ]; then
    node_cid="$(< "$client_home/node.cid")"
    if d inspect "$node_cid" --format '{{.Id}}' >/dev/null 2>&1; then d rm -f "$node_cid"; fi
  fi
  rm -rf -- "$client_home"
  exit "$result"
}
trap cleanup EXIT
test "$(d inspect "$PYTHON_OWNED_ID" --format '{{.State.Running}}')" = true
test "$(d inspect "$PYTHON_OWNED_ID" --format '{{.HostConfig.NetworkMode}}')" = none
test "$(d image inspect "$BACKEND_IMAGE_ID" --format '{{index .Config.Labels "academic.backend-ref"}}')" = "$BACKEND_CORRECTED_SHA"
d run --rm --cidfile "$client_home/node.cid" --network "container:$PYTHON_OWNED_ID" \
  --read-only --user 1000:1000 --cap-drop ALL --security-opt no-new-privileges \
  --pids-limit 128 --memory 2g --cpus 2 --tmpfs /tmp:rw,nosuid,noexec,size=256m \
  --tmpfs /app/dist:rw,nosuid,nodev,noexec,size=128m,uid=1000,gid=1000 \
  --entrypoint /usr/bin/env "$BACKEND_IMAGE_ID" -i PATH=/usr/local/bin:/usr/bin:/bin \
  HOME=/tmp/academic-c1-home TMPDIR=/tmp NODE_ENV=test ACADEMIC_REAL_PYTHON=1 \
  /bin/sh -c 'npm run test:ci -- --runTestsByPath test/academic-client.http.e2e-spec.ts'
```

Inspect only the supplied owned ID to establish the same Docker daemon, not global
container inventory. Node cleanup never stops Python or removes volumes; coordinate
the receipt with the Python owner so it can clean up only its Python ID. Retain exact Git/image/CID,
URL, input/record/status, attempts, stdout/stderr and cleanup evidence.

Historical local job58 passed 3/3 real C1 calls and a separate 126-test default run,
but that implementation returned `kind` and reconstructed methods for validation.
It is **not** corrected-contract C1 proof. Correction job63 observed the real JSON-key
RED (21 C2 failures, not a setup error); current corrected C2/real-C1 receipts belong in the feature evidence; a compiled
C1 runner or historical successful transport alone does not prove current C1. No final independent verdict or native delivery is claimed here.

Backend #187 and AI #8 remain incomplete until their required real integration, final
independent verification, exact-candidate CI, postmerge evidence and central Project Done
are observed. RDD remains off; assessment metadata is not native approval or delivery authority.

This feature chain retains all 20 functional C2 cases plus actual stdout/stderr
privacy capture (21 default academic tests), and three separately selected C1
cases. Child 1 is [PR #190](https://github.com/statick88/backend/pull/190); this
matrix follows its pending branch before a normal retarget to the tracker feature.
No partial feature lands on the default branch or claims independent approval.
