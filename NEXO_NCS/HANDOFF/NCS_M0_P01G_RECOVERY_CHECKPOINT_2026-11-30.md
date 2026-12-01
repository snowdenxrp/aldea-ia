# NCS M0 — P01-G recovery checkpoint (2026-11-30)

## Purpose

Durable recovery point for the P01-G F1–F3 work. This checkpoint records verified repository state and the safe next steps. It does not claim implementation, test closure, CI success, or P01-G PASS.

## Repository and local worktree

- Repository: `snowdenxrp/aldea-ia`
- Local worktree reported by the operator: `~/aldea-ia-p01g`
- Local branch: `ncs-m0-p01g-no-bypass-implementation-2026-11-28`
- Local HEAD: `2d92afa00ba552e8603d041da87171d89956b5a1`
- Local HEAD subject: `docs(NCS M0): reaffirm closure priority and scope`
- `git status --short --branch`: clean; branch was reported `[behind 73]`.
- `git rev-list --left-right --count HEAD...origin/ncs-m0-p01g-no-bypass-implementation-2026-11-28`: `0 73`.
- The local HEAD does not contain `tests/nexo/p01g-continuity-no-bypass-guard.test.mjs`; `git ls-tree -r --name-only HEAD | grep -E 'p01g|P01G'` returned no matches.
- The local `package.json` test script does not invoke the P01-G guard test.
- No local files were changed by the fetch or inspection commands.

## Remote branch state

- Remote branch: `ncs-m0-p01g-no-bypass-implementation-2026-11-28`
- Fetched remote HEAD: `fd179a68f9507f0150f84ce394ae75bf091eb078`
- The remote branch is 73 commits ahead of local HEAD and contains 46 changed files relative to local HEAD (2524 insertions, 789 deletions).
- Those changes include workflows, runtime/product code, continuity services, tests, and P01-G material. Do not merge, pull, rebase, or fast-forward the entire branch as a shortcut: its scope exceeds the current F1–F3 authorization.
- SSH direct authentication to GitHub succeeded as `snowdenxrp`. `ssh-add -l` reported no active authentication agent; this did not prevent direct key authentication or the subsequent successful fetch.

## P01-G evidence and adjudication

The remote branch history includes the guard introduction and subsequent guard/test changes. The latest guard-test modification identified in the inspected history is `412a062b74f03b2662b34d5011887fcccaf8ba2c`.

Independent adjudication commit:
- `ffb7d6ed0e9ea627b47a94ca876933a258ddb7c1`
- Reviewed exact implementation/test SHA: `412a062b74f03b2662b34d5011887fcccaf8ba2c`
- Exact reviewed test blob: `ccb3cdc4db5b3af51d43edf25b8dd36c2101b340`
- Result: INSUFFICIENT; F1/F2/F3 confirmed; R-TEST-10 OPEN; R-TEST-11 OPEN; P01-G closure NOT ESTABLISHED.
- CI 9/9 on `412a062b74f03b2662b34d5011887fcccaf8ba2c` is evidence for that exact SHA only and cannot be transferred to any other SHA.

Confirmed defects:
1. F1: computed-loader detection misses quote-prefixed expressions followed by concatenation, e.g. `import("./x.mjs" + "")`.
2. F2: source spelling of JavaScript string literals is not decoded before path resolution; escaped relative specifiers can be missed, and unresolved relative edges may be silently skipped.
3. F3: static import/export matching does not adequately handle comments/trivia around module strings or same-line statements.

F4–F7 remain UNKNOWN or bounded; they are outside the ratified scope. Do not expand implementation into those areas without new explicit authorization. AST/parser migration was not selected or authorized.

## Ratified scope and guardrails

The user ratified correction of F1–F3 only, limited to the P01-G import-graph guard and its tests. Authorized work includes targeted implementation changes, regression tests, and local/CI validation for this scope only.

Not authorized:
- runtime/product code changes;
- workflow changes;
- unrelated gates or broad redesign;
- branch-wide integration of the 73 commits;
- device operations;
- M1, STEP 7 implementation, YubiKey, commissioning, or protected effects.

Preserve:
- `authorization: NOT_EVALUATED`;
- commissioning/protected effects STOP;
- UNKNOWN-STOP;
- NCS M0 remains INCOMPLETE until its evidence and gates are actually satisfied.
- Never claim PASS from documentation. CI-VERIFIED applies only to the exact SHA tested.

## Safe continuation

1. Keep the local worktree untouched until its ancestry and the exact intended source baseline are established.
2. Do not merge or fast-forward the remote implementation branch wholesale.
3. Inspect the minimum necessary historical commits/files to identify the authorized P01-G implementation baseline and its dependencies.
4. Establish a clean, isolated implementation branch whose changes are limited to the guard and its tests. Preserve the ratified scope and avoid importing unrelated runtime/workflow changes.
5. Add targeted regression tests for F1, F2, and F3; run only the relevant tests first.
6. Commit and push substantive changes, then verify the exact remote SHA.
7. Run CI against that exact SHA and obtain a fresh independent adversarial review before considering R-TEST-10/11 closure.
8. Update M0 status only with evidence actually obtained.

This checkpoint is documentation only. It records no implementation or test execution and does not alter authorization.
