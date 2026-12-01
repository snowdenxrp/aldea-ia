# NCS M0 — P01-G F1–F3 correction branch checkpoint (2026-11-30)

## Branch creation

A dedicated correction branch was created from the already-existing remote P01-G baseline:
- Branch: `ncs-m0-p01g-f1-f3-correction-2026-11-30`
- Base SHA: `fd179a68f9507f0150f84ce394ae75bf091eb078`
- Base branch: `ncs-m0-p01g-no-bypass-implementation-2026-11-28`

This is not a merge into the user's local worktree and does not move or modify the local branch. The base contains the P01-G guard and its architecture fixtures; the user's older local HEAD `2d92afa00ba552e8603d041da87171d89956b5a1` does not contain the guard and is 73 commits behind the fetched remote branch.

## Scope

Authorized correction remains strictly F1–F3 in:
- `tests/nexo/p01g-continuity-no-bypass-guard.test.mjs`
- focused regression tests within that same guard/test scope.

No runtime/product source, package scripts, workflows, other gates, device operations, or unrelated files are authorized for modification by this branch checkpoint.

## Defect targets

- F1: computed loader expressions beginning with a quoted literal plus an expression (e.g. `import("./x.mjs" + "")`) must be classified as computed and fail closed.
- F2: JavaScript string literal escapes must be decoded to their runtime string value before relative path resolution; unresolved relative imports must not silently disappear.
- F3: static import/export forms must be detected with comments/trivia and same-line statements.

F4–F7 remain UNKNOWN or bounded and outside this correction scope.

## Evidence rules

- No PASS claim from this checkpoint.
- No historical CI result is transferable to the correction branch.
- Run focused regression tests, then CI on the exact resulting commit SHA.
- Require a fresh independent adversarial review of the corrected exact SHA before closing R-TEST-10/R-TEST-11.
- Keep `authorization: NOT_EVALUATED`, commissioning/protected effects STOP, UNKNOWN-STOP, and NCS M0 INCOMPLETE.

## Continuity

The previous recovery checkpoint is:
`NEXO_NCS/HANDOFF/NCS_M0_P01G_RECOVERY_CHECKPOINT_2026-11-30.md`
on branch `ncs-m0-p01g-recovery-checkpoint-2026-11-30`, commit `3d5d1dccae543731ce25f2da3f64429727ee61b7`.

This file records branch setup only; no code or tests have yet been changed or run.


## Implementation delta — 2026-11-30

The guard/test file has been changed on this isolated branch only:
- File: `tests/nexo/p01g-continuity-no-bypass-guard.test.mjs`
- Previous blob: `ccb3cdc4db5b3af51d43edf25b8dd36c2101b340`
- Current blob: `838667c7f943e3c64acc6b3b85942fad2b9563ba`
- Latest code/test commit: `aed8387ae5d1df38341372aed903766e007726ac`

Changes made:
- Replaced regex-only loader matching with a bounded lexical scanner that skips whitespace/comments and decodes JavaScript string escapes.
- Computed `import()` / `require()` forms are classified as computed unless the complete argument is exactly one string literal followed by the closing parenthesis. This covers quote-prefixed concatenation (F1).
- Product-graph relative/file imports now use `resolveRequired`; unresolved relative imports fail closed instead of being silently skipped (F2).
- Static import/export declarations are tokenized across comments/trivia and same-line statement boundaries (F3).
- Added focused self-tests for F1, escaped existing and missing relative specifiers for F2, and comment/same-line static import/export forms for F3.
- No runtime/product source, package script, workflow, or unrelated file was changed by these implementation commits.

Commit sequence on this branch:
- `1d16139328fc10416220d7f84d36ebfe4b020b28` — isolated-branch checkpoint.
- `634ace880b6b0d4807521398b27f8790a7d76df1` — scanner implementation.
- `8dc43822a64abf042ee27dec07aa8984184bc462` — F1–F3 regression tests and fail-closed resolution.
- `aed8387ae5d1df38341372aed903766e007726ac` — fixture declaration ordering correction.

Verification performed so far is remote source/blob inspection only. The guard has NOT yet been executed locally, CI has NOT been run on the new SHA, and no independent review has been performed. R-TEST-10/11 remain OPEN; P01-G closure NOT ESTABLISHED.
