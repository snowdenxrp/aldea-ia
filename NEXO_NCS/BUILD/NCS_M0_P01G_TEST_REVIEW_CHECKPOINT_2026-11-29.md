# NCS M0 — P01-G Test Review Checkpoint
Date: 2026-11-29

## Review target

- Repository: `snowdenxrp/aldea-ia`
- Implementation code SHA under review: `e356f62560d4eb107bd57f2c5ffc341e8893b91d`
- Base SHA: `d69f1e3b9f97a39a225a0c35a6145ca125c304b5`
- Review branch: `ncs-m0-p01g-no-bypass-implementation-2026-11-28`
- Branch HEAD at checkpoint start: `fed79d51b03a83cada59f60178bc0879fd60ef53` (documentation-only descendant of the reviewed code SHA).

This is a review checkpoint, not a P01-G or P09 closure declaration.

## Review method started

1. Compared the implementation range from the stated base SHA to the stated code SHA.
2. Identified the changed test inventory, including the new no-bypass guard and test-only fixture helper.
3. Read the P01-G guard, fixture helper, service option guard, continuity migration test, continuity store test, bootstrap CLI, bootstrap contract, production service/facade, package test command, and affected workflow definitions.
4. Confirmed the review target branch currently resolves to the recorded HEAD above.

## Initial observations

### R-TEST-01 — Static import guard is intentionally incomplete (confirmed limitation)

The new `tests/nexo/p01g-continuity-no-bypass-guard.test.mjs` parses static imports/re-exports and literal `import()` specifiers with regular expressions. It does not parse or resolve:
- CommonJS `require()` / `module.require()` / `createRequire()` edges;
- `import.meta.resolve()` or other runtime resolution mechanisms;
- absolute/file-URL/package-alias imports to the private modules;
- computed dynamic imports outside the six explicitly sensitive source paths.

The resolver also uses `path.resolve` plus `stat`, not `realpath`, so alternate symlink spellings are not canonicalized before importer comparisons. The test itself explicitly records computed specifiers outside its checked boundary and external consumers as UNKNOWN-STOP. Therefore this guard is evidence only for the declared static/literal-dynamic import roots; it is not proof of a complete module graph or universal absence of bypasses.

No production bypass using one of these mechanisms has been demonstrated in the current tree. This remains a coverage limitation and must not be silently promoted to a confirmed exploit or to a closed P09 claim.

### R-TEST-02 — Product/test roots are narrower than the repository (confirmed limitation)

The guard scans `src/nexo/**`, selected `scripts/nexo*.mjs` files, and script entrypoints extracted from non-test `package.json` scripts. Its test-importer scan is limited to `tests/nexo/**`, not all repository test files. Its package-entry extraction recognizes only commands matching the narrow `node scripts/...mjs` expression. This is adequate for the currently inspected package entrypoints but does not establish a repository-wide importer inventory for alternate entrypoint forms or tests outside `tests/nexo`.

### R-TEST-03 — Fixture helper accepts a seed conflict without validating the stored fixture (low-severity test hygiene risk)

`tests/nexo/support/continuity-test-support.mjs` treats both `committed` and `conflict` from its internal `initialize(snapshot)` call as acceptable, then opens the path. A conflict can mean that another object won the race; the helper does not compare the existing persisted snapshot with the fixture it intended to seed. Current callers use temporary test paths, so no current failure or exploit is established. A stricter helper should accept conflict only after loading and verifying exact fixture equality, or fail the seed operation.

## Positive evidence observed

- Production `continuity-store.mjs` exposes only `loadCurrent` and `commitIfCurrent`; the test-only helper is the direct importer of the internal store/bootstrap primitives among the scanned test roots.
- Production `openNexoContinuityOwner` is load-only and rejects unsupported legacy/empty-initialization options before store access; the corresponding tests check accessor non-execution and absence of destination creation.
- Migration tests explicitly assert that the production entrypoint rejects legacy migration and caller-supplied empty initialization, then use a clearly named test-only helper to seed scratch fixtures.
- The test package script includes the new P01-G guard and the continuity contract/store/migration/bootstrap/service-option tests.
- The affected workflow files include the P01-G boundary globs. The deterministic workflow runs the full `npm test` suite on the isolated implementation branch.
- The seven inspected workflow definitions are configured to run the relevant tests on the implementation branch or on pushes with the matching path filters. The mission-admission workflow has no branch restriction and therefore is not limited to the isolated branch.

## Review status

- Review is IN PROGRESS.
- No code or test files have been modified by this review.
- No local test execution is claimed in this checkpoint; CI evidence is the separately recorded GitHub Actions evidence for the reviewed SHA.
- R-TEST-01 and R-TEST-02 are confirmed test-coverage limitations, not proof of a live production bypass.
- R-TEST-03 is a low-severity test-helper robustness issue requiring targeted validation.
- Independent test review remains pending; P01-G gate closure and P09 closure are not established.
- P05 remains OPEN; P07-C remains UNKNOWN/BLOCKING; NCS M0 remains INCOMPLETE.
- `authorization: NOT_EVALUATED`; commissioning and protected effects remain STOP.

## Next review actions

1. Finish line-by-line review of every changed test, especially fixture migrations and altered assertions.
2. Inspect the full private-store test surface and verify that each changed test still exercises the intended production behavior rather than only the test helper.
3. Determine whether the current repository contains any actual unsupported import mechanism or whether R-TEST-01/R-TEST-02 remain only bounded coverage gaps.
4. Decide whether R-TEST-03 merits a narrow test-only correction; do not change code during review without recording the finding and scope.
5. Persist final review results and any accepted correction in GitHub with commit and remote verification.


### R-TEST-04 — The guard cannot enforce its own inclusion in the test command (medium-severity regression-resistance gap)

The guard asserts that `package.json`'s `test` script contains its own path, but that assertion executes only if the guard is already invoked. If a later change removes the guard from `npm test`, the guard is no longer run and cannot detect its own omission. The inspected deterministic workflow invokes only `npm test` (plus a separate cleanup test), so it does not independently invoke the P01-G guard. The current package script does include the guard, and the reviewed SHA ran it successfully; this is a future-regression enforcement gap, not evidence that the current CI skipped it.

### R-TEST-05 — Successful interactive bootstrap CLI path is not covered (confirmed coverage gap)

`continuity-bootstrap-launcher.test.mjs` covers argument parsing, read-only preflight, non-interactive rejection, and the internal bootstrap primitive through the test helper. It does not exercise the successful foreground CLI branch that prints the operation digest, accepts the exact `PUBLICAR <digest>` response, enforces expiry, invokes bootstrap, and emits the resulting STOP/NOT_EVALUATED state. The CLI runner is deliberately no longer exported, and the current test invokes the real CLI only in a non-TTY process, so the positive confirmation path is not tested. No successful real bootstrap was run as part of this review.

### R-TEST-06 — Production facade's restricted API is checked statically, not at runtime (low-to-medium coverage gap)

The store contract tests now construct the internal store through the test-only helper because they require `initialize` and `initializeExclusive`. The production facade's absence of those methods is checked by source-text assertions in the P01-G guard, but there is no direct runtime assertion that `createNexoContinuityStore()` exposes exactly `loadCurrent` and `commitIfCurrent`. The current facade implementation visibly returns that exact frozen object; this finding concerns regression coverage, not a current exposure.

## Review update — 2026-11-29

The review has additionally compared the relevant changed test files at the base and implementation SHAs. The migrations to `continuity-test-support.mjs` preserve the existing filesystem/lock/race tests against the actual internal store implementation while moving fixture seeding behind a test-only helper. The migration and simulation-restart tests now explicitly assert production rejection of legacy-memory and empty-initialization options before using test-only fixture seeding for historical state scenarios. No changed assertion was found to turn a production rejection into a production success.

The newly identified R-TEST-04 through R-TEST-06 are test-regression and coverage gaps. They do not demonstrate a current production bypass. Review remains IN PROGRESS; no P01-G/P09 closure is claimed.


## Diff-review pass — changed tests

The complete list of 16 modified test files reported by the base-to-code compare has now been reviewed at both SHAs. The observed test-file changes are fixture/import redirections to the test-only helper, plus explicit negative assertions that the production owner rejects legacy-memory and empty-initialization inputs; the duplicate fixture import was removed in the final code commit. No deleted assertion or changed expected outcome was identified in this pass. This is a diff-level review of the changed test surface, not a line-by-line re-audit of all unchanged test logic.

## CI evidence rechecked during review

GitHub Actions check-runs for code SHA `e356f62560d4eb107bd57f2c5ffc341e8893b91d` returned 9/9 completed with conclusion `success`, each check's `head_sha` matching that exact SHA. The deterministic test job log contains both the `npm test` invocation and the P01-G guard success message.

The review checkpoint documentation commit `03e5679d7358ee7bebb75c8b5d5fa70078a1ec6e` also has its deterministic `tests` check completed successfully; its job log again contains the guard success message. This confirms the guard ran in those two CI executions, while not curing the self-inclusion regression gap described in R-TEST-04.

## Current review disposition

The first diff-review pass over the changed test files is complete. The remaining work is adversarial validation of the guard's blind spots, deciding the narrowest test-only corrections for R-TEST-03 through R-TEST-06, and reviewing the relevant tests' behavioral adequacy. No implementation or test code has been modified by this review. P01-G gate review remains pending; P09 and global M0 remain open/incomplete.


### R-TEST-07 — Absolute and non-relative module specifiers are silently skipped by the resolver (medium/high guard-evasion gap)

The guard's `resolve(from, spec)` immediately returns `null` unless the specifier starts with `.`. Consequently, a literal `file://` URL, absolute filesystem path, or package-import alias that targets `continuity-store-internal.mjs` or `continuity-bootstrap-internal.mjs` is collected by the import regex but never resolved into the importer map. It is neither classified as computed nor rejected. This is a concrete static-analysis blind spot in the guard. No such importer was found in the production files inspected, so it is not a confirmed live production bypass.

### R-TEST-08 — Computed imports are only rejected in a short sensitive-file allowlist (medium/high guard-evasion gap)

The scanner collects computed dynamic imports across all `productFiles`, but asserts only that none occur in the `sensitive` set of six fixed paths. A computed import added to another product file (for example, a new module under `src/nexo/**` or a Nexo script) is not rejected by this assertion and does not create an importer edge. The final log says computed imports outside the checked boundary remain UNKNOWN-STOP, but the test itself passes rather than failing or explicitly blocking the gate when that unknown surface is present. This is consistent with leaving the broader universe unknown, but it prevents the guard from proving a no-bypass property across all declared product roots.

These two findings sharpen R-TEST-01: the guard is a useful bounded regression check for ordinary relative imports, but its current parser/resolver does not fail closed for every alternate specifier form. P01-G must not be described as universally no-bypass on the strength of this guard alone.


## Adversarial source-validation pass — 2026-11-29

The review fetched the guard, fixture helper, production facade/service, internal store/bootstrap primitive, launcher test, package manifest, and deterministic workflow directly at implementation SHA `e356f62560d4eb107bd57f2c5ffc341e8893b91d`. This was source inspection only; no code or tests were changed and no local execution is claimed.

### Confirmed behavioral details

- **R-TEST-03 strengthened:** the fixture helper first checks whether the target path is missing, then calls the internal `initialize(snapshot)`. If the store reports either `committed` or `conflict`, the helper proceeds to open the production owner. The internal store returns `conflict` when the destination exists. Therefore a file appearing between the helper's pre-check and initialization can be silently accepted as the fixture, without verifying snapshot equality. Narrow correction: on `conflict`, load the persisted snapshot through the internal store and require deep equality with the intended fixture; otherwise fail the fixture setup. This is a test-helper integrity issue, not a production API bypass.
- **R-TEST-06 confirmed:** the production facade currently returns a frozen object containing exactly `loadCurrent` and `commitIfCurrent`. Its restricted runtime shape is correct in the inspected implementation, but the guard checks this with source regexes and no dedicated runtime contract assertion was found. Add a runtime test for exact own keys, method callability, and frozen status; this is regression coverage, not a current exposure.
- **R-TEST-05 confirmed:** the launcher test invokes the real CLI only in a non-TTY process and tests the bootstrap primitive through test support. The foreground positive-confirmation branch (digest display, exact `PUBLICAR <digest>`, expiry enforcement, actual CLI result) remains untested. Preserve the private runner boundary; any added test must exercise the real foreground protocol without exporting an injectable production runner or widening private bootstrap reachability.
- **R-TEST-04 confirmed:** the deterministic workflow runs `npm test` but does not independently invoke the P01-G guard. The guard's assertion that it appears in `npm test` cannot detect its own removal because it would then no longer execute. Narrow CI correction: add a separate explicit guard invocation to the deterministic workflow, in addition to the full suite.
- **R-TEST-07/08 reconfirmed:** the resolver returns `null` for every specifier not beginning with `.`; computed imports are rejected only for the six hard-coded sensitive paths. Thus alternate literal specifiers and computed imports elsewhere in the declared product roots can evade importer accounting. No actual production importer using those forms was established by this source pass.

### Disposition and correction order

1. Treat R-TEST-07/08 as the primary guard-integrity blockers: make unsupported resolution forms fail closed or resolve them canonically, and reject computed imports across the full declared product roots unless explicitly justified and separately proven safe.
2. Close R-TEST-04 with an independently invoked CI guard.
3. Close R-TEST-03 by verifying the exact persisted fixture after a conflict.
4. Add the runtime facade contract for R-TEST-06.
5. Design a real positive CLI protocol test for R-TEST-05 without exposing the private runner.
6. Only after those targeted corrections, rerun the relevant tests and exact-SHA CI, then perform independent review of the correction diff.

This pass does not establish a live production bypass and does not authorize broad redesign. No implementation or test files were modified. P01-G remains pending independent test review; P09 remains OPEN/UNKNOWN; P05 remains OPEN; P07-C remains UNKNOWN/BLOCKING; NCS M0 remains INCOMPLETE. `authorization: NOT_EVALUATED`; commissioning and protected effects remain STOP.


## Follow-up adversarial corrections and exact-SHA verification — 2026-11-29

The bounded corrections for the previously recorded R-TEST-03 through R-TEST-08 were applied on this isolated branch. The compare range is implementation baseline `e356f62560d4eb107bd57f2c5ffc341e8893b91d` through code/test SHA `49796e164b4fd34fa9dcd252055414fa1d3143f1`; GitHub compare reports 22 commits ahead, 0 behind, and nine changed paths. No unrelated product/runtime surface was changed in this correction range.

### Corrections present in the reviewed diff

- **R-TEST-03:** on fixture initialization conflict, the test-only helper now loads the persisted snapshot and requires exact deep equality with the intended fixture; mismatch fails fixture setup.
- **R-TEST-04:** deterministic CI invokes the P01-G guard in a separate workflow step after `npm test`; deleting it from `npm test` can no longer silently remove the CI guard execution.
- **R-TEST-05:** the real foreground CLI is exercised through a pseudo-terminal without exporting the private runner. Tests cover exact displayed-digest confirmation and successful first publication, exact-digest confirmation after expiry (blocked/no write), and a mismatched digest (blocked/no write).
- **R-TEST-06:** a runtime contract test asserts the production facade has exactly `loadCurrent` and `commitIfCurrent`, is frozen, and does not create the store on construction.
- **R-TEST-07/08:** the guard canonicalizes relative, absolute, and `file://` paths with realpath; unsupported non-relative/package-alias specifiers fail closed; literal CommonJS `require()` is included; computed `import()`, computed `require()`, and `createRequire()` are rejected across the declared product roots; the scanner expands through the transitive local import closure and rejects local product imports escaping the repository root.

### CI evidence

Exact code/test SHA: `49796e164b4fd34fa9dcd252055414fa1d3143f1`.

GitHub Actions returned **9/9 workflows completed SUCCESS**, each with `head_sha` equal to that exact SHA. The deterministic workflow's job log confirms:
- `npm test` success;
- independent P01-G architecture guard success;
- public store facade runtime contract success;
- positive, expired, and mismatched foreground bootstrap CLI protocol tests completed;
- bounded temporary cleanup regression success.

Deterministic workflow: https://github.com/snowdenxrp/aldea-ia/actions/runs/46225039562

### Review disposition and claim boundary

The correction diff was compared against the implementation baseline and source-reviewed for scope and assertion preservation. This source review was performed by the change author and **is not the independent approval required by the ratified M0 authorization declaration**. Owner review/approval of the test changes remains pending. The author does not self-approve these tests.

The guard proves only the declared repository product roots and their statically resolved local dependency closure. It does not prove the absence of external consumers, arbitrary reflective loaders, or actors outside the declared universe. Therefore P09 remains OPEN/UNKNOWN; no universal no-bypass claim is made.

P01-G implementation and its bounded tests are technically corrected and CI-verified at the exact SHA above, but the P01-G review gate remains pending owner approval of the test modifications and reconciliation of its declared-universe boundary. P05 remains OPEN; P07-C remains UNKNOWN/BLOCKING; E2/E3 remain PARTIAL; NCS M0 remains INCOMPLETE. No merge to `main`, new R1 window, protected Continuity access, real bootstrap, commissioning, repair execution, or protected effect occurred. `authorization: NOT_EVALUATED`; protected effects STOP.


## Fixture-conflict race oracle added — 2026-11-29

A deterministic test-only seam was added to `tests/nexo/support/continuity-test-support.mjs` so the R-TEST-03 conflict branch is exercised rather than only source-reviewed. The new test injects a competing writer after the helper's missing-path preflight but before fixture initialization. It verifies that a different persisted snapshot produces `NEXO_TEST_CONTINUITY_FIXTURE_CONFLICT_MISMATCH` and that the competing writer's state remains unchanged.

Test: `tests/nexo/continuity-test-support-fixture-conflict.test.mjs`. It is included in `npm test`.

Exact code/test SHA: `ce2f32b7f5f47eb8122c184e11de2f0718c390e1`. All four workflows triggered for this change completed SUCCESS with the exact `head_sha`; importantly, the deterministic persistence workflow completed `npm test`, independent P01-G guard, and bounded cleanup regression successfully. Its log explicitly contains:
- fixture conflict mismatch rejected and competing state preserved;
- public facade runtime contract passed;
- positive, expired, and mismatched foreground CLI protocol tests completed;
- P01-G no-bypass architecture guard passed.

Deterministic workflow: https://github.com/snowdenxrp/aldea-ia/actions/runs/46225217972

This closes the behavioral test gap for the fixture-conflict correction at the test level. It does not replace the required owner review/approval of all test modifications. P01-G remains pending that approval and bounded claim acceptance; P09 remains OPEN/UNKNOWN; P05 OPEN; P07-C UNKNOWN/BLOCKING; E2/E3 PARTIAL; NCS M0 INCOMPLETE.


## Owner approval — P01-G test modifications (2026-11-29)

The repository owner explicitly approved the test modifications described in this checkpoint, in response to the request for owner approval. Scope is limited to accepting the P01-G test changes for continued review and closure within the already-ratified NCS M0 authorization boundary. This approval does not approve P09, P05, or P07-C; does not authorize changes outside the bounded P01-G scope; does not waive independent/adversarial review, exact-SHA CI evidence, or the declared-universe limitation; and does not alter `authorization: NOT_EVALUATED`, commissioning STOP, or protected-effects STOP. P01-G is not declared closed by this approval alone.


## Owner approval and independent review continuation — 2026-11-29

Owner approval of the bounded P01-G test modifications is recorded above. During independent source review of the corrected guard, an additional coverage gap was identified: literal/computed `module.require()` and `process.mainModule.require()` calls were not included in importer extraction or computed-loader rejection. No live product importer using these forms has been established; this is a guard-coverage gap, not a demonstrated production bypass.

A narrow guard correction was committed at code/test SHA `68bb9469cac6f186c637f84a0d4a5417655d1446`: literal `module.require` and `process.mainModule.require` edges are now extracted, and computed calls are included in the fail-closed loader check. Self-check assertions were added for both literal extraction and computed rejection. The source was fetched back from GitHub and the expected regexes/assertions were confirmed present. **No local execution is claimed; exact-SHA CI for this new SHA is pending.** The previous CI results for `ce2f32b7f5f47eb8122c184e11de2f0718c390e1` do not transfer to this new SHA.

P01-G remains OPEN pending successful exact-SHA CI and final bounded-claim review. P09 remains OPEN/UNKNOWN; P05 OPEN; P07-C UNKNOWN/BLOCKING; NCS M0 INCOMPLETE. `authorization: NOT_EVALUATED`; commissioning and protected effects remain STOP.


## EXACT-SHA CI RECONCILIATION — P01-G FINAL GUARD CORRECTION (2026-11-29)

The previous note that CI was pending is superseded by the subsequent GitHub Actions evidence retrieved for code/test SHA `68bb9469cac6f186c637f84a0d4a5417655d1446`. GitHub returned **9 check runs / 9 workflow runs, all completed SUCCESS, and every head_sha exactly equals `68bb9469cac6f186c637f84a0d4a5417655d1446`**:

- deterministic persistence tests — run 4606 / 46229820067; job includes `npm test`, independent P01-G architecture guard, and bounded temporary cleanup regression;
- integrated M0 acceptance — run 360 / 46229820049;
- repair settlement crash cuts — run 379 / 46229820097;
- STEP 4 semantic validation — run 980 / 46229820066;
- mission admission continuity — run 668 / 46229820094;
- Chronicle native vertical — run 315 / 46229820085;
- STEP 5 outcome classification — run 973 / 46229820077;
- canonical mission status — run 86 / 46229820140;
- effect/settlement contract regressions — run 136 / 46229820084.

The deterministic job log explicitly reports the P01-G architecture guard passed, the public facade runtime contract passed, fixture conflict mismatch rejected while preserving competing state, and positive/expired/mismatched foreground CLI protocol tests completed. The guard was run both as part of `npm test` and as an independent CI step. The exact commit diff confirms this SHA corrected the previously over-escaped computed-loader regexes and added literal edge extraction plus fail-closed checks for `module.require` and `process.mainModule.require`.

**Disposition:** P01-G no-bypass enforcement is **CI-VERIFIED for the declared repository roots/universe exercised by this guard**. This does not prove absence of arbitrary computed loaders beyond the guard's recognized syntax, installed/external consumers, external processes, or a real R1 invocation. Those limitations remain P09/O7/E2-E3 gates and are not promoted by this CI. P01-G is not a declaration of M0 closure.


## Independent review finding R-TEST-09 — public store facade forwards internal fsModule injection (2026-11-29)

**Review target:** exact P01-G code/test SHA `68bb9469cac6f186c637f84a0d4a5417655d1446`; source blob `src/nexo/core/continuity-store.mjs` = `b573d1dc73292dcc07e4742c8ad1a95a64e80d41`; internal store blob = `129ece5a2cd3d7cbe05e6cdac1dc7be653eb46d7`; runtime facade test blob = `90f24108958b480de23603efb1d4016a8935d045`.

### Finding

The production facade currently calls `createNexoContinuityStoreInternal(options)` without validating or projecting the options object. The internal constructor explicitly accepts `fsModule` and uses it for lock acquisition, owner reads, store reads/writes, rename and recursive cleanup. Therefore a caller of the production-exported `createNexoContinuityStore()` can pass a custom `fsModule` and replace the filesystem implementation used by the store. The service-level `openNexoContinuityOwner()` has its own allowlist and does not expose this option, but the lower-level production facade does.

The existing runtime facade test proves the returned object's method shape and frozen status; it does not prove the input option boundary. The P01-G guard checks facade exports/source shape but likewise does not reject `fsModule` as an input option.

### Classification and impact

- **Confirmed API behavior from exact source:** the public facade forwards the complete options object; internal accepts `fsModule`.
- **Not established:** no evidence in this review proves an in-repository production caller currently supplies a custom `fsModule`, nor does this finding establish a first-creation method bypass. The exposed injection can nevertheless replace the filesystem operations underlying the public store's locking/persistence contract and is inconsistent with treating the injection as test-only.
- The test support already imports `createNexoContinuityStoreInternal` directly for scratch fixtures, so the production facade does not need to expose this injection for tests.

### Bounded correction recommended

Add a descriptor-safe allowlist at the production facade boundary: accept only `filePath`, `lockDeadline`, and `lockWaitMs`; reject `fsModule`, unknown keys, symbol keys, non-plain prototypes and accessor properties before calling the internal constructor. Preserve the existing `NEXO_CONTINUITY_STORE_PATH_REQUIRED` behavior for a missing/invalid `filePath`, and use `NEXO_STORE_OPTIONS_INVALID` for other invalid options. Add runtime tests proving that an `fsModule` data property and getter are rejected and the getter is never evaluated. Keep test-only injection available through `tests/nexo/support/continuity-test-support.mjs` importing the internal module directly.

This is a bounded P01-G/public API boundary correction; it does not change the ratified first-publication mechanism, P07 mechanism selection, P05/P07/P09 gates, authorization state, or protected-effect limits. It should be implemented and tested on the isolated P01-G branch, then receive exact-SHA CI and a second review pass. No code/test changes were made during this finding capture.


## R-TEST-09 correction and exact-SHA CI verification — 2026-11-29

The public facade now validates/project options before invoking the internal store:
- Allowed public keys: `filePath`, `lockDeadline`, `lockWaitMs`.
- `fsModule`, unknown keys, symbol keys, non-plain prototypes and accessor properties are rejected; accessors are not evaluated.
- Test-only filesystem injection remains available through `tests/nexo/support/continuity-test-support.mjs`, which imports the internal implementation directly.

Changes:
- Source commit: `adff0478fab1b627802c701e3e2884baaacd30fb`; final source blob `4a32531175ca42ea2bc34513d7be0fce640abd8c`.
- Runtime test commit / exact code-test SHA: `860062859b95b59265e6f1f8d0c9a3bec736a791`; test blob `15d54560f82da85910d7c56ecb7b5530f6d993cb`.

### Exact-SHA verification

GitHub Actions returned **9/9 workflow runs SUCCESS**, every `head_sha` exactly `860062859b95b59265e6f1f8d0c9a3bec736a791`:

- deterministic persistence tests: [46328077992](https://github.com/snowdenxrp/aldea-ia/actions/runs/46328077992), job `141551445439`;
- integrated M0 acceptance: [46328078124](https://github.com/snowdenxrp/aldea-ia/actions/runs/46328078124), job `141551438607`;
- bounded mission admission/restart: [46328078000](https://github.com/snowdenxrp/aldea-ia/actions/runs/46328078000);
- canonical mission status: [46328078016](https://github.com/snowdenxrp/aldea-ia/actions/runs/46328078016);
- STEP 4 semantic validation: [46328078030](https://github.com/snowdenxrp/aldea-ia/actions/runs/46328078030);
- STEP 5 outcome classification: [46328078062](https://github.com/snowdenxrp/aldea-ia/actions/runs/46328078062);
- Chronicle native vertical: [46328078059](https://github.com/snowdenxrp/aldea-ia/actions/runs/46328078059);
- repair settlement crash cuts: [46328078066](https://github.com/snowdenxrp/aldea-ia/actions/runs/46328078066);
- effect/settlement regressions: [46328078077](https://github.com/snowdenxrp/aldea-ia/actions/runs/46328078077).

The deterministic job log confirms `npm test`, the independent P01-G guard, the public facade runtime contract, positive/expired/mismatched foreground CLI protocol tests, and bounded cleanup regression all passed. The integrated job log confirms all steps 5–9 completed successfully. Runner: Ubuntu 26.04.1; Node `v22.23.5`.

### Review disposition

R-TEST-09 is **RESOLVED at the tested code SHA**. Targeted source-callsite checks found current service, query/preview and Chronicle-append callers pass only the allowed `filePath` / lock timing options; no custom `fsModule` production caller was found in those inspected call sites. The facade now rejects that injection regardless.

P01-G first-publication/no-bypass enforcement is **CI-VERIFIED within the declared repository roots and supported import syntax**. This does not close P09 external/dynamic consumers, arbitrary reflective loaders outside the guard's recognized syntax, deployed launchers/processes, R1/Termux/POCO, or P05/P07-C. The docs-only descendants after SHA `8600628...` are not claimed as tested code changes. NCS M0 remains INCOMPLETE; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP.


## Supplementary independent review — R-TEST-09 facade options boundary (2026-11-30)

**Reviewer:** ChatGPT source review, independent of the implementation commit author. This is not represented as a Claude response.  
**Exact target:** code/test SHA `860062859b95b59265e6f1f8d0c9a3bec736a791`; no later documentation descendant was treated as tested code.

### Exact artifacts inspected

- `src/nexo/core/continuity-store.mjs` — blob `4a32531175ca42ea2bc34513d7be0fce640abd8c`.
- `tests/nexo/continuity-store-public-facade-runtime.test.mjs` — blob `15d54560f82da85910d7c56ecb7b5530f6d993cb`.
- `src/nexo/core/continuity-store-internal.mjs` — blob `129ece5a2cd3d7cbe05e6cdac1dc7be653eb46d7`.
- `src/nexo/core/continuity-service.mjs` — blob `8dbb81a21139bff03b8887ae9686d19b690deb04`.
- `src/nexo/application/continuity-queries.mjs` — blob `e1915e94e53e71d37a37952fead37ba62bdae79a`.
- `src/nexo/application/chronicle-append.mjs` — blob `898c5af1e93734666e2924a675503739ed17e9bf`.
- `src/nexo/core/lock-deadline.mjs` — blob `60f80eeb5f213fff539f5e4224a387898899d668`.

### Findings

**Verdict: PASS WITH CONDITIONS — R-TEST-09 is resolved at the exact code/test SHA.**

1. The production facade accepts only own keys `filePath`, `lockDeadline`, and `lockWaitMs` (source lines 10–43). It rejects symbol/unknown keys before descriptor projection, rejects non-plain prototypes, and accepts only enumerable data descriptors. It creates a fresh null-prototype `safeOptions` record and passes only that record to the internal constructor. Consequently inherited properties, including an inherited `fsModule`, cannot flow to the internal constructor.
2. A Proxy can execute its own `getPrototypeOf`, `ownKeys`, or `getOwnPropertyDescriptor` traps during validation; the code cannot generically identify every Proxy. However, a Proxy cannot smuggle an `fsModule` through this projection: if `fsModule` is reported as an own key it is rejected; if omitted, it is not copied; only the three allowlisted string keys are copied into the fresh record. Trap side effects/throws are not claimed to be prevented; validation failures are caught and rejected.
3. The internal constructor receives only the projected record. Its `fsModule` option remains available to the explicitly internal/test-support path, not through the production facade.
4. The inspected production call sites use only allowed options: service passes `filePath`/lock timing (service lines 16–53); continuity queries pass `filePath` (application lines 10 and other repeated calls); Chronicle append passes `filePath`/deadline (application line 313). No omitted legitimate option or production `fsModule` caller was found in these requested call sites.
5. Runtime tests reject data-valued `fsModule`, unknown keys, getter-valued `fsModule` without evaluating the getter, and symbol-keyed options; they also assert frozen method shape and no creation on construction (test lines 10–59). The test would fail against the pre-correction facade because the old facade forwarded `fsModule` without throwing.
6. The option values `filePath`, `lockDeadline`, and `lockWaitMs` are subsequently type-checked by the internal store/deadline functions; the deadline helper accepts only finite numbers (or null/undefined), so an object-valued deadline cannot act as an alternate injection channel.

### Conditions and residuals

- The runtime test does not directly exercise a Proxy or an inherited `fsModule` property. The source-level projection is sufficient to show those cases cannot pass an extra key to the internal constructor; dedicated tests could strengthen regression coverage but are not required to resolve this specific injection finding.
- A malicious Proxy may run arbitrary code in its own traps during validation. This is caller-supplied behavior, not an `fsModule` injection or a demonstrated bypass of the filesystem facade. No claim of side-effect-free inspection of arbitrary Proxy objects is made.
- This review is limited to R-TEST-09 and the named call sites. It does not close P09 beyond the ratified declared universe, external/dynamic consumers, deployed launcher evidence, R1/Termux/POCO, P05 or P07-C.
- The task request names Claude as the designated adversarial reviewer. This supplementary ChatGPT review must not be represented as a Claude report; whether it satisfies the project's designated independent-review requirement remains for the owner to accept or require the requested Claude review.

### Exact-SHA CI cross-check

GitHub returned 9/9 completed successful check runs for exact code/test SHA `860062859b95b59265e6f1f8d0c9a3bec736a791`, all with matching `head_sha`. Independently fetched run metadata also confirms:
- deterministic persistence run `46328077992`: completed/success, exact head SHA;
- integrated M0 run `46328078124`: completed/success, exact head SHA.

No local tests, code changes, workflow dispatches, runtime, device, Termux, R1, store, bootstrap, cleanup, readmission, commissioning or protected effects were performed.

**Gate disposition:** R-TEST-09 RESOLVED at SHA `8600628...`; bounded facade behavior CI-VERIFIED at that exact SHA. P01-G's designated independent-review acceptance remains subject to the owner's decision regarding this supplementary review versus the requested Claude review. P09 OPEN/UNKNOWN; P05 OPEN; P07-C UNKNOWN/BLOCKING; E2/E3 PARTIAL; NCS M0 INCOMPLETE; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP.
