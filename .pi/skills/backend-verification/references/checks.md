# Backend verification checks

Use the current [CI workflow](../../../../.github/workflows/ci.yml) and [public project rules](../../../../README.md) as the authority; honor active AGENTS instructions when provided. These commands are templates for an authorized verification run; replace neither them nor observed output with a claim.

## CI-aligned static checks

Run focused behavior tests before this sequence when an issue changes behavior. `docker` is a local verification prerequisite. The Compose-contract commands also require host `python3`; GitHub's CI runner provides it. Check availability locally and report an unavailable contract test without installing tooling or claiming it passed. The main container check remains host Node/Python-free and runs lint, typecheck, Jest HTTP tests, and the Nest build:

```sh
if ! command -v docker >/dev/null 2>&1; then
  printf '%s\n' 'Docker CLI unavailable: Compose configuration and container checks not run.' >&2
else
  COMPOSE_DISABLE_ENV_FILE=1 docker compose -f compose.yaml config --quiet
  if command -v python3 >/dev/null 2>&1; then
    python3 -m unittest tests/test_compose_contract.py
    python3 -m unittest tests/test_stack_compose_contract.py
  else
    printf '%s\n' 'Compose contract tests unavailable: python3 is not installed; not run.' >&2
  fi
  COMPOSE_DISABLE_ENV_FILE=1 docker compose -f compose.yaml run --build --rm --no-deps backend-check
fi
```

The public patterns are [health tests](../../../../test/health.e2e-spec.ts), [product tests](../../../../test/products.e2e-spec.ts), and [distribution tests](../../../../test/distributions.e2e-spec.ts). Rejection tests assert public HTTP status/body plus an unchanged public collection or observable next identifier; do not use internal maps as the proof. A mocked `Pool` test is unit evidence, not a real PostgreSQL smoke.

## Isolated runtime and readiness recovery

Only run this against a new project created by this run. Choose an ephemeral loopback port, obtain the actual mapping, and retain the project unless the user instructs cleanup:

```sh
set -eu
PROJECT="backend-issue-$$"
export PROJECT BACKEND_PORT=0
test -z "$(docker ps -aq --filter "label=com.docker.compose.project=$PROJECT")"
COMPOSE_DISABLE_ENV_FILE=1 docker compose -p "$PROJECT" -f compose.yaml up --build --wait --wait-timeout 180 backend
PG_ID="$(COMPOSE_DISABLE_ENV_FILE=1 docker compose -p "$PROJECT" -f compose.yaml ps -q postgres)"
test -n "$PG_ID"
test "$(docker inspect -f '{{ index .Config.Labels "com.docker.compose.project" }}' "$PG_ID")" = "$PROJECT"
ADDRESS="$(COMPOSE_DISABLE_ENV_FILE=1 docker compose -p "$PROJECT" -f compose.yaml port backend 3000)"
URL="http://$ADDRESS"
response="$(curl --max-time 15 --silent --show-error --write-out '\n%{http_code}' "$URL/health")"
test "$response" = "$(printf '{"status":"ok"}\n200')"
printf 'runtime URL: %s\n' "$URL"
```

For an issue that affects readiness, install recovery before stopping only that proven task-owned PostgreSQL container. Do not use polling loops or stop shared services:

```sh
restore_postgres() {
  COMPOSE_DISABLE_ENV_FILE=1 docker compose -p "$PROJECT" -f compose.yaml up --wait --wait-timeout 180 postgres
}
trap restore_postgres EXIT
trap 'exit 130' INT
trap 'exit 143' TERM
COMPOSE_DISABLE_ENV_FILE=1 docker compose -p "$PROJECT" -f compose.yaml stop -t 10 postgres
response="$(curl --max-time 15 --silent --show-error --write-out '\n%{http_code}' "$URL/health")"
test "$response" = "$(printf '{"status":"unavailable"}\n503')"
restore_postgres
response="$(curl --max-time 15 --silent --show-error --write-out '\n%{http_code}' "$URL/health")"
test "$response" = "$(printf '{"status":"ok"}\n200')"
trap - EXIT INT TERM
```

The expected `503` body is exactly `{"status":"unavailable"}` and must contain no connection details. This proves this bounded readiness path, not all failure modes. For real persistence coverage, use or extend the public API smoke pattern in [the existing PostgreSQL script](../../../../scripts/verify-products-postgres.sh); record that it used real PostgreSQL. If explicitly instructed to clean up, run the scoped project command only, never volume deletion:

```sh
COMPOSE_DISABLE_ENV_FILE=1 docker compose -p "$PROJECT" -f compose.yaml down --remove-orphans
```

On build, registry, or runtime failure, capture the exact command and error. Do not inspect stored credentials or recommend changing Docker authentication; request an authorized safe remedy.
