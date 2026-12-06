# AI service boundary — Partial/current-state

> **Not an approved contract.** This is a gap register and planned boundary for issue 50,
> not an executable specification. There is no local approved AI contract or current
> backend–AI integration. The AI-service repository was not reviewed in this work.

## Scope

This partial artifact records missing decisions; it supplies no schema, payload,
endpoint, transport, status, or timeout.

## Current boundary

The planned architecture places NestJS at the boundary to a FastAPI recommendation
service, but marks their relation pending; it does not decide a provider, transport,
contract, or integration ([C4 containers](architecture/c4-containers.md)). The local
backend registers only health, product, order, and distribution controllers
([`src/app.module.ts`](../src/app.module.ts)); no recommendation route is implemented.

Issues [#23](https://github.com/statick88/backend/issues/23) and
[#57](https://github.com/statick88/backend/issues/57) are planned consumers of a
recommendations operation, not implemented routes or an approval of their inputs.

## AI contract gap register

| Area | Status | Source | Decision needed before a contract |
| --- | --- | --- | --- |
| Request | **PENDING** | [Requirements register](requirements-register.md#requisitos-funcionales-trazables), RF-04 mentions date and items. | Approve operation purpose, request fields, semantics, validation, and data source. |
| Response | **PENDING** | [Requirements register](requirements-register.md#requisitos-funcionales-trazables), RF-04 mentions `REVIEW` and an explanation. | Approve response fields, allowed values, meaning of `REVIEW`, and validation. |
| Errors | **PENDING** | [Requirements register](requirements-register.md#requisitos-no-funcionales-trazables), RNF-03 mentions `400`, `503`, and `502`. | Approve error categories, mapping, public representation, and rejected-request effects. |
| Unavailability | **PENDING** | RNF-03 and RNF-06 in the [requirements register](requirements-register.md#requisitos-no-funcionales-trazables). | Define detection, caller behavior, recovery, and observability. |
| Consumer | **PENDING** | Planned consumers: [#23](https://github.com/statick88/backend/issues/23) and [#57](https://github.com/statick88/backend/issues/57). | Approve the consuming recommendations operation and ownership. |
| Transport | **PENDING** | [C4 containers](architecture/c4-containers.md#decisiones-pendientes) leaves backend–IA transport undecided. | Select protocol, addressing, authentication, and versioning. |
| Timeout | **PENDING** | [Requirements register](requirements-register.md#requisitos-no-funcionales-trazables), RNF-06 mentions a configurable default of 5 seconds. | Approve configuration, enforcement point, and timeout outcome. |

The date/items, `REVIEW`, `400`, `503`, `502`, and 5-second mentions above are
**PENDING requirement references only**. They are not validated contract terms,
approved fields, payloads, routes, statuses, transport, or timeout behavior.

## Evidence boundary

- The current backend health behavior concerns PostgreSQL, not an AI dependency
  ([`src/app.controller.ts`](../src/app.controller.ts)).
- The requirements register leaves recommendation sources, model/rule, operational
  meaning of `REVIEW`, explanations, and evaluation open ([D-05](requirements-register.md#dudas-abiertas-y-responsable-de-validación)).
- Existing product, order, and distribution contracts do not establish an AI schema
  or recommendation exchange ([docs index](architecture/README.md)).

## Acceptance status

S3 remains unfulfilled: no approved request, response, error, or unavailability
fields can be named without inventing the contract. S4 remains unfulfilled: no
implemented recommendation operation exists for either planned consumer to consume.
This partial document does not complete issue 50.
