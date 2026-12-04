# Product catalog contract

## Scope

This contract defines the product catalog for the project. The catalog is deliberately separate from inventory, orders, and distribution.

## Product resource

```json
{
  "id": "1a18d6af-2ed4-4fed-9c93-b9dcec9ec8df",
  "name": "Example product",
  "category": "Example category"
}
```

| Field | Type | Rules |
| --- | --- | --- |
| `id` | UUID | Server-generated and immutable. |
| `name` | string | Required after trimming; 1–160 characters. |
| `category` | string | Required after trimming; 1–80 characters. |

The API does not include SKU, price, stock, suppliers, images, tax, availability, orders, or logistics.

## HTTP operations

| Operation | Route | Success |
| --- | --- | --- |
| Create | `POST /api/products` | `201` and the persisted product. |
| List | `GET /api/products` | `200` and `{ "products": Product[] }`. |
| Get | `GET /api/products/:id` | `200` and the product. |
| Update | `PATCH /api/products/:id` | `200` and the persisted product. |

`PATCH` requires at least one supported property. There is intentionally no delete operation.

## Error behavior

- Invalid JSON input, unsupported fields, blank values, values beyond their limits, or a non-UUID identifier return `400` and do not persist a change.
- An absent product returns `404`.
- Error responses use the NestJS default error envelope.
