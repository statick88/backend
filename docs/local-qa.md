# Local QA: backend and optional sibling stack

Use this guide to start the backend alone or the three-repository Compose stack. It describes local developer evidence; it does not record a passing run or replace the required unit, functional, and integration gate before a pull request.

## Prerequisites

Install Git, an HTTP client such as `curl`, Docker Engine with a ready daemon, and Docker Compose v2 with `up --wait`. The optional three-sibling `include` entrypoint specifically requires Compose v2.20+. The containerized backend check does not require host Node.js or Python. The contract tests require `python3`; the real-PostgreSQL helper requires host `npm`, `node`, Docker, and `curl`. Do not read or create `.env` files.

## Standalone backend quick path

From a backend checkout, validate configuration, run the CI-aligned container check, then start a named local project:

```sh
COMPOSE_DISABLE_ENV_FILE=1 docker compose -p backend-local-qa -f compose.yaml config --quiet
COMPOSE_DISABLE_ENV_FILE=1 docker compose -p backend-local-qa -f compose.yaml run --build --rm --no-deps backend-check
COMPOSE_DISABLE_ENV_FILE=1 BACKEND_PORT=13001 docker compose -p backend-local-qa -f compose.yaml up --build --wait --wait-timeout 180 backend
curl --fail --silent --show-error http://127.0.0.1:13001/health
```

The expected ready response is exactly `{"status":"ok"}`. Port `3000` is the standalone default; choose an unused `BACKEND_PORT` and a project name you own for parallel worktrees. PostgreSQL is internal only. `/health` is liveness/readiness evidence, not product, cross-service, or recommendation evidence.

Run the existing static Compose contracts when `python3` is available:

```sh
PYTHONDONTWRITEBYTECODE=1 python3 -m unittest tests/test_compose_contract.py
PYTHONDONTWRITEBYTECODE=1 python3 -m unittest tests/test_stack_compose_contract.py
PYTHONDONTWRITEBYTECODE=1 python3 -m unittest tests/test_ci_workflow_contract.py
```

## Optional three-sibling stack

For a regular clone layout, place the three repositories under one parent directory, then enter `backend`. The versioned entrypoint is `backend/compose.stack.yaml`; its relative includes require sibling directories, not a nested backend worktree path.

```text
workspace/
├── frontend/
├── backend/
└── ai-service/
```

For coordinated onboarding, use compatible `dev` revisions. Run the following clones only after all three remote `dev` branches are published; this guide does not establish that they exist yet. Until then, obtain maintainer-provided compatible isolated snapshots, record each exact commit, and place them in the same sibling layout instead. Use your fork URLs where appropriate:

```sh
git clone --branch dev https://github.com/statick88/frontend.git frontend
git clone --branch dev https://github.com/statick88/backend.git backend
git clone --branch dev https://github.com/statick88/ai-service.git ai-service
cd backend
COMPOSE_DISABLE_ENV_FILE=1 docker compose -p three-repos-local -f compose.stack.yaml config --quiet
COMPOSE_DISABLE_ENV_FILE=1 docker compose -p three-repos-local -f compose.stack.yaml up --build --wait --wait-timeout 180
COMPOSE_DISABLE_ENV_FILE=1 docker compose -p three-repos-local -f compose.stack.yaml ps
```

Defaults supplied by the manifests are loopback frontend `4200`, backend `3000`, and AI service `8000`. Smoke each independent HTTP surface after startup:

```sh
curl --fail --silent --show-error http://127.0.0.1:4200/
test "$(curl --fail --silent --show-error http://127.0.0.1:3000/health)" = '{"status":"ok"}'
test "$(curl --fail --silent --show-error http://127.0.0.1:8000/health)" = '{"status":"ok"}'
```

These are availability smokes only: they do not prove browser rendering, browser-to-backend routing, or AI inference. Run each existing check service under the same owned stack project:

```sh
COMPOSE_DISABLE_ENV_FILE=1 docker compose -p three-repos-local -f compose.stack.yaml run --build --rm --no-deps backend-check
COMPOSE_DISABLE_ENV_FILE=1 docker compose -p three-repos-local -f compose.stack.yaml run --build --rm --no-deps frontend-check
COMPOSE_DISABLE_ENV_FILE=1 docker compose -p three-repos-local -f compose.stack.yaml run --build --rm --no-deps ai-check
```

For a second sibling group, use one name and all supported overrides on **every** Compose call:

```sh
COMPOSE_DISABLE_ENV_FILE=1 BACKEND_PORT=13001 FRONTEND_PORT=14201 AI_SERVICE_PORT=18001 docker compose -p three-repos-feature -f compose.stack.yaml up --build --wait --wait-timeout 180
COMPOSE_DISABLE_ENV_FILE=1 BACKEND_PORT=13001 FRONTEND_PORT=14201 AI_SERVICE_PORT=18001 docker compose -p three-repos-feature -f compose.stack.yaml ps
```

A Git worktree is not itself this sibling layout: create the frontend, backend, and AI-service worktrees as separate siblings under a common parent before using the stack entrypoint. The Compose entrypoint verifies service configuration and starts independent services; it does **not** prove browser-to-backend-to-AI routing, inference/models, authentication, business data, or approval of recommendation, stock, time/location, demand, lead-time, or BI persistence capabilities.

## Evidence and real PostgreSQL smoke

`backend-check` runs lint, TypeScript checks, Jest unit/HTTP tests with the database provider replaced, and the Nest build. It is not real persistence proof. For the existing real PostgreSQL public-HTTP smoke, select a fresh project and free port:

```sh
COMPOSE_PROJECT_NAME=backend-postgres-qa BACKEND_PORT=13001 npm run test:products:postgres
```

The helper itself exports `COMPOSE_DISABLE_ENV_FILE=1`, forces `compose.yaml`, creates product/order/distribution fixture data, and leaves its project resources—including the named PostgreSQL volume—intact. It cannot consume a Compose override file. Record its project and port; the operator, not the helper, owns later project-only cleanup. For the example project above, stop only its containers and network while retaining the fixture volume:

```sh
COMPOSE_DISABLE_ENV_FILE=1 docker compose -p backend-postgres-qa -f compose.yaml down --remove-orphans
```

If you changed the helper project or port, use your recorded project name and reapply its recorded `BACKEND_PORT` for cleanup instead. Do not add `-v` or run global prune commands. See [test evidence](test-evidence.md) for what each check proves and excludes.

Before a pull request, run and retain results for applicable unit, functional, and integration checks. A health probe or a previous run is not a waiver for that gate.

## Failures and safe cleanup

First inspect resolved configuration, project-owned status, and bounded logs:

```sh
COMPOSE_DISABLE_ENV_FILE=1 docker compose -p backend-local-qa -f compose.yaml config --quiet
COMPOSE_DISABLE_ENV_FILE=1 docker compose -p backend-local-qa -f compose.yaml ps
COMPOSE_DISABLE_ENV_FILE=1 docker compose -p backend-local-qa -f compose.yaml logs --no-color --tail 80 backend postgres
```

If a port is occupied, choose another supported host-port environment variable; do not stop another project. On an authentication denial, stop and ask the operator to authenticate manually—never read, provide, or automate credentials, Docker configuration, or `.env` content. If Docker reports address-pool exhaustion, do not prune, delete foreign networks, change daemon settings, prescribe a host-specific subnet, or blindly retry; escalate the limit to the operator.

When you are finished, stop only the named project you started. This does not delete its volume or fixture data. For an overridden sibling group, repeat the same project name and all three port variables used at startup:

```sh
COMPOSE_DISABLE_ENV_FILE=1 docker compose -p backend-local-qa -f compose.yaml down --remove-orphans
COMPOSE_DISABLE_ENV_FILE=1 docker compose -p three-repos-local -f compose.stack.yaml down --remove-orphans
COMPOSE_DISABLE_ENV_FILE=1 BACKEND_PORT=13001 FRONTEND_PORT=14201 AI_SERVICE_PORT=18001 docker compose -p three-repos-feature -f compose.stack.yaml down --remove-orphans
```
