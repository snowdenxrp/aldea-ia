# NCS M0 — P01-G implementation execution checkpoint

**Date:** 2026-11-28  
**Branch:** `ncs-m0-p01g-no-bypass-implementation-2026-11-28`  
**Base SHA:** `d69f1e3b9f97a39a225a0c35a6145ca125c304b5`  
**Decision:** owner ratification `75021bacfb745dc3f71fb9b5288d396128f55951`  
**Purpose:** preserve the exact implementation start point and prevent repeating the source audit.

## 1. Branch provenance

A dedicated child branch was created from the exact post-ratification active-closure commit `d69f1e3b9f97a39a225a0c35a6145ca125c304b5`. It does not alter PR #110/#111 or the parent branch.

## 2. Reused source identity (no re-audit required)

| Path | Blob at child-branch creation |
|---|---|
| `src/nexo/core/continuity-service.mjs` | `53fd7043266635b30a1e01b69bb00d28feda300c` |
| `src/nexo/core/continuity-store.mjs` | `c1eb81bf74d2df576079b3269ac4db22d87fe7b6` |
| `scripts/nexo-continuity.mjs` | `7a2003f78a83ce5d65b53f02470156c3dd4cfefd` |
| `scripts/nexo-continuity-bootstrap.mjs` | `d6547b62efcda0665e66dc111972544ea9ebe15e` |
| `package.json` | `a42af401a51fde4d38488d136420506b3ed80b38` |
| `tests/nexo/continuity-bootstrap-launcher.test.mjs` | `ad470a44fbd98ee465baedd55ef3ffe4ccf2d590` |
| `tests/nexo/continuity-contract.test.mjs` | `05f406fae4ed177a78fe976c5b140dda79e4f405` |
| `tests/nexo/continuity-service-options-input-guard.test.mjs` | `277cb0d2974609a85693bef27446a2f9f9b3d1da` |

These are exact source identities already reconciled in the readiness record. Do not repeat that audit unless a blob changes.

## 3. Implementation decomposition

1. Split the existing store implementation into a constrained internal implementation module and a public production facade. The facade exposes only `loadCurrent` and `commitIfCurrent`; first-creation `initialize` and `initializeExclusive` remain internal.
2. Move first-publication bootstrap implementation to a dedicated internal module imported by the CLI entrypoint only. Keep read-only preflight separate so ordinary service/compatibility APIs cannot transitively import the write primitive.
3. Make `openNexoContinuityOwner` load-only. Remove `legacyMemory` and `allowEmptyInitialization` from accepted options; missing store must stop with `NEXO_CONTINUITY_INITIAL_STATE_UNKNOWN`.
4. Remove bootstrap service and compatibility re-exports. Keep the CLI command as the sole declared production first-creation route. Do not export an injectable production CLI runner.
5. Add test-only support under `tests/nexo/support/` for existing scratch-fixture initialization. Preserve all current filesystem, exclusive-create, locking, race, and error oracles.
6. Add a separate P01-G/P09 architecture guard. It must check the declared source roots, imports/re-exports, literal dynamic imports, package scripts/entrypoints, and test-support separation; it must explicitly state limits for computed specifiers and external consumers.
7. Update affected tests only where the ratified API boundary requires it; add explicit tests for load-only open, rejected legacy/empty-init options, sole CLI route, and production/test graph separation.
8. Update package test script with the focused guard and run the narrow relevant test set before broader M0 tests.

## 4. Non-negotiable invariants

- Do not weaken/delete existing store contract tests.
- No implicit initialization, legacy migration, retry, or auto-recovery.
- No caller-supplied boolean/token/digest/PID/environment value is treated as authority.
- Bootstrap remains terminal; no owner, Chronicle, mission admission, dispatch, or protected effect.
- Unknown/unclassified import forms and external consumers remain UNKNOWN-STOP; no universal-negative claim.
- No R1 window, protected-object access, real-destination bootstrap, commissioning, Lúmina, M1, or STEP 7.
- PR #110/#111 remain untouched.
- Preserve test output and CI results against exact SHA; no CI-VERIFIED without an actual run for that SHA.

## 5. Execution state at checkpoint

- Owner mechanism ratification: CONFIRMED and remotely recorded.
- Child branch: CREATED from the exact ratified parent SHA.
- Source blobs: fetched and matched to the readiness record.
- Code modifications: NOT YET MADE.
- Tests/runtime/CI: NOT RUN.
- P01-G enforcement: GAP / UNKNOWN.
- P09: OPEN / UNKNOWN.
- P05: OPEN; P07-C: UNKNOWN / BLOCKING; E2/E3: PARTIAL; B1/O8: UNKNOWN.
- `authorization: NOT_EVALUATED`; commissioning/protected effects STOP.
- **NCS M0 remains INCOMPLETE.**

This checkpoint is a continuity record, not implementation evidence or gate promotion.
