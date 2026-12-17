# Authenticated capability context

`GET /api/auth/context` reports admission and capabilities, not a login session.
Send a Google ID token in `Authorization: Bearer <Google ID token>`.
The normal global guard performs one real Google SDK verification, looks up the
verified subject in the server-owned allowlist, and enforces the handler's
explicit `query` policy.

## Exact success responses

| Server role | HTTP 200 body |
| --- | --- |
| Admin | `{"capabilities":["query","write"]}` |
| Collaborator | `{"capabilities":["query"]}` |

Successful responses have `Cache-Control: no-store`. Capability order is stable.
No subject, email, role, token, raw claims, allowlist, expiry, or other-account
data is returned. Client role/capability fields are ignored.

Missing, malformed, or invalid credentials return exactly
`{"message":"Unauthorized","statusCode":401}` with HTTP 401. A verified but
unlisted account returns exactly `{"message":"Forbidden","statusCode":403}`
with HTTP 403. Do not infer admission by querying products or probing writes.

## Request and verification boundaries

The guard creates a new immutable server projection after admission. It is
request-local; there is no last-principal cache or second token verification.
The context request invokes no business or database method. The existing global
database provider and its startup lifecycle are unchanged: this is not a claim
of database-independent application startup.

`GoogleTokenVerifier.verify(): Promise<string>`, `AuthConfig`, and the
verifier-only synthetic test fixtures/bootstrap retain their existing contracts.
There is no token exchange, refresh, persisted session, or cookie authentication.
Synthetic HTTP tests prove authorization/projection behavior, not a real Google
login. Real deployment configuration and Google-login validation are separate
human-owned steps.

## Optional browser transport

`BROWSER_ALLOWED_ORIGINS` is an optional JSON array of canonical browser
origins (scheme, host, and non-default port when present). Absence or `[]`
disables CORS. An empty string, malformed JSON, non-array values, wildcard,
opaque `null`, userinfo, path (including a trailing slash), query, or fragment
is invalid. Use the browser's exact serialized origin; do not infer preview
subdomains. Invalid supplied configuration stops startup before listening with
`Browser origin configuration is invalid`, without retaining its value/cause.

Public **synthetic test example only**, not a production origin:

```sh
export BROWSER_ALLOWED_ORIGINS='["https://ui.example.test"]'
```

Compose forwards only this optional name, with no value/default in the base
file. Existing Google audience/accounts remain mandatory and unchanged.
The frontend owner separately configures the API base URL; CORS does not
redirect relative URLs or establish a same-origin proxy. Actual origins and
client ID are later human-owned public deployment configuration.

One shared setup is used by normal `main.ts` and HTTP tests. For an exact
allowlisted origin it emits `Access-Control-Allow-Origin` and `Vary: Origin`,
advertises only `GET,POST,PATCH` and `Authorization,Content-Type`, and grants no
cookie credentials. This includes readable 401/403 responses for allowed
origins. Originless clients keep the existing Bearer authentication contract.

Configured OPTIONS preflight is an empty transport negotiation (normally 204)
before guards, with no verifier, database, or business calls. A disallowed
origin gets no usable origin grant; unsupported requested methods/headers are
not advertised. Standard CORS can return 204 or another status without a usable
grant, so do not interpret a status alone as admission or invent a universal
403 contract. No universal OPTIONS exemption exists in the auth guard.

Only `GET /health` is public **application data**, with its existing status-only
readiness bodies. Preflight metadata is not authentication or admission. Actual
context and business requests still require the existing Bearer/allowlist/policy.
CORS is not an account permission system, token exchange, cookie session, or
deployment authorization. Real Google-login/network probes were not run.
