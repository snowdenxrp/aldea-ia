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
