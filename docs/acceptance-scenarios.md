# Technical acceptance scenarios — RF-01–03

## Scope and authority

The human explicitly selected **“Use #62 + #66 with technical-only approval”** for this cycle. The [decision and exact selected scope](../odd/tasks/issue-66-acceptance-scenarios.md) authorize scenarios for the existing product, order and distribution contracts only. This approves the technical scenario scope, **not implementation results, business rules, commercial/logistics validation or academic acceptance**.

The [requirements register](requirements-register.md) still records pending business validation. These scenarios neither resolve D-01–D-07 nor approve inventory, pricing, stock, customers, payments, logistics fields, IA/BI, permissions or new APIs. They are expected outcomes for issue #66, not a signed acceptance report or an exhaustive test catalog. The [future execution evidence matrix](scenario-evidence-matrix.md) keeps each scenario pending until a reproducible run records its evidence; it does not approve technical, business, or academic acceptance.

## Isolated preconditions and observables

- Use an isolated, task-owned Compose project and fresh synthetic test data, following [test evidence](test-evidence.md). Never run mutation scenarios against a business dataset or another developer's service.
- PostgreSQL and the backend must be ready; `GET /health` returns HTTP `200` and exactly `{"status":"ok"}`. Use the actual mapped loopback URL, not an assumed port.
- Each scenario below declares its own precondition. Run dependent success cases in table order; independent repetitions require a fresh owned dataset, not global cleanup.
- `P`, `O` and `D` are actual responses from successful product, order and distribution creation. Capture server-generated UUIDs; do not substitute invented identifiers for successful records.
- Before every rejected mutation, snapshot the complete JSON from `GET /api/products`, `GET /api/orders` and `GET /api/distributions`, and each collection's length. After rejection, all three bodies and lengths must be identical. A failed operation is never counted as a successful write.
- Errors below use the existing NestJS envelope: `400` with exactly `{"message":"Bad Request","statusCode":400}`; `404` with exactly `{"message":"Not Found","statusCode":404}`. No new error convention is introduced.

## RF-01 — Technical product catalog

Contract: [product contract](product-contract.md). Existing HTTP artifact: [products suite](../test/products.e2e-spec.ts).

| ID | Precondition | Action | Observable expected outcome |
| --- | --- | --- | --- |
| P01 | Ready isolated dataset; synthetic name/category are within 1–160/1–80 characters after trimming. | `POST /api/products` with `{"name":" Product ","category":" Category "}`; capture P, then list and get P. | POST `201`, exactly the resource fields `id`, `name`, `category`; UUID id, `name="Product"`, `category="Category"`. GET-by-id `200` equals P and GET-list `200` includes P under `products`. |
| P02 | P01 product exists; retain its id and category. | `PATCH /api/products/:P.id` with `{"name":" Updated "}`, then get and list. | PATCH `200`; name becomes `Updated`, id/category unchanged. Both GET results contain that same updated resource. No SKU, price or stock behavior is inferred. |
| P03 | Ready dataset; retain all three public collection snapshots/counts. | `POST /api/products` with `{"name":" ","category":"Category"}`. | Exact `400` envelope above; all collection bodies/counts unchanged. A rejected blank name must not create a product or affect orders/distributions. |

## RF-02 — Technical product requests

Contract: [order contract](order-contract.md). Existing HTTP artifact: [orders suite](../test/orders.e2e-spec.ts).

| ID | Precondition | Action | Observable expected outcome |
| --- | --- | --- | --- |
| O01 | P from P01/P02 exists; quantity `2` is a supported integer. | `POST /api/orders` with `{"productId":P.id,"quantity":2}`; capture O, then get and list O. | POST `201` with only UUID `id`, the same `productId` and integer `quantity=2`; GET-by-id `200` equals O, GET-list `200` includes O under `orders`. No payment, reservation or order-status workflow is implied. |
| O02 | A syntactically valid product UUID is confirmed absent from the isolated product list; retain all collection snapshots/counts. | `POST /api/orders` for that absent product with `quantity=1`. | Exact `404` envelope; all collection bodies/counts unchanged. No order is persisted. |
| O03 | P exists; retain all collection snapshots/counts. | `POST /api/orders` with `{"productId":P.id,"quantity":0}`. | Exact `400` envelope; all collection bodies/counts unchanged. No rounding, coercion or zero-quantity order is accepted. |

## RF-03 — Technical distribution state sequence

Contract: [distribution contract](distribution-contract.md). Existing HTTP artifact: [distributions suite](../test/distributions.e2e-spec.ts).

| ID | Precondition | Action | Observable expected outcome |
| --- | --- | --- | --- |
| D01 | O01 order exists. | `POST /api/distributions` with `{"orderId":O.id}`; capture D, then get and list D. | POST `201` with only UUID `id`, `orderId=O.id`, `status="pending"`; GET-by-id `200` equals D and GET-list `200` includes D under `distributions`. |
| D02 | D is `pending`; retain all collection snapshots/counts. | `PATCH /api/distributions/:D.id` with `{"status":"delivered"}`. | Exact `400` envelope; all collection bodies/counts unchanged. Skipping `in_transit` is rejected. |
| D03 | D remains `pending` after D02. | PATCH D with `{"status":"in_transit"}`, then get and list D. | PATCH `200`; only status becomes `in_transit`, id/orderId unchanged; both GET results contain that resource. |
| D04 | D is `in_transit`. | PATCH D with `{"status":"delivered"}`, then get and list D. | PATCH `200`; only status becomes `delivered`, id/orderId unchanged; both GET results contain that resource. |
| D05 | D is `delivered`; retain all collection snapshots/counts. | PATCH D with `{"status":"pending"}`. | Exact `400` envelope; all collection bodies/counts unchanged. Backward transition rejected. |
| D06 | D remains `delivered`; retain all collection snapshots/counts. | PATCH D with `{"status":"delivered"}` again. | Exact `400` envelope; all collection bodies/counts unchanged. Same-state transition rejected. |

## Evidence and limits

For each executed scenario retain its ID, revision, isolated project/actual URL, synthetic precondition, request, status/body, read-back and rejection snapshots/counts, plus the command's exit result. Do not mark a scenario passed from this document alone. Existing HTTP artifacts replace the database provider; they do not establish real PostgreSQL persistence by themselves.

The [real PostgreSQL smoke and evidence limits](test-evidence.md) supply a separate public persistence path for product/order/distribution and three controlled rejection cases. They are not proof of every scenario above, concurrency, restart durability, business process or external acceptance. Current run receipts belong in the task log, not in fabricated signoff fields here.
