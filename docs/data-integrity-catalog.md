# Data integrity catalog

## Scope and provenance

This catalog records only the current runtime PostgreSQL DDL for `products`,
`orders`, and `distributions`. It is a traceability aid, not an approved
business-data model or a migration record.

- **DDL source:** [`DatabaseService`](../src/database/database.service.ts),
  `createSchema()` (`CREATE TABLE IF NOT EXISTS`).
- **Public contracts:** [products](product-contract.md),
  [orders](order-contract.md), and [distributions](distribution-contract.md).
- **Relationship snapshot:** [current-state ER model](data-model-er.md).
- **Evidence guide:** [test evidence](test-evidence.md).

The runtime has no versioned migration mechanism. Inventory is absent: there is
no inventory table, key, relationship, fixture, seed data, or approved rule to
catalog here. The DDL also has no one-to-one constraint from orders to
distributions and no DDL history rule for distribution status changes.

## Fixture vocabulary for planned migration verification

These reproducible values are a **plan**, not records known to exist today:

| Fixture | Fixed value |
| --- | --- |
| Product | `id=11111111-1111-4111-8111-111111111111`, `name=Notebook`, `category=Stationery` |
| Order | `id=22222222-2222-4222-8222-222222222222`, product fixture ID, `quantity=2` |
| Distribution | `id=33333333-3333-4333-8333-333333333333`, order fixture ID, `status=pending` |
| Missing parent | `00000000-0000-4000-8000-000000000000` |

## Constraint catalog

### `products`

| Runtime constraint | Known-valid fixture | Specific negative case to reject | Enforcement and current evidence/limit |
| --- | --- | --- | --- |
| `id UUID PRIMARY KEY` (unique and `NOT NULL` through PK) | Product fixture UUID | A second row using `11111111-1111-4111-8111-111111111111`, `NULL`, or `not-a-uuid` | DB enforces UUID type, non-null PK, and uniqueness. The API generates IDs with `randomUUID()`; it does not accept client IDs, so duplicate-PK SQL is not currently a public HTTP case. |
| `name VARCHAR(160) NOT NULL` | `Notebook` | `NULL` or a value exceeding `VARCHAR(160)` | DB enforces type width and non-null. API requires a string and rejects missing/non-string values before persistence. |
| `CHECK (char_length(btrim(name)) BETWEEN 1 AND 160)` | `Notebook` | `'   '` after trimming, or a trimmed 161-character name | DB independently checks trimmed length. API trims and measures Unicode code points before persistence; PostgreSQL `char_length` semantics are not proven equivalent by the mocked HTTP tests. |
| `category VARCHAR(80) NOT NULL` | `Stationery` | `NULL` or a value exceeding `VARCHAR(80)` | DB enforces type width and non-null. API requires a string before persistence. |
| `CHECK (char_length(btrim(category)) BETWEEN 1 AND 80)` | `Stationery` | `'   '` after trimming, or a trimmed 81-character category | DB independently checks trimmed length. API trims and measures Unicode code points before persistence; direct SQL rejection has not been recorded. |

### `orders`

| Runtime constraint | Known-valid fixture | Specific negative case to reject | Enforcement and current evidence/limit |
| --- | --- | --- | --- |
| `id UUID PRIMARY KEY` (unique and `NOT NULL` through PK) | Order fixture UUID | A second row using `22222222-2222-4222-8222-222222222222`, `NULL`, or `not-a-uuid` | DB enforces UUID type, non-null PK, and uniqueness. API-generated IDs make this a SQL-level, not current public HTTP, negative case. |
| `product_id UUID NOT NULL REFERENCES products(id)` | Order fixture references product fixture ID | Missing-parent UUID `00000000-0000-4000-8000-000000000000`, `NULL`, or `not-a-uuid` | DB is the FK backstop. API validates UUID syntax and looks up the product, returning public `400` or `404` before insertion; that does not prove a forced SQL FK failure or a race. |
| `quantity INTEGER NOT NULL CHECK (quantity > 0)` | `2` | `0`, `-1`, `NULL`, unparseable integer text such as `two`, or `2147483648` | DB enforces integer storage, non-null, and positivity. API additionally requires a positive integer no greater than `2,147,483,647` before persistence. |

### `distributions`

| Runtime constraint | Known-valid fixture | Specific negative case to reject | Enforcement and current evidence/limit |
| --- | --- | --- | --- |
| `id UUID PRIMARY KEY` (unique and `NOT NULL` through PK) | Distribution fixture UUID | A second row using `33333333-3333-4333-8333-333333333333`, `NULL`, or `not-a-uuid` | DB enforces UUID type, non-null PK, and uniqueness. The server generates this ID, so duplicate-PK SQL is not a current public HTTP case. |
| `order_id UUID NOT NULL REFERENCES orders(id)` | Distribution fixture references order fixture ID | Missing-parent UUID `00000000-0000-4000-8000-000000000000`, `NULL`, or `not-a-uuid` | DB is the FK backstop. API checks UUID syntax and order existence first; public `400`/`404` before persistence does not prove a forced SQL failure or a race. |
| `status VARCHAR(20) NOT NULL CHECK (status IN ('pending', 'in_transit', 'delivered'))` | `pending` | `NULL`, `lost`, or any status outside the three values | DB enforces non-null and membership only. API creates `pending` and validates status request fields. |

## API rules that are not DDL rules

The API rejects malformed or unsupported request fields, validates UUID format,
and applies Unicode code-point limits to product strings. It also requires
forward distribution transitions only: `pending` → `in_transit` → `delivered`.
The guarded update SQL helps apply that current-state rule, but DDL has no
forward-history constraint. Neither DDL nor the API declares a one-to-one
order-to-distribution rule; the ER cardinality is one order to zero or many
distributions.

A public `400` or `404` that occurs before persistence proves the public
validation path and its unchanged public collection in its test double. It
does not prove that PostgreSQL rejected deliberately forced SQL, prove a
concurrent association race, or establish SQLSTATE/error translation. No `409`
behavior is documented or claimed.

## Existing evidence and limits

Committed endpoint tests cover public request validation, UUID-format rejection,
unknown-parent `404`, and forward-transition outcomes using a replacement
`DatabaseService`: [`test/products.e2e-spec.ts`](../test/products.e2e-spec.ts),
[`test/orders.e2e-spec.ts`](../test/orders.e2e-spec.ts), and
[`test/distributions.e2e-spec.ts`](../test/distributions.e2e-spec.ts). They are
not real PostgreSQL constraint-injection tests.

The existing real-PostgreSQL smoke, `npm run test:products:postgres`, follows a
valid product → order → distribution path and reads those records through HTTP;
it also updates the product and moves the distribution to `in_transit`. Its
committed script is [`scripts/verify-products-postgres.sh`](../scripts/verify-products-postgres.sh).
It also checks a blank product name (`400`), an absent product reference (`404`),
and a skipped distribution transition (`400`), comparing all three public
collections and their derived counts before and after each rejection.
These real-backend checks do not establish the catalog's SQL-level negative
fixtures, all transitions, fixed fixture IDs, or deliberately forced SQL failures.

## Future migration verification plan (not executed)

After an approved migration mechanism exists, apply the approved migration in
an isolated, rebuildable test database. Use the fixed fixture values above,
then verify the valid product/order/distribution associations, each catalogued
negative case, and that no invalid row remains stored after a rejection.

Capture the exact command, exit code, stdout, stderr, database/version
identifier, known expected values, and migration version. This is a future
verification plan only: it names neither a runner nor future table names, and
does not assert seed-data availability, business approval, completed issue #48,
or versioned migrations today.

## Acceptance mapping

| Spec | Catalog outcome |
| --- | --- |
| S1 | Bounded to the assigned parallel documentation cycle and current runtime evidence. |
| S2 | Traces constraints and integrity limits to implemented capabilities and future known-data verification. |
| S3 | Pairs every current DDL constraint with a valid fixture and a concrete rejected case. |
| S4 | Plans reproducible known-value migration checks without assuming migration commands or future table names. |
