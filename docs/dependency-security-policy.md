# Dependency security policy

## Scope

This policy applies to dependencies acquired for this backend.
It uses a scoped zero-trust posture for the committed npm dependency graph.
It does not make a whole-product security guarantee.
It does not establish trust in every publisher, maintainer, or upstream service.

## Locked graph controls

The lockfile is evaluated as a whole graph, not only root or development dependencies.
Every installed lock entry must have an approved HTTPS tarball URL at `registry.npmjs.org`.
Links and missing provenance metadata are rejected.
Every installed entry must also have a canonical SHA512 SRI value.
The check decodes and re-encodes the digest and requires exactly 64 SHA512 bytes.
SRI verifies expected downloaded bytes; it is not publisher identity or publisher attestation.

The dependency-security test rejects the five currently scoped advisory ranges:

- `GHSA-c859-jr93-m5j4` for `minimatch` `>=7.4.0 <=11.0.7`.
- `GHSA-cf2h-pxjq-68xw` for `minimatch` `>=11.0.0 <=11.0.6`.
- `GHSA-qxr8-q827-836c` for `glob` `>=13.0.5 <=14.0.5`.
- `GHSA-g3hv-75wg-m249` for `minimatch` `>=7.0.0 <11.0.1`.
- `GHSA-3924-r96c-gp9w` for `minimatch` `>=11.0.6 <=11.0.9`.

Version checks accept only numerical three-part versions.
Missing or unsupported version metadata fails rather than guessing prerelease ordering.
An empty match set also fails so the intended package cannot silently disappear from coverage.

## Acquisition and update policy

Dependency acquisition must disable npm lifecycle scripts with `npm ci --ignore-scripts`.
The Dockerfile gate allowlists exactly one `deps`-stage command: `npm ci --ignore-scripts`.
Comments, compound commands, or additional commands cannot substitute for that recipe;
any acquisition-command change requires an explicit policy review.

Remediation uses selective compatible parent updates and pinned scoped overrides when needed.
Those choices must remain compatible with the pinned Node 22 toolchain.
Do not use blind `npm audit fix --force`.
Do not suppress, automatically dismiss, or treat alerts as resolved without graph evidence.
Do not add arbitrary registries, package sources, credential mounts, or lifecycle execution.

## Targeted overrides

The four `glob` overrides intentionally cross upstream major ranges under `@jest/reporters`,
`jest-config`, `jest-runtime`, and `test-exclude` because Jest and Istanbul still request
vulnerable ranges. The `test-exclude` and `@nestjs/cli` `minimatch` overrides are
likewise pinned narrowly; the CLI's upstream exact pin does not yet include the cache-key fix.
They are not global overrides and do not authorize unrelated dependency upgrades.
Strict Node 22, Nest CLI, TypeScript compiler, and Jest compatibility verification is required.

## Verification boundary

Configured `test:ci` enforces the current advisory ranges, whole-graph provenance, and
lifecycle-script gate against the committed lockfile and Dockerfile.
The checks should run in an isolated, bounded, offline-capable test environment.
They are distinct from remote registry metadata and advisory/audit lookups.
Remote results can inform a later controlled remediation, but are not test input.
Functional and audit validation must still be performed for dependency upgrades.

This policy does not claim passing checks, zero audit findings, or resolved alerts.
It does not comprehensively audit the image, runtime, or tool-root trust boundaries.

## Review expectations

Review the generated lockfile as a complete graph with its parent updates or scoped overrides.
Review each changed source URL and integrity value as lockfile evidence, not a trust assertion.
Confirm the Dockerfile acquisition command still disables scripts.
Run bounded checks without exposing credentials or private configuration.
Treat new advisory information as an input for another scoped assessment.
