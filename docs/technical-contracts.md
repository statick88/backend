# Technical contracts index

This index traces observed backend contracts to their public operations and test
artifacts. It is implementation evidence, not an approval of new business
semantics, API fields, or integration work.

## API contracts and evidence

| Contract | Consumer-facing public operation | Test artifact | Evidence scope |
| --- | --- | --- | --- |
| [Product](product-contract.md) | `POST`, `GET`, and `PATCH` under `/api/products` | [`test/products.e2e-spec.ts`](../test/products.e2e-spec.ts) | HTTP tests use an in-memory `DatabaseService` replacement; they cover documented product behavior, not PostgreSQL persistence. |
| [Order](order-contract.md) | `POST` and `GET` under `/api/orders` | [`test/orders.e2e-spec.ts`](../test/orders.e2e-spec.ts) | HTTP tests use an in-memory `DatabaseService` replacement; they cover documented order behavior, not PostgreSQL persistence. |
| [Distribution](distribution-contract.md) | `POST`, `GET`, and `PATCH` under `/api/distributions` | [`test/distributions.e2e-spec.ts`](../test/distributions.e2e-spec.ts) | HTTP tests use an in-memory `DatabaseService` replacement; they cover documented distribution behavior, not PostgreSQL persistence. |
| [Health](../README.md#backend-development-baseline) | `GET /health` | [`test/health.e2e-spec.ts`](../test/health.e2e-spec.ts) | The test replaces the database provider and covers ready/unavailable HTTP responses, not a live connection. |
| [Validation and error contract](api-validation-error-contract.md) | Existing health, product, order, and distribution rejection paths only | [`test/health.e2e-spec.ts`](../test/health.e2e-spec.ts), [`test/products.e2e-spec.ts`](../test/products.e2e-spec.ts), [`test/orders.e2e-spec.ts`](../test/orders.e2e-spec.ts), [`test/distributions.e2e-spec.ts`](../test/distributions.e2e-spec.ts) | Records observed statuses, asserted bodies where available, parser limits, and mock-only no-persistence evidence; it adds no operation or pending inventory/AI contract. |

The API contracts define the public resource fields, operations, and rejection
boundaries. The test files are the current behavior-level artifacts; this index
does not record that they ran for this documentation change.

## ER model, runtime DDL, and database evidence

The [ER model](data-model-er.md) is a current-state snapshot. Its tables and
constraints originate in [`DatabaseService`](../src/database/database.service.ts),
which creates `products`, `orders`, and `distributions` at runtime with
`CREATE TABLE IF NOT EXISTS`. There is no versioned migration artifact.

| ER/model item | Runtime DDL evidence | Mocked test evidence | Real PostgreSQL evidence |
| --- | --- | --- | --- |
| Product fields and trimmed-length constraints | [`DatabaseService`](../src/database/database.service.ts) creates `products`. | [`test/products.e2e-spec.ts`](../test/products.e2e-spec.ts) substitutes the database service. | [`scripts/verify-products-postgres.sh`](../scripts/verify-products-postgres.sh) creates, updates, and reads a product through HTTP. |
| Product-to-order foreign key and positive quantity | [`DatabaseService`](../src/database/database.service.ts) creates `orders` with `product_id` and `quantity` constraints. | [`test/orders.e2e-spec.ts`](../test/orders.e2e-spec.ts) substitutes the database service. | [`scripts/verify-products-postgres.sh`](../scripts/verify-products-postgres.sh) creates and reads an order after its product. |
| Order-to-distribution foreign key and status values | [`DatabaseService`](../src/database/database.service.ts) creates `distributions` with `order_id` and status constraints. | [`test/distributions.e2e-spec.ts`](../test/distributions.e2e-spec.ts) substitutes the database service. | [`scripts/verify-products-postgres.sh`](../scripts/verify-products-postgres.sh) creates, updates, and reads a distribution. |
| Schema-initialization readiness | [`DatabaseService`](../src/database/database.service.ts) initializes the same runtime DDL before readiness. | [`test/database.service.spec.ts`](../test/database.service.spec.ts) mocks `pg.Pool` failure cases. | The PostgreSQL smoke probes ready health after startup; initialization-failure injection against a real database is **PENDING**. |

The PostgreSQL script is a smoke path, not proof of exhaustive rejection,
restart durability, outage recovery, or cross-service integration. It prints a
final success line and does not provide record identifiers or a full HTTP
transcript.

## AI integration gap register

The [AI service boundary](ai-service-contract.md) is an explicit **PENDING**
gap register, not an executable contract or implemented integration. No local
approved executable request, response, error, transport, timeout, endpoint, or
test artifact is available to trace. Planned consumers remain pending until an approved public
operation and corresponding artifact exist.

| Area | Status | Traceable source | Evidence artifact |
| --- | --- | --- | --- |
| Request, response, errors, unavailability, consumer, transport, and timeout | **PENDING** | [AI service boundary](ai-service-contract.md) | **PENDING:** no executable contract or test. |

## Verification procedure and limits

Use the [test evidence guide](test-evidence.md) for the current configured
checks, real-PostgreSQL smoke procedure, required retained evidence, and the
mock-versus-real database limits. The [CI workflow](../.github/workflows/ci.yml)
is the current configured command authority. This index adds no command,
execution result, approval claim, or issue-closure claim.

## Traceability status

- API, ER/runtime-DDL, mocked tests, and the real-PostgreSQL smoke are linked
  only to existing local artifacts.
- AI integration is **PENDING** rather than treated as completed evidence.
- Missing evidence remains explicitly pending; it is not inferred from a
  requirement, planned consumer, or passing artifact in another scope.
