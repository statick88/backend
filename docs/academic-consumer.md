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

## C2 fundamental/configuration-safety slice

This child contains 15 fundamental/configuration-safety cases using the real provider
inside an isolated Nest TestingModule and owned loopback HTTP stubs. It preserves
the current `status` facade; this is not a new discriminator change or a claim that
the different public AI facade has already been aligned.

The follow-up child retains five remaining security cases, the actual stdout/stderr
privacy capture, and three separately selected real-Python cases with the owned
integration harness. Do not treat this C2 slice as C1 or final feature acceptance.
The complete feature remains held on the [draft tracker #189](https://github.com/statick88/backend/pull/189),
not partially integrated into the default branch.

Canonical checks from this child worktree:

```sh
COMPOSE_DISABLE_ENV_FILE=1 docker compose -f compose.yaml run --build --rm --no-deps backend-check
```

Focused C2 execution:

```sh
COMPOSE_DISABLE_ENV_FILE=1 docker compose -f compose.yaml run --build --rm --no-deps backend-check npm run test:ci -- --runTestsByPath test/academic-client.http.e2e-spec.ts
```

The check service runs lint, types, the full existing regression suite plus this
slice, and the build. Rebuild after source edits: this image copies the source.
Only synthetic fixtures and scoped harness resources are permitted; no secrets,
implicit env-file loading, production wiring, business APIs or database changes.
