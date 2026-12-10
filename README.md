# Backend development baseline

This repository provides the NestJS backend. It exposes `GET /health`, which returns exactly:

```json
{"status":"ok"}
```

It has no API wiring between applications, authentication, or versioned migrations. Its local Compose environment includes PostgreSQL for connection, readiness behavior, and persistent product, order, and distribution schemas. See the [C4 architecture](docs/architecture/README.md) for system boundaries, container responsibilities, and implemented versus planned relationships.

## Developer quick start

Use Docker Engine with a ready daemon, Docker Compose v2 (including `up --wait`), Git, and an HTTP client such as `curl`. From this repository, validate and run the existing containerized checks, then start an isolated backend project:

```sh
COMPOSE_DISABLE_ENV_FILE=1 docker compose -p backend-local -f compose.yaml config --quiet
COMPOSE_DISABLE_ENV_FILE=1 docker compose -p backend-local -f compose.yaml run --build --rm --no-deps backend-check
COMPOSE_DISABLE_ENV_FILE=1 BACKEND_PORT=13001 docker compose -p backend-local -f compose.yaml up --build --wait --wait-timeout 180 backend
curl --fail --silent --show-error http://127.0.0.1:13001/health
```

The default loopback port is `3000`; choose a free `BACKEND_PORT` and a project name you own when parallel worktrees need another port. The expected health response is exactly `{"status":"ok"}`. `backend-check` runs lint, types, Jest HTTP tests with a replaced database provider, and the Nest build; it is not a real-PostgreSQL persistence check. Stop only your named project without deleting its data:

```sh
COMPOSE_DISABLE_ENV_FILE=1 docker compose -p backend-local -f compose.yaml down --remove-orphans
```

For the three sibling repositories, real PostgreSQL smoke, evidence boundaries, diagnostics, safe cleanup, and the required pre-pull-request unit/functional/integration gate, follow the canonical [local QA guide](docs/local-qa.md). The intended published dev-branch URL is <https://github.com/statick88/backend/blob/dev/docs/local-qa.md>; this local draft does not mean that branch is published.

## Startup and module organization

`src/main.ts` bootstraps the root `AppModule`, which composes the health, product, order, and distribution controllers.

The service resolves `PORT` from the environment. When `PORT` is absent, it starts on port `3000`. This fallback is intentional and is covered by tests, so a missing optional port configuration remains visible in the documented startup behavior without requiring a `.env` file or exposing a secret.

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

## Team stack: three sibling repositories

The coordinated stack needs three published repositories checked out as siblings: `frontend`, `backend`, and `ai-service`. The versioned entrypoint is `backend/compose.stack.yaml`; it includes each repository's own `compose.yaml`, so every build context and read-only source mount remains in that repository even when the parent directory is relocated.

> **Published runtime baseline:** all three repositories provide their Compose files on `main`. Coordinated startup does not configure browser-to-backend routing or recommendation inference.

For coordinated onboarding, use compatible `dev` revisions. Run the following clones only after all three remote `dev` branches are published; this local draft does not establish their publication. Otherwise, obtain maintainer-provided compatible isolated snapshots, record each exact commit, and place them under the same parent directory. Replace `statick88` with your fork owner when applicable:

```bash
git clone --branch dev https://github.com/statick88/frontend.git frontend
git clone --branch dev https://github.com/statick88/backend.git backend
git clone --branch dev https://github.com/statick88/ai-service.git ai-service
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

The standalone backend Compose file remains the primary pull-request coverage and can be used without private sibling checkouts. It mounts only `./src` read-only at `/app/src`; dependencies come from the image built from the committed lockfile.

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
