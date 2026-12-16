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

Only `GET /health` is public application data, with its existing status-only
readiness bodies. Browser transport negotiation is separate from admission.
