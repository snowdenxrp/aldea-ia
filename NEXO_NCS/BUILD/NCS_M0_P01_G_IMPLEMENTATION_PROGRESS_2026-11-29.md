# NCS M0 — P01-G/P09 implementation progress

**Date:** 2026-11-29  
**Branch:** `ncs-m0-p01g-no-bypass-implementation-2026-11-28`  
**Implementation code SHA tested by CI:** `e356f62560d4eb107bd57f2c5ffc341e8893b91d`  
**Branch base:** `d69f1e3b9f97a39a225a0c35a6145ca125c304b5`  
**Decision authority:** owner ratification `NCS_M0_P01_G_NO_BYPASS_MECHANISM_OWNER_RATIFICATION_2026-11-28.md`.

## 1. Implementation applied

The ratified encapsulation + CLI-only first-publication mechanism is implemented on the isolated P01-G branch:

- Split the existing store implementation into `continuity-store-internal.mjs` and a production facade `continuity-store.mjs`. The facade exposes only `loadCurrent` and `commitIfCurrent`; it does not expose `initialize` or `initializeExclusive`.
- Moved root/path preflight into read-only `continuity-bootstrap-contract.mjs`.
- Moved first-publication write logic into `continuity-bootstrap-internal.mjs`; the only production importer is `scripts/nexo-continuity-bootstrap.mjs`.
- Made `openNexoContinuityOwner()` load-only. It rejects `legacyMemory` and `allowEmptyInitialization`; a missing store returns `NEXO_CONTINUITY_INITIAL_STATE_UNKNOWN` without creating a file.
- Removed the bootstrap service export and compatibility re-export.
- Removed the injectable `runNexoContinuityBootstrapCli(argv, io)` export. The actual command entrypoint retains the existing foreground TTY + operation digest + exact confirmation ceremony.
- Removed redundant `allowEmptyInitialization` forwarding from `chronicle-append`; its existing operation-separation guard still blocks `initializeContinuity=true` before store I/O.
- Added test-only fixture support under `tests/nexo/support/`. Existing filesystem, lock, race, cleanup, migration-shape, reconstruction, and recovery tests now seed scratch fixtures through that seam and then exercise the production load-only owner API.
- Added `p01g-continuity-no-bypass-guard.test.mjs`, which checks the declared source/package-entrypoint roots, static imports/re-exports, literal dynamic imports, test-only primitive importers, facade exports, package scripts, and workflow path/branch triggers.
- Updated relevant M0 workflows to trigger on the isolated implementation branch and on Continuity source/test path changes. Added the P01-G guard and affected fixture regressions to `npm test`.

## 2. Verification

GitHub Actions ran against the exact implementation SHA `e356f62560d4eb107bd57f2c5ffc341e8893b91d`. All nine associated check runs completed successfully:

| Check | Result |
|---|---|
| Full deterministic persistence tests (`npm test`) | SUCCESS |
| Integrated NCS M0 acceptance | SUCCESS |
| Chronicle native vertical | SUCCESS |
| Bounded mission admission and restart continuity | SUCCESS |
| Repair settlement crash cuts | SUCCESS |
| Effect and settlement regressions | SUCCESS |
| Canonical mission status projection | SUCCESS |
| STEP 4 semantic validation | SUCCESS |
| STEP 5 outcome classification | SUCCESS |

The full `npm test` log explicitly reports:
- `P01-G no-bypass architecture guard passed for declared static and literal-dynamic import roots.`
- Continuity store contract tests passed.
- Continuity owner fixture tests passed with load-only production opening.
- Continuity contract, Chronicle, repair, mission preview, and bounded temporary-cleanup regressions passed.

The first CI attempt at the earlier SHA `dff6bba93799a65b26da5cce71dfd73bf92152cb` exposed a duplicate fixture import in `simulation-restart-persistence.test.mjs`. That defect was corrected in `e356f62560d4eb107bd57f2c5ffc341e8893b91d`; all nine checks on the corrected SHA passed.

## 3. Verification boundary and remaining work

- **Code/test result:** CI-VERIFIED for the exact implementation SHA above.
- **P01-G no-bypass claim:** limited to the declared static and literal-dynamic source/package/workflow universe covered by the guard.
- **P09 general caller universe:** remains OPEN / UNKNOWN for computed dynamic specifiers, external consumers, and unsupported runtime loading. The guard explicitly does not claim universal absence.
- **Independent review of the test changes:** PENDING. CI success is not a substitute for the independent review required by the owner ratification.
- No new R1 window was opened; no real Continuity destination/object was read, written, or bootstrapped.
- No commissioning, owner/Chronicle continuation from bootstrap, mission dispatch, or protected effect was performed.
- `authorization: NOT_EVALUATED`; ROOT_READY is not established; commissioning/protected effects remain STOP.
- P05 remains OPEN; P07-C remains UNKNOWN / BLOCKING; E2/E3 remain PARTIAL; B1/O8 remain UNKNOWN.
- **NCS M0 remains INCOMPLETE.** This implementation result does not close P09 or the full M0 gate.

## 4. Key commits

- Consolidated inspection: `939ba0addf9ce38bc5cbf1207f0894f2e34a8957`
- Initial implementation: `e3346464e1c4d6902492c7240a6400d38b013724`
- Test graph tightening: `7898fb93d2dc2d675685653df251cd551c262dc8`
- Test fixture dependency migration: `aa13ac3f4ef9ac428adc729a9f554985ad6eb456`
- Remaining production/test callers: `c43c8b34e96d23e965ce238785a8659a55680832`, `67d2098395ebef877d1fa09693a87dee91f6444c`
- Workflow coverage: `ea78779f79a7eccf41de89736150f2d09d33ba29`
- P09 guard/package roots: `a0f4f367ad745568cc37ab2b92c0b684145783e7`
- Exact CI-tested implementation SHA: `e356f62560d4eb107bd57f2c5ffc341e8893b91d`

This record is a progress/evidence checkpoint, not a declaration that P01-G, P09, or NCS M0 is closed.


## Independent test-review correction delta — 2026-11-29

The implementation SHA `e356f62560d4eb107bd57f2c5ffc341e8893b91d` remains unchanged. The follow-up test/guard correction range culminates at `49796e164b4fd34fa9dcd252055414fa1d3143f1`.

Corrections: fixture conflicts now require exact persisted-snapshot equality; CI invokes the architecture guard independently; runtime facade shape is asserted; the actual foreground CLI confirmation, wrong-digest rejection, and expiry behavior are exercised through a PTY without exporting its private runner; and the guard resolves alternate literal paths, rejects unsupported aliases and computed loaders, and traverses the transitive local dependency closure.

Exact-SHA CI: 9/9 workflows SUCCESS at `49796e164b4fd34fa9dcd252055414fa1d3143f1`. Deterministic workflow run: https://github.com/snowdenxrp/aldea-ia/actions/runs/46225039562. Its log confirms `npm test`, independent P01-G guard, runtime facade test, positive/expired/mismatched CLI protocol tests, and bounded cleanup test all passed.

This is not a self-approval. The author performed a source/diff review, but owner approval of modified tests remains pending under the ratified M0 authorization declaration. P01-G is not declared closed until that approval and the bounded claim review are complete. P09 remains OPEN/UNKNOWN for external consumers and unsupported runtime loading; P05 OPEN; P07-C UNKNOWN/BLOCKING; E2/E3 PARTIAL; NCS M0 INCOMPLETE. No merge to main, R1/device operation, real Continuity access/bootstrap, commissioning, or protected effect occurred.


## R-TEST-03 deterministic conflict test — 2026-11-29

Added a test-only pre-initialization seam and a deterministic competing-writer test. The test creates a different valid persisted snapshot after the fixture helper observes the destination as missing but before its own initialization. The helper must reject the conflict as `NEXO_TEST_CONTINUITY_FIXTURE_CONFLICT_MISMATCH`, and the test verifies that the competing snapshot remains intact.

Exact code/test SHA: `ce2f32b7f5f47eb8122c184e11de2f0718c390e1`. All four workflows triggered by the change passed; deterministic run: https://github.com/snowdenxrp/aldea-ia/actions/runs/46225217972. Logs confirm `npm test`, independent P01-G guard, facade runtime test, fixture-conflict test, positive/expired/mismatched CLI tests, and bounded cleanup regression all passed.

Owner review/approval of modified tests remains pending; no self-approval is claimed. P01-G is not yet closed. P09 OPEN/UNKNOWN; P05 OPEN; P07-C UNKNOWN/BLOCKING; E2/E3 PARTIAL; M0 INCOMPLETE.
