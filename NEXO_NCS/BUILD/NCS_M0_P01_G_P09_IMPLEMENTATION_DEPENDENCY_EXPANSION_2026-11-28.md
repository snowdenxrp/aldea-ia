# NCS M0 — P01-G/P09 implementation dependency expansion

**Date:** 2026-11-28  
**Branch:** `ncs-m0-p01g-no-bypass-implementation-2026-11-28`  
**Parent implementation checkpoint:** `31be0d695e4e6ed06b6b33ef5a949a4c470e7cfa`  
**Purpose:** record newly identified test and compatibility dependencies before code changes.

## 1. Why the implementation inventory was expanded

The readiness inventory reconciled eight core files and the prior checkpoint explicitly said not to repeat those exact-blob checks. During implementation planning, a wider repository-tree inspection exposed test dependencies that were not in that eight-file set. These are new scope findings, not a reason to repeat the completed source audit.

## 2. Additional exact files and findings

| Path | Blob at inspection | Relevant dependency |
|---|---|---|
| `tests/nexo/continuity-store.test.mjs` | `1219b88a78d4c2994e004566905a778ad3b67183` | Directly imports the public store factory and exercises write-capable initialization, filesystem race/locking/cleanup and commit behavior. Must move to explicit test-only support without weakening any oracle. |
| `tests/nexo/continuity-migration.test.mjs` | `0bef1b93c6268042f14830c97e084d0a543e05f4` | Exercises legacy-memory migration and empty initialization through the production owner-opening API. Its current expectations conflict with the ratified load-only M0 production open path and must be rewritten as test-only fixture seeding plus negative production assertions; legacy migration must not remain reachable in production. |
| `tests/nexo/m0-import-graph-guard.test.mjs` | `9a4e2a3ec42dcce5737555b182ca367649085405` | Existing graph guard provides a repository-native pattern, but it does not currently classify or restrict Continuity first-creation primitives. Extend/add a dedicated guard rather than assuming existing coverage applies. |
| `tests/nexo/continuity-bootstrap-launcher.test.mjs` | `ad470a44fbd98ee465baedd55ef3ffe4ccf2d590` | Imports the bootstrap service directly for scratch fixtures. Move those fixture calls to explicit test support; retain real CLI non-TTY behavior and all destination/path checks. |
| `tests/nexo/continuity-contract.test.mjs` | `05f406fae4ed177a78fe976c5b140dda79e4f405` | Imports store and bootstrap primitives and the owner API. Fixture creation must be made explicit/test-only while preserving the existing contract and filesystem oracles. |
| `tests/nexo/continuity-service-options-input-guard.test.mjs` | `277cb0d2974609a85693bef27446a2f9f9b3d1da` | Currently expects legacyMemory/allowEmptyInitialization inputs to be accepted in some cases. Convert these to explicit rejection and verify the missing production store remains missing. |

The exact current source blobs for the original eight paths remain those in the parent implementation checkpoint; no change to those blobs was made in this step.

## 3. Required implementation sequence (expanded)

1. Add a production-safe store facade exposing only `loadCurrent` and `commitIfCurrent`; retain initialization primitives only in a private implementation module.
2. Create an explicitly test-only support module for scratch fixture seeding. Test support may use private primitives, but production entrypoints and source modules must not import it.
3. Make `openNexoContinuityOwner` accept only file path, effect verifiers and lock settings; it must never initialize or migrate. Missing store remains `NEXO_CONTINUITY_INITIAL_STATE_UNKNOWN`.
4. Move first-publication implementation into an internal bootstrap module imported by the single CLI entrypoint only. Keep preflight read-only. Remove compatibility re-exports and the exported injectable CLI runner.
5. Update all relevant tests to seed fixtures through test support. Do not delete or weaken filesystem locking, exclusive-create, race, cleanup, revision, or unknown-state assertions.
6. Replace production migration expectations with tests proving that legacy data is not imported, the target is not created, and the legacy source remains unchanged.
7. Extend the P09 guard to classify every Continuity-related module and test-support seam, reject production imports/re-exports/package entrypoints that expose initialization, and state its limits for computed specifiers/external consumers.
8. Run the focused tests and broader NCS suite locally only after the complete import/test inventory is reconciled. Preserve raw results against exact SHA.

## 4. Important implementation risk

Changing only `continuity-service.mjs` or only the store factory would break existing test callers and could lead to accidental test weakening. The refactor must be atomic across the production API, CLI, compatibility exports, test support, and all affected tests. Do not declare implementation complete until these callers are reconciled.

## 5. Current status

- This is an additional dependency inventory and sequencing correction, not a code change.
- No tests, runtime, bootstrap, CI, R1 capture, or protected-object access were performed.
- P01-G mechanism remains RATIFIED; implementation remains NOT IMPLEMENTED.
- P09 remains OPEN / UNKNOWN.
- P05 OPEN; P07-C UNKNOWN / BLOCKING; E2/E3 PARTIAL; B1/O8 UNKNOWN.
- `authorization: NOT_EVALUATED`; commissioning/protected effects STOP.
- **NCS M0 remains INCOMPLETE.**
