# Order contract

## Scope

An order records one requested catalog product. It is intentionally limited to product requests and does not model customer, address, status, payment, supplier, fulfillment, distribution, inventory reservation, price, SKU, or tax information.

## Order resource

```json
{
  "id": "1a18d6af-2ed4-4fed-9c93-b9dcec9ec8df",
  "productId": "5f8c5d0a-0f0d-4a35-a151-640a2dc1e90e",
  "quantity": 2
}
```

| Field | Type | Rules |
| --- | --- | --- |
| `id` | UUID | Server-generated and immutable. |
| `productId` | UUID | Required existing catalog product. |
| `quantity` | integer | Required positive integer from 1 through 2,147,483,647. |

Orders persist with a PostgreSQL foreign key to `products(id)`.

## HTTP operations

| Operation | Route | Success |
| --- | --- | --- |
| Create | `POST /api/orders` | `201` and the persisted order. |
| List | `GET /api/orders` | `200` and `{ "orders": Order[] }`. |
| Get | `GET /api/orders/:id` | `200` and the order. |

There are intentionally no update or delete operations.

## Error behavior

- Invalid JSON input, missing or unsupported fields, non-UUID identifiers, and quantities outside the supported integer range return `400` and do not persist an order.
- An absent catalog product or order returns `404`.
- Error responses use the NestJS default error envelope.
