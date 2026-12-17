# Backend development baseline

This repository provides the NestJS backend. It exposes `GET /health`, which returns exactly:

```json
{"status":"ok"}
```

Business APIs require Google-verified, explicitly authorized accounts under issue #192. There is no cross-application API wiring or versioned migration mechanism. Its local Compose environment includes PostgreSQL for connection, readiness behavior, and persistent product, order, and distribution schemas. See the [C4 architecture](docs/architecture/README.md) for system boundaries, container responsibilities, and implemented versus planned relationships.

## Startup and module organization

`src/main.ts` bootstraps the root `AppModule`, which composes the health, product, order, and distribution controllers.

The service resolves `PORT` from the environment. When `PORT` is absent, it starts on port `3000`. This fallback is intentional and is covered by tests, so a missing optional port configuration remains visible in the documented startup behavior without requiring a `.env` file or exposing a secret.

## Incoming API access

Set `GOOGLE_CLIENT_ID` (required Google OAuth audience) and
`AUTH_AUTHORIZED_ACCOUNTS` (required nonempty JSON object mapping stable Google
`sub` identifiers to `admin` or `collaborator`) manually before startup or any
Compose command below. Do not commit account values or tokens. There are no
synthetic runtime defaults, implicit domains, open registration or client-owned roles.

The default verifier is the official Google SDK. Requests use
`Authorization: Bearer <Google ID token>`; signature, issuer, audience and time
validation precede the server-owned account/role policy. Missing or invalid
identity returns exactly `{"message":"Unauthorized","statusCode":401}`;
unlisted accounts, disallowed writes and missing handler policies return
`{"message":"Forbidden","statusCode":403}`. No token, claims or upstream cause
is returned.

| Effect on existing APIs | Admin | Collaborator | Anonymous |
| --- | --- | --- | --- |
| Products/orders/distributions collection and by-ID queries | Allow | Allow | Deny |
| [`GET /api/auth/context`](docs/auth-context.md), capabilities without business/DB calls | Allow | Allow | Deny |
| Existing creates, product updates and distribution transitions | Allow | Deny | Deny |
| Exact `GET /health` | Public | Public | Public |

Policies are explicit per handler, not inferred from HTTP verbs. The existing
business responses below apply to authorized requests; input-validation
`400/404` contracts remain unchanged after authorization.
Only `GET /health` is public: with valid startup configuration it returns
`200 {"status":"ok"}` or DB-readiness `503 {"status":"unavailable"}`.
Absent/invalid auth configuration stops boot with
`Authentication configuration is required and must be valid`; no health
response can be served before successful boot.

This protects incoming backend routes only. It introduces no outgoing AI
headers, service identity, frontend login implementation or Render deployment.
Historical #49/#87 documents remain historical analyses; see
[the later scope](docs/authentication-strategy.md#alcance-posterior-aprobado-192).

## Product catalog API

The product API is available under `/api/products` and persists products in PostgreSQL.

| Method | Route | Response |
| --- | --- | --- |
| `POST` | `/api/products` | `201` with the persisted product |
| `GET` | `/api/products` | `200` with `{ "products": Product[] }` |
| `GET` | `/api/products/:id` | `200` with the product |
| `PATCH` | `/api/products/:id` | `200` with the updated product |

A product has a server-generated UUID `id`, a trimmed required `name` (1–160 characters), and a trimmed required `category` (1–80 characters). `PATCH` accepts at least one of `name` and `category`. Invalid JSON, unsupported fields, invalid values, and non-UUID identifiers return `400`; missing products return `404` using the NestJS default error envelope. There is no delete operation and the API does not include SKU, price, stock, suppliers, images, tax, availability, orders, or logistics.

## Order API

The order API is available under `/api/orders` and persists orders in PostgreSQL.

| Method | Route | Response |
| --- | --- | --- |
| `POST` | `/api/orders` | `201` with the persisted order |
| `GET` | `/api/orders` | `200` with `{ "orders": Order[] }` |
| `GET` | `/api/orders/:id` | `200` with the order |

An order has a server-generated UUID `id`, a required existing product UUID `productId`, and a required positive integer `quantity`. Invalid JSON, missing or unsupported fields, non-UUID identifiers, and invalid quantities return `400`; missing products and orders return `404`. Orders reference products through a PostgreSQL foreign key. There are no customer, address, status, payment, supplier, fulfillment, distribution, inventory-reservation, price, SKU, tax, update, or delete operations. See [the order contract](docs/order-contract.md) for details.

## Distribution API

The distribution API is available under `/api/distributions` and persists distributions in PostgreSQL.

| Method | Route | Response |
| --- | --- | --- |
| `POST` | `/api/distributions` | `201` with the persisted distribution |
| `GET` | `/api/distributions` | `200` with `{ "distributions": Distribution[] }` |
| `GET` | `/api/distributions/:id` | `200` with the distribution |
| `PATCH` | `/api/distributions/:id` | `200` with the updated distribution |

A distribution has a server-generated UUID `id`, a required existing order UUID `orderId`, and a `status` of `pending`, `in_transit`, or `delivered`. Creation always starts at `pending`; status can only move from `pending` to `in_transit` and then to `delivered`. Invalid JSON; missing or unsupported fields; non-UUID identifiers; invalid statuses; and backward, same-state, or skipped transitions return `400`. Missing orders and distributions return `404`. Distributions reference orders through a PostgreSQL foreign key. There are no addresses, carriers, tracking codes, locations, dates, recipients, routes, costs, stock, payments, or delete operations. See [the distribution contract](docs/distribution-contract.md) for details.

## Optional browser transport

For a separately hosted browser frontend, set `BROWSER_ALLOWED_ORIGINS` to an
explicit JSON array of canonical exact origins. Absence or `[]` disables CORS;
invalid supplied configuration stops startup with a sanitized error. Compose
forwards only the optional name, without defaults or production origin values.
See [the capability context and browser contract](docs/auth-context.md).

Configured preflight exchanges transport metadata, not public business data or
account admission. Actual requests retain Bearer/allowlist/policy enforcement.
Only GET/POST/PATCH and Authorization/Content-Type are advertised, with exact
origin/Vary:Origin and no cookie-credentials grant. Allowed-origin 401/403 remain
readable; rejected origins/methods/headers receive no usable browser grant.
CORS does not supply an API base URL or a same-origin proxy. Real origin/client-ID
deployment values remain human-owned public configuration; no Render deployment
or live Google-login claim is made here.

## Team stack: three sibling repositories

The coordinated stack needs three published repositories checked out as siblings: `frontend`, `backend`, and `ai-service`. The versioned entrypoint is `backend/compose.stack.yaml`; it includes each repository's own `compose.yaml`, so every build context and read-only source mount remains in that repository even when the parent directory is relocated.

> **Published baseline:** all three repositories provide their Compose files on `main`. Keep sibling clones up to date before using this entrypoint. Coordinated startup does not configure browser-to-backend routing or recommendation inference.

Fork or clone each canonical repository, then place the three clones under one parent directory (replace `statick88` with your fork owner when applicable):

```bash
git clone https://github.com/statick88/frontend.git frontend
git clone https://github.com/statick88/backend.git backend
git clone https://github.com/statick88/ai-service.git ai-service
cd backend
export COMPOSE_DISABLE_ENV_FILE=1
export COMPOSE_FILE=compose.stack.yaml
docker compose up -d --build
```

PowerShell uses environment variables with `$env`:

```powershell
cd backend
$env:COMPOSE_DISABLE_ENV_FILE = "1"
$env:COMPOSE_FILE = "compose.stack.yaml"
docker compose up -d --build
```

This path requires Docker Engine and Docker Compose v2.20+ on the host. It does not make WSL or macOS execution claims.

### Operate the stack

With `COMPOSE_FILE=compose.stack.yaml` still exported, use literal Compose commands:

```bash
docker compose ps
docker compose logs --no-color --tail 80
docker compose up --wait --wait-timeout 180
docker compose down --remove-orphans
```

The initial baselines are independently healthy at their own ports: frontend on 4200, backend on 3000 (`/health` returns `{"status":"ok"}` only while PostgreSQL is reachable; otherwise HTTP 503), and ai-service on 8000 (`/health`). This is not application-to-application API integration.

Alternatively, do not export `COMPOSE_FILE` and name the entrypoint explicitly:

```bash
COMPOSE_DISABLE_ENV_FILE=1 docker compose -f compose.stack.yaml up -d --build
```

For simultaneous coordinated worktree groups, select a unique Compose project name and all three loopback host ports:

Keep the same port variables for every command, including the second `up --wait`, so Compose does not recreate the stack using default ports:

```bash
export COMPOSE_DISABLE_ENV_FILE=1
export BACKEND_PORT=13001
export FRONTEND_PORT=14201
export AI_SERVICE_PORT=18001
docker compose -p workspace-task-stack -f compose.stack.yaml up -d --build
docker compose -p workspace-task-stack -f compose.stack.yaml ps
docker compose -p workspace-task-stack -f compose.stack.yaml up --wait --wait-timeout 180
docker compose -p workspace-task-stack -f compose.stack.yaml logs --no-color --tail 80
docker compose -p workspace-task-stack -f compose.stack.yaml down --remove-orphans
```

In PowerShell, set `$env:BACKEND_PORT = "13001"`, `$env:FRONTEND_PORT = "14201"`, and `$env:AI_SERVICE_PORT = "18001"` before the same `docker compose -p ... -f ...` commands. Clear these variables when returning to default ports.

Create each group as three separate Git worktrees and branches under one parent, for example `workspace-task/frontend`, `workspace-task/backend`, and `workspace-task/ai-service`. Do not move Git worktrees manually and do not share one branch checkout between repositories.

Before returning to the standalone backend workflow, unset `COMPOSE_FILE`; otherwise plain `docker compose` would merge the stack entrypoint unexpectedly:

```bash
unset COMPOSE_FILE
COMPOSE_DISABLE_ENV_FILE=1 docker compose -f compose.yaml up -d --build
```

PowerShell equivalent:

```powershell
Remove-Item Env:COMPOSE_FILE
$env:COMPOSE_DISABLE_ENV_FILE = "1"
docker compose -f compose.yaml up -d --build
```

## Standalone backend development

The standalone backend Compose file remains the primary pull-request coverage and can be used without private sibling checkouts.

For isolated checks only, explicitly select the public synthetic configuration:

```bash
export GOOGLE_CLIENT_ID=synthetic-client.apps.googleusercontent.com
export AUTH_AUTHORIZED_ACCOUNTS='{"synthetic-admin":"admin","synthetic-collaborator":"collaborator"}'
```

These values are fixtures, not production accounts. The ordinary image still
uses real Google verification and does not accept the smoke's fake credentials.
The real-PG smoke explicitly selects `compose.auth-smoke.yaml`, the existing
check image and a bootstrap under `test/` that overrides **only** the verifier.
The real config parser, global guard, role policy and PostgreSQL stay active.
No production image/entrypoint selects that bootstrap; no bypass flag exists.

```bash
COMPOSE_DISABLE_ENV_FILE=1 npm run test:products:postgres
```

The smoke bounds startup readiness with a 180-second wait. It preserves
authorized success/body/state and `400/404` immutability
checks, then proves all five collaborator writes return `403` without changing
any of the three collections. Identity injection proves authorization and real
persistence behavior, not a real Google login. Use an owned isolated project;
never point this smoke at production data or delete persistent volumes. It mounts only `./src` read-only at `/app/src`; dependencies come from the image built from the committed lockfile.

```bash
COMPOSE_DISABLE_ENV_FILE=1 docker compose -f compose.yaml config --quiet
python3 -m unittest tests/test_compose_contract.py
COMPOSE_DISABLE_ENV_FILE=1 docker compose -f compose.yaml run --build --rm --no-deps backend-check
```

`backend-check` has no host mounts and runs ESLint, TypeScript type checks, Jest's HTTP health tests, and the Nest build. It replaces the PostgreSQL provider in HTTP tests, so it requires no external database. The standalone `backend` runtime receives its non-secret internal `DATABASE_URL` from Compose, waits for PostgreSQL health, and exposes readiness through `/health`. PostgreSQL is not published to the host; its local-only Compose configuration uses internal trust authentication and must not be reused outside development. The stack contract test uses temporary minimal public Compose fixtures, so CI neither checks out private siblings nor uses secrets or write tokens. A full private-sibling integration run is not automatically available to same-repository GitHub Actions.

For capability-to-evidence mapping, prerequisites, and the limits of mocked versus real-PostgreSQL checks, see the [test evidence guide](docs/test-evidence.md). Dependency acquisition and lockfile controls are defined in the [dependency security policy](docs/dependency-security-policy.md).

For one standalone runtime, use a unique project and port when needed:

```bash
COMPOSE_DISABLE_ENV_FILE=1 BACKEND_PORT=13001 docker compose -p backend-feature-a -f compose.yaml up -d --build
curl --fail --silent --show-error http://127.0.0.1:13001/health
COMPOSE_DISABLE_ENV_FILE=1 docker compose -p backend-feature-a -f compose.yaml down --remove-orphans
```

## Backend workflow skills

Project-local runtime skills support issue analysis, bounded verification, and authorized delivery:

```text
/skill:backend-issue-flow
/skill:backend-verification
/skill:backend-delivery-guardrails
```

Use `/reload` in an active Pi session after these skills are added or changed. The skills defer to this README for public project rules and honor active AGENTS instructions when provided; when instructions conflict with checked artifacts, they report the exact conflict and evidence rather than inventing a baseline or overriding guards.

## CI and project tracking

The workflow validates standalone Compose configuration, both public Compose contracts, the immutable container checks, and the standalone runtime health endpoint. CI becomes active only after this workflow is published to GitHub; required checks remain a repository ruleset decision.

Project tracking: <https://github.com/users/statick88/projects/9>. See the [dependency precedence map](docs/dependency-map.md) for source-bounded architecture, data, frontend, backend, IA, BI, and quality relationships.

[Historical scope matrix for the eight epics](docs/scope-matrix.md).

## Single-issue workflow

See the [reproducible Archify workflow](docs/workflow/README.md) for one authorized issue: editable source, checked PNG preview, explained steps and pinned local HTML/SVG regeneration. The workflow describes delivery controls, not business acceptance.

## Technical acceptance scenarios

See [RF-01–03 scenarios](docs/acceptance-scenarios.md) for explicitly authorized technical preconditions, actions and observable outcomes. Technical scope approval does not establish business or academic acceptance.

## Proposed Scrum evidence protocol

See the [proposed Scrum events, artifacts, and review evidence](docs/scrum-artifacts-events-evidence.md). It distinguishes Scrum concepts and anticipated reviewable records from project practice, delivery traceability, and acceptance.
