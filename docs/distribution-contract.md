# Distribution contract

A distribution tracks one existing order. It has only these persisted fields:

```ts
Distribution { id, orderId, status }
```

`id` is server-generated UUID. `orderId` is a required UUID referencing an existing order through a PostgreSQL foreign key. `status` is one of `pending`, `in_transit`, or `delivered`.

## Routes

| Method | Route | Request | Response |
| --- | --- | --- | --- |
| `POST` | `/api/distributions` | `{ "orderId": UUID }` | `201` with a pending distribution |
| `GET` | `/api/distributions` | — | `200` with `{ "distributions": Distribution[] }` |
| `GET` | `/api/distributions/:id` | — | `200` with the distribution |
| `PATCH` | `/api/distributions/:id` | `{ "status": DistributionStatus }` | `200` with the updated distribution |

Creation always assigns `pending`. Status may only move forward: `pending` to `in_transit`, then `in_transit` to `delivered`. Same-state, backward, and skipped transitions are rejected.

Malformed JSON; missing, unsupported, or invalid request fields; non-UUID identifiers; invalid statuses; and invalid transitions return `400`. Missing orders and distributions return `404` using the NestJS default error envelope.

The API intentionally excludes addresses, carriers, tracking codes, locations, dates, recipients, routes, costs, stock, payments, and deletion.
