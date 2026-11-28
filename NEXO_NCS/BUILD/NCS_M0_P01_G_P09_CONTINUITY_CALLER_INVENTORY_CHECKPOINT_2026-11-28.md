# NCS M0 — P01-G/P09 Continuity Caller Inventory Checkpoint
Date: 2026-11-28
Branch: ncs-m0-p01g-no-bypass-implementation-2026-11-28
Inventory base: 7e8dd92b118aad392780140987c675ea4e733f00
Scope: read-only source inspection; no implementation changes.

## Confirmed source surfaces

| Path | Blob | Confirmed surface |
|---|---|---|
| src/nexo/core/continuity-service.mjs | 53fd7043266635b30a1e01b69bb00d28feda300c | Imports public store factory; exports preflightNexoContinuityBootstrap, bootstrapNexoContinuityStore and openNexoContinuityOwner; open path accepts legacyMemory and allowEmptyInitialization and can initialize a missing store. |
| src/nexo/core/continuity-store.mjs | c1eb81bf74d2df576079b3269ac4db22d87fe7b6 | createNexoContinuityStore exposes loadCurrent, initialize, initializeExclusive and commitIfCurrent in its frozen returned object. |
| scripts/nexo-continuity.mjs | 7a2003f78a83ce5d65b53f02470156c3dd4cfefd | Compatibility re-export of open, bootstrap and preflight APIs. |
| scripts/nexo-continuity-bootstrap.mjs | d6547b62efcda0665e66dc111972544ea9ebe15e | CLI imports bootstrap/preflight through compatibility wrapper; exports parseNexoContinuityBootstrapArguments and runNexoContinuityBootstrapCli(argv, io=process). |
| package.json | a42af401a51fde4d38488d136420506b3ed80b38 | Declares nexo:continuity:bootstrap -> node scripts/nexo-continuity-bootstrap.mjs; full test chain includes all affected continuity tests and m0-import-graph-guard. |

## Confirmed test callers and preservation requirements

| Path | Blob | Finding |
|---|---|---|
| tests/nexo/continuity-store.test.mjs | 1219b88a78d4c2994e004566905a778ad3b67183 | Direct factory import; extensive filesystem, locking, commit, race and cleanup behavior; includes child-process dynamic import of the public module. Preserve the real filesystem oracles while moving first-publication fixture setup behind test-only support. |
| tests/nexo/continuity-migration.test.mjs | 0bef1b93c6268042f14830c97e084d0a543e05f4 | Imports open through compatibility wrapper; many tests pass legacyMemory or allowEmptyInitialization. These expectations conflict with ratified load-only production open. Convert production expectations to negative assertions; seed scratch fixtures explicitly through test support and retain snapshot/owner behavior oracles. |
| tests/nexo/continuity-bootstrap-launcher.test.mjs | ad470a44fbd98ee465baedd55ef3ffe4ccf2d590 | Imports preflight/bootstrap service APIs directly and imports CLI argument parser. Preserve CLI non-TTY rejection and path/preflight checks; route fixture creation through test support, not production exports. |
| tests/nexo/continuity-contract.test.mjs | 05f406fae4ed177a78fe976c5b140dda79e4f405 | Direct imports of store factory, owner open, and bootstrap; exercises initializationExclusive, races, lock behavior, migration and no-owner bootstrap contract. Refactor fixtures without deleting or weakening assertions. |
| tests/nexo/continuity-service-options-input-guard.test.mjs | 277cb0d2974609a85693bef27446a2f9f9b3d1da | Currently expects legacyMemory/allowEmptyInitialization paths. Replace with rejection/no-file-created assertions and preserve accessor/inherited-option defenses. |
| tests/nexo/m0-import-graph-guard.test.mjs | 9a4e2a3ec42dcce5737555b182ca367649085405 | Existing guard classifies product roots/domain separation but has no Continuity first-creation policy. Extend it or add a dedicated P01-G/P09 guard. |

## Guard design implications

- Classify every Continuity-related production module and every test-support module.
- Enforce that production first-publication primitives are reachable only from the one approved CLI entrypoint, and that ordinary owner open is load-only.
- Reject public compatibility re-exports and exported injectable CLI runners that allow callers to impersonate or bypass the owner ceremony.
- Scan static imports, re-exports, literal dynamic imports, package scripts and declared entrypoints; include negative tests proving each forbidden edge is rejected.
- Keep test support outside the production dependency graph. Test-only fixture seeding must not become an alternate production route.
- Existing import parser only recognizes literal static import/export specifiers and literal import("...") forms. It does not prove absence of computed dynamic imports, external consumers, or arbitrary runtime loading. State the exact P09 universe and limitations; do not claim universal coverage.
- GitHub repository code-search calls for the relevant names returned zero results. This is an index limitation, not evidence of absence. The list above is the verified expanded set, not a claim of exhaustive repository-wide discovery.

## Sequencing decision

Do not edit a subset of these modules. The implementation must land as one coherent change across store implementation/facade, test-only fixture support, service load-only open, CLI-only first publication, compatibility exports, affected tests, package entrypoints and the P09 guard. Preserve all existing filesystem/locking/race/cleanup oracles. Then run focused continuity tests and the broader NCS test set in an actual runtime; report results only for the exact tested SHA. CI-VERIFIED requires CI evidence for that exact SHA.

## Evidence and status

- This checkpoint is source inspection only; no code or test file was changed.
- No tests, runtime, CI, Termux, R1 window, protected-object access, bootstrap or protected effects were performed.
- P01-G mechanism: RATIFIED; enforcement: NOT IMPLEMENTED.
- P09: OPEN/UNKNOWN; inventory coverage remains bounded and incomplete pending repository/package/entrypoint/process/workflow reconciliation.
- P05 OPEN; P07-C UNKNOWN/BLOCKING; E2/E3 PARTIAL; B1/O8 UNKNOWN; authorization NOT_EVALUATED; protected effects STOP.
- NCS M0 remains INCOMPLETE.

