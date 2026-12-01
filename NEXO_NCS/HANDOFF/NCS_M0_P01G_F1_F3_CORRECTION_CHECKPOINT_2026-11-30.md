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
