# Existing API validation and error contract

This document records only the observable rejection behavior of the currently
implemented health, product, order, and distribution operations. It does not
add an endpoint, a field, a business rule, or an AI/inventory contract.

## Quick reference

| Operation | Rejected input or condition | Observable result | Traceability |
| --- | --- | --- | --- |
| `GET /health` | PostgreSQL is not ready | `503` with `{ "status": "unavailable" }` | [`AppController`](../src/app.controller.ts), [`health.e2e-spec.ts`](../test/health.e2e-spec.ts) |
| `POST /api/products` | Invalid body (below) | `400` | [`ProductsController`](../src/products/products.controller.ts), [`products.e2e-spec.ts`](../test/products.e2e-spec.ts) |
| `GET` or `PATCH /api/products/:id` | Non-UUID `:id` | `400` | [`ProductsController`](../src/products/products.controller.ts), [`products.e2e-spec.ts`](../test/products.e2e-spec.ts) |
| `GET` or `PATCH /api/products/:id` | Well-formed UUID not found | `404` | [`ProductsController`](../src/products/products.controller.ts), [`products.e2e-spec.ts`](../test/products.e2e-spec.ts) |
| `POST /api/orders` | Invalid body (below) | `400` | [`OrdersController`](../src/orders/orders.controller.ts), [`orders.e2e-spec.ts`](../test/orders.e2e-spec.ts) |
| `POST /api/orders` | Well-formed `productId` not found | `404` | [`OrdersController`](../src/orders/orders.controller.ts), [`orders.e2e-spec.ts`](../test/orders.e2e-spec.ts) |
| `GET /api/orders/:id` | Non-UUID `:id` / UUID not found | `400` / `404` | [`OrdersController`](../src/orders/orders.controller.ts), [`orders.e2e-spec.ts`](../test/orders.e2e-spec.ts) |
| `POST /api/distributions` | Invalid body (below) | `400` | [`DistributionsController`](../src/distributions/distributions.controller.ts), [`distributions.e2e-spec.ts`](../test/distributions.e2e-spec.ts) |
| `POST /api/distributions` | Well-formed `orderId` not found | `404` | [`DistributionsController`](../src/distributions/distributions.controller.ts), [`distributions.e2e-spec.ts`](../test/distributions.e2e-spec.ts) |
| `GET` or `PATCH /api/distributions/:id` | Non-UUID `:id` / UUID not found | `400` / `404` | [`DistributionsController`](../src/distributions/distributions.controller.ts), [`distributions.e2e-spec.ts`](../test/distributions.e2e-spec.ts) |
| `PATCH /api/distributions/:id` | Invalid body or non-forward status transition | `400` | [`DistributionsController`](../src/distributions/distributions.controller.ts), [`distributions.e2e-spec.ts`](../test/distributions.e2e-spec.ts) |

The implemented route inventory is exactly the operations above plus collection
`GET` routes for products, orders, and distributions. Product supports `POST`,
`GET`, and `PATCH`; order supports only `POST` and `GET`; distribution supports
`POST`, `GET`, and `PATCH`. In particular, orders have no status or update
operation; status transitions belong only to distributions.

## Request validation

| Resource and operation | Rejected request shape or value |
| --- | --- |
| Product create | A non-object or array; no fields; a missing `name` or `category`; any field other than `name` and `category`; non-string values; blank values after trimming; `name` longer than 160 Unicode code points; or `category` longer than 80 Unicode code points. |
| Product update | A non-object or array; no fields; unsupported fields; or supplied `name`/`category` values that are non-string, blank after trimming, or exceed their respective limits. |
| Order create | A non-object or array; a body other than exactly `productId` and `quantity`; a non-string or non-UUID `productId`; or a `quantity` that is not an integer from 1 through 2,147,483,647. |
| Distribution create | A non-object or array; a body other than exactly `orderId`; or a non-string or non-UUID `orderId`. |
| Distribution update | A non-object or array; a body other than exactly `status`; a status other than `pending`, `in_transit`, or `delivered`; or a same-state, backward, or skipped transition. Only `pending` → `in_transit` → `delivered` is accepted. |

For every resource identifier in the table above, a UUID must match the
controller's UUID pattern. A syntactically valid UUID can still produce `404`
when the corresponding resource does not exist.

## Observable error bodies

For controller-level validation and missing-resource cases, the product and
distribution HTTP tests assert these exact Nest responses:

```json
{ "message": "Bad Request", "statusCode": 400 }
```

```json
{ "message": "Not Found", "statusCode": 404 }
```

The order controller raises the same Nest exception classes, while its HTTP
tests assert the statuses rather than an exact body. This document therefore
records no stronger order-body guarantee than the observed `400` or `404`.

Malformed JSON is rejected by the HTTP JSON parser before a controller receives
a body. The product test checks that its `400` response text contains
`"statusCode":400`; the order and distribution tests check its `400` status.
No generic exact parser-error envelope is asserted here because the available
tests do not establish one.

## Rejected-write and evidence limits

The HTTP tests use an in-memory `DatabaseService` replacement. They demonstrate
that the exercised rejected product and distribution writes leave their mocked
collections unchanged; product tests also show rejected creates do not consume
the next observable identifier, and distribution tests do so for the tested
rejections. Order tests show rejected creates leave the mocked order collection
empty. These are the documented no-persistence invariants for the tested
requests, not proof of real PostgreSQL transaction behavior or exhaustive
concurrency behavior.

The controllers and tests are local traceability evidence, not a claim that the
tests ran for this documentation change. For mocked versus real PostgreSQL
scope, see the [technical contracts index](technical-contracts.md) and the
[test evidence guide](test-evidence.md).

## Explicitly pending areas

Inventory has no executable contract in this route inventory. AI/recommendation
request, response, error, transport, timeout, and endpoint decisions are
**PENDING**; see the [AI service boundary](ai-service-contract.md). Neither
pending area defines routes, validation rules, or error bodies in this document.
