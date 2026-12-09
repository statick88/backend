# Future execution evidence matrix — RF-01–03

This matrix covers issue [#104](https://github.com/statick88/backend/issues/104): it connects every defined technical scenario to the execution evidence a future run must retain. **Every row is PENDING / NOT APPROVED.** This document records neither a current execution nor technical, business, commercial, logistics, or academic acceptance.

## How to use this matrix

1. Run a scenario only in an isolated, task-owned project with synthetic data and its actual loopback URL.
2. Record the required fields below against the scenario ID and the revision actually executed.
3. Mark technical execution only from that run's retained evidence. Keep business and academic approval separate and pending unless independently recorded.

The source scenarios define the expected precondition, action, and observable result; the [test-evidence guide](test-evidence.md) defines the available artifacts and their limits. The historical #66 technical execution receipt is context for the source scenarios only. It is **not** current evidence for any row here and is **not** approval.

## Required future execution record

For every scenario, retain:

- the executed revision and exact command with its exit result;
- isolated Compose project name and actual mapped loopback URL;
- request method, path, and body, plus observed status and response body;
- public read-back body after a successful write; and
- for a rejected write, before/after bodies and counts for `products`, `orders`, and `distributions`, showing they are unchanged.

A rejected request is not an automatically failed acceptance: where the source scenario expects `400` or `404`, the expected technical outcome is the exact rejection and unchanged public snapshot. The outcome still remains pending until a future run records the evidence above.

## Scenario matrix

| Scenario | Source scenario | Future reproducible execution evidence required | Technical execution state | Business / academic approval |
| --- | --- | --- | --- | --- |
| P01 | [P01](acceptance-scenarios.md#rf-01--technical-product-catalog) | Revision; isolated project/URL; POST request/status/body; product GET and list read-back; command exit. | PENDING / NOT APPROVED | PENDING / NOT APPROVED |
| P02 | [P02](acceptance-scenarios.md#rf-01--technical-product-catalog) | Revision; isolated project/URL; PATCH request/status/body; product GET and list read-back; command exit. | PENDING / NOT APPROVED | PENDING / NOT APPROVED |
| P03 | [P03](acceptance-scenarios.md#rf-01--technical-product-catalog) | Revision; isolated project/URL; rejected POST request/status/body; before/after `products`, `orders`, and `distributions` bodies and counts; command exit. | PENDING / NOT APPROVED | PENDING / NOT APPROVED |
| O01 | [O01](acceptance-scenarios.md#rf-02--technical-product-requests) | Revision; isolated project/URL; POST request/status/body; order GET and list read-back; command exit. | PENDING / NOT APPROVED | PENDING / NOT APPROVED |
| O02 | [O02](acceptance-scenarios.md#rf-02--technical-product-requests) | Revision; isolated project/URL; rejected POST request/status/body; before/after `products`, `orders`, and `distributions` bodies and counts; command exit. | PENDING / NOT APPROVED | PENDING / NOT APPROVED |
| O03 | [O03](acceptance-scenarios.md#rf-02--technical-product-requests) | Revision; isolated project/URL; rejected POST request/status/body; before/after `products`, `orders`, and `distributions` bodies and counts; command exit. | PENDING / NOT APPROVED | PENDING / NOT APPROVED |
| D01 | [D01](acceptance-scenarios.md#rf-03--technical-distribution-state-sequence) | Revision; isolated project/URL; POST request/status/body; distribution GET and list read-back; command exit. | PENDING / NOT APPROVED | PENDING / NOT APPROVED |
| D02 | [D02](acceptance-scenarios.md#rf-03--technical-distribution-state-sequence) | Revision; isolated project/URL; rejected PATCH request/status/body; before/after `products`, `orders`, and `distributions` bodies and counts; command exit. | PENDING / NOT APPROVED | PENDING / NOT APPROVED |
| D03 | [D03](acceptance-scenarios.md#rf-03--technical-distribution-state-sequence) | Revision; isolated project/URL; PATCH request/status/body; distribution GET and list read-back; command exit. | PENDING / NOT APPROVED | PENDING / NOT APPROVED |
| D04 | [D04](acceptance-scenarios.md#rf-03--technical-distribution-state-sequence) | Revision; isolated project/URL; PATCH request/status/body; distribution GET and list read-back; command exit. | PENDING / NOT APPROVED | PENDING / NOT APPROVED |
| D05 | [D05](acceptance-scenarios.md#rf-03--technical-distribution-state-sequence) | Revision; isolated project/URL; rejected PATCH request/status/body; before/after `products`, `orders`, and `distributions` bodies and counts; command exit. | PENDING / NOT APPROVED | PENDING / NOT APPROVED |
| D06 | [D06](acceptance-scenarios.md#rf-03--technical-distribution-state-sequence) | Revision; isolated project/URL; rejected PATCH request/status/body; before/after `products`, `orders`, and `distributions` bodies and counts; command exit. | PENDING / NOT APPROVED | PENDING / NOT APPROVED |

## Limits

The matrix does not add contracts, data, metrics, implementation work, or acceptance decisions. A future technical execution is limited to the source scenario and recorded public evidence; it does not establish business, commercial, logistics, or academic acceptance.
