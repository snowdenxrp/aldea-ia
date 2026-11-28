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



## Repository-tree reconciliation (exact base tree SHA 7e8dd92b118aad392780140987c675ea4e733f00)

A recursive Git tree was fetched successfully: 3,226 blob paths, not truncated. The candidate set contained 127 files across `src/nexo`, `scripts/nexo*.mjs`, `tests/nexo`, Nexo workflows and `package.json`. The candidate production modules and 50 Nexo test files were scanned for the Continuity API names; relevant callers below extend the initial subset.

### Additional production callers

| Path | Blob | Finding |
|---|---|---|
| src/nexo/application/chronicle-append.mjs | c1964467d68043d06e035ad59720f8cec2e52e52 | Imports both service open and store factory; preflights Continuity and Chronicle stores; blocks `initializeContinuity=true` before store I/O, then passes the flag to owner open. The block is the controlling guard; the redundant option forwarding should be removed when open becomes load-only. |
| src/nexo/application/continuity-queries.mjs | e1915e94e53e71d37a37952fead37ba62bdae79a | Imports store factory and uses only `loadCurrent` in its direct call sites; compatible with a public read/commit facade. |

No other scanned production module or Nexo script matched the first-creation/open API symbols. This is a static tree scan at the exact base SHA, not proof against computed imports or external consumers.

### Additional affected tests found in the complete 50-file Nexo test set

| Path | Blob | Finding |
|---|---|---|
| tests/nexo/chronicle-runtime.test.mjs | dc49c912263db43a0940eaa62c0232704e259a21 | Imports public owner wrapper and store factory; seeds multiple fixtures via `.initialize()`; uses legacyMemory in migration/restart scenarios. |
| tests/nexo/entrypoint.test.mjs | 5bd53340301acdf2887371772f22a3730da4cd1f | Imports public owner wrapper; exercises allowEmptyInitialization and legacyMemory fixtures. |
| tests/nexo/mission-request-preview.test.mjs | 74475371c4b50291535822b55212f1c5989afdbf | Seeds owner state through legacyMemory. |
| tests/nexo/mission-preview-input-resource-limit.test.mjs | 70bf21230c848c3f19171cb05f104effdcb759a3 | Seeds owner state through legacyMemory. |
| tests/nexo/open-loops-query.test.mjs | 1a9fe15609309fd33f958321ccb3fce910f88060 | Imports public store factory for read/query fixtures; classify whether fixture creation is needed per test. |
| tests/nexo/repair-owner-lifecycle.test.mjs | 8433e0dedef219152b5991679688d229eebee719 | Many owner fixtures use legacyMemory, followed by load-only reopen paths. |
| tests/nexo/repair-session.test.mjs | e62e4476d2a586134f80f00c0557a8cb79809c98 | Owner fixtures use legacyMemory for repair-session state. |
| tests/nexo/repair-settlement-crash-cuts.test.mjs | 927e5df680435e0cbda6d34829e5bb431671b716 | Many crash-cut fixtures seed via legacyMemory; preserve crash/recovery assertions with test-only seeding. |
| tests/nexo/repair-mission-verification.test.mjs | 1e1b02ea8968aaf3e529ffeda23f90876ef6ff78 | Owner fixtures use legacyMemory. |
| tests/nexo/simulation-restart-persistence.test.mjs | 5b49f6464a407dba9a4b3179c444f3689bbcead9 | Tests invalid legacy input rejection and allowEmptyInitialization; adapt to load-only contract and explicit test fixtures. |
| tests/nexo/temporary-cleanup-bounds.test.mjs | ee1c61cdf52d87e27d74908ce561ed01d10e5248 | Imports store factory for a cleanup fixture; classify initialization method and preserve cleanup bounds. |

This expands the affected test set beyond the five initially highlighted files. It does not authorize deleting or weakening any of them. The implementation must migrate fixture setup systematically, then assert production open rejects legacy/empty-init inputs without creating the destination.

### Workflow / entrypoint surfaces

The tree contains 29 Nexo-named workflow files. Direct matches to Continuity paths or affected test invocations were found in:
- `.github/workflows/nexo-m0-acceptance.yml` (blob `89fd9206ba42558edece3a468551cb2e17c3a8d8`): path filters include the Continuity wrapper and affected tests; jobs run continuity-contract/store/migration and dependent repair tests.
- `.github/workflows/nexo-m0-chronicle.yml` (blob `65b2bc04a015f5bd1fe010e3f3eec6e0481514e7`): path filters include Continuity owner/queries and chronicle session; runs chronicle runtime and entrypoint tests.
- `.github/workflows/nexo-m0-mission-status.yml` (blob `416c84e3015fe2a211f0d9936221a04d93132637`): path filters include continuity queries/store and runs entrypoint tests.
- `.github/workflows/nexo-m0-repair-crash-cuts.yml` (blob `166c2e71041cbf57a64c386600ebea18e9e39e97`): path filters include continuity wrapper; runs migration, repair owner lifecycle/session/crash-cut regressions.
- `.github/workflows/nexo-m0-settlement-replay.yml` (blob `49ec7b3abe12510c706e6dd199fcb81f49f134cc`): path filters include Continuity owner and settlement; runs effect-adapter and repair crash-cut tests.
- `.github/workflows/nexo-mission-admission-continuity.yml` (blob `03f2a0cb8268e442ce4db434383b0f4854073d82`): filters include continuity contract/snapshot/store/owner/wrapper and runs continuity contract/store/migration plus runtime tests.
- `.github/workflows/nexo-deterministic-tests.yml` (blob `3ebd313baecccaa42d89c995dfe8cdbd7f95400a`): invokes `npm test`.

The workflow inventory is relevant to P09 change-trigger coverage and exact-SHA CI; it does not itself prove any test has run for the implementation branch.

### Revised next step

The caller set is now sufficiently mapped to design the atomic edit, but tests are numerous and several seed legacy-shaped owner state. Before code changes, construct one explicit test-support fixture API and migrate every affected test to it without changing each test's semantic oracle. The public store facade must continue to support production `loadCurrent`/conditional commit needs; verify every production consumer method before removing initialize methods. Then implement load-only service open and sole CLI bootstrap, and expand the graph guard to scan the exact P09-declared source/package/workflow universe.
