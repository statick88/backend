# Partial/current-state ER model — not an approved contract

This is a technical snapshot of the runtime PostgreSQL DDL for products, orders, and distributions. It documents implementation evidence only; it does not approve business semantics or complete issue #48.

## Scope and evidence

- **Included:** the three tables created at runtime in [`DatabaseService`](../src/database/database.service.ts), plus the public [product](product-contract.md), [order](order-contract.md), and [distribution](distribution-contract.md) contracts.
- **Excluded:** inventory and every inventory/stock table, key, migration, or business rule. No such persistence model is implemented here.
- **DDL lifecycle:** the application creates these tables with `CREATE TABLE IF NOT EXISTS`; versioned migrations are not present.

## Implemented ER

```mermaid
erDiagram
    PRODUCTS ||--o{ ORDERS : "products.id -> orders.product_id"
    ORDERS ||--o{ DISTRIBUTIONS : "orders.id -> distributions.order_id"

    PRODUCTS {
        UUID id PK
        VARCHAR_160 name
        VARCHAR_80 category
    }
    ORDERS {
        UUID id PK
        UUID product_id FK
        INTEGER quantity
    }
    DISTRIBUTIONS {
        UUID id PK
        UUID order_id FK
        VARCHAR_20 status
    }
```

`||--o{` denotes one parent record to zero or many child records. The runtime DDL has no uniqueness constraint that limits an order to one distribution, and it has no inventory relationship.

## Runtime table fields and constraints

| Table | Field | Runtime DDL type | Key / nullability | Constraint implemented in runtime DDL |
| --- | --- | --- | --- | --- |
| `products` | `id` | `UUID` | PK; `NOT NULL` through PK | Server code supplies a UUID; DDL does not declare a default. |
| `products` | `name` | `VARCHAR(160)` | `NOT NULL` | `char_length(btrim(name)) BETWEEN 1 AND 160`. |
| `products` | `category` | `VARCHAR(80)` | `NOT NULL` | `char_length(btrim(category)) BETWEEN 1 AND 80`. |
| `orders` | `id` | `UUID` | PK; `NOT NULL` through PK | Server code supplies a UUID; DDL does not declare a default. |
| `orders` | `product_id` | `UUID` | FK; `NOT NULL` | `REFERENCES products(id)`. |
| `orders` | `quantity` | `INTEGER` | `NOT NULL` | `quantity > 0`. |
| `distributions` | `id` | `UUID` | PK; `NOT NULL` through PK | Server code supplies a UUID; DDL does not declare a default. |
| `distributions` | `order_id` | `UUID` | FK; `NOT NULL` | `REFERENCES orders(id)`. |
| `distributions` | `status` | `VARCHAR(20)` | `NOT NULL` | `status IN ('pending', 'in_transit', 'delivered')`. |

The API trims `name` and `category` before persistence and rejects values outside the stated limits; the DDL independently checks trimmed length. Order input accepts positive integers up to `2,147,483,647`; the DDL itself enforces only positive `INTEGER`. Distribution creation writes `pending`; forward transitions are enforced by application update logic, not by an additional DDL constraint.

## Referential constraints and observable limits

| Relationship | Implemented constraint | Cardinality shown | Not established by this artifact |
| --- | --- | --- | --- |
| Product → Order | `orders.product_id` references `products.id` | one product to zero-many orders | product deletion behavior; commercial order semantics. |
| Order → Distribution | `distributions.order_id` references `orders.id` | one order to zero-many distributions | a one-to-one shipment rule, routing, carrier, or fulfillment semantics. |

No foreign-key action (`ON DELETE`, `ON UPDATE`) is declared in the runtime DDL. The public routes expose no delete operation for these resources; that does not decide a business retention policy.

## Explicit limitations and open decisions

| Topic | Current state | Validation owner role |
| --- | --- | --- |
| Inventory / stock | Absent: no table, key, relationship, reservation, or stock rule is implemented. | Inventory and commercial decision authority |
| Product commercial data | SKU, price, supplier, tax, availability, and product lifecycle are absent. | Commercial decision authority |
| Order workflow | Customer, address, payment, cancellation, fulfillment, and order status are absent. | Commercial and operations decision authority |
| Distribution operations | Carrier, destination, tracking, dates, routes, costs, and exceptions are absent. | Logistics and dispatch decision authority |
| Schema governance | No versioned migration artifact is documented by this snapshot. | Technical data governance authority |

## Acceptance mapping for this partial deliverable

| Spec | Implemented portion | Still missing / not claimed |
| --- | --- | --- |
| S1 | Uses the supplied documentation and backend-workflow skills for this bounded task. | No approval or product decision is inferred. |
| S2 | Documents implemented product, order, and distribution entities and relationships. | Inventory is explicitly absent from implementation. |
| S3 | Shows implemented entities, PKs, FKs, constraints, and zero-many cardinalities. | The requested inventory model and any required keys/relations are missing. |
| S4 | Links each documented constraint to runtime DDL and existing public contracts. | It cannot establish keys or relationships for unimplemented inventory or unapproved operations. |

Issue #48 remains incomplete: this is not an approved data contract and does not authorize migrations, inventory design, or commercial rules.
