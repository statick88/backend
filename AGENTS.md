# Development Rules

## Scope and workflow

- Work from a clean branch based on `origin/main`; preserve unrelated local changes.
- Follow the tracked ODD task document before changing behavior. Keep implementation, tests, and documentation in the same reviewable slice.
- Use test-first development: observe RED, implement the smallest change, then verify focused and complete checks.
- Do not invent business metrics, formulas, source data, SQL queries, API values, or success claims. Return explicit empty, incomplete, and error states until a catalog is approved.

## Backend boundaries

- Keep NestJS controllers thin and delegate behavior to typed services.
- Validate request data at HTTP boundaries; never expose implementation details in error responses.
- Add new endpoint contracts additively. Preserve health behavior and existing routes.
- Keep data preparation, reproducible SQL, and approved indicator publication separate: each requires its own evidence.

## Verification

Run before requesting review:

```sh
npm run lint
npm run typecheck
npm run test:ci
npm run build
```

Do not disable checks or loosen assertions to obtain a pass.

## Git and delivery

- Use Conventional Commit messages for reviewable work units.
- Never force-push, reset, clean, publish, deploy, change repository visibility, or alter branch protection without explicit authorization.
- Pushes and pull requests remain a human decision. Record verified work and remaining blockers in the relevant GitHub Project item.
