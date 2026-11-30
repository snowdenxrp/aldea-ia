# NCS M0 — P01-G independent adversarial review adjudication (2026-11-30)

## Scope and authority

Documentation-only adjudication of the independent review supplied for P01-G R-TEST-10 / R-TEST-11. No runtime, test, workflow, device, or authorization changes were made. This record does not authorize implementation or commissioning.

Repository: `snowdenxrp/aldea-ia`

Reviewed implementation/test commit: `412a062b74f03b2662b34d5011887fcccaf8ba2c`

Exact file: `tests/nexo/p01g-continuity-no-bypass-guard.test.mjs`

Expected and independently fetched blob: `ccb3cdc4db5b3af51d43edf25b8dd36c2101b340` (match).

The reviewed branch currently points to a later commit `fd179a68f9507f0150f84ce394ae75bf091eb078`; that later commit is outside this adjudication. CI results for the reviewed SHA remain scoped to that exact SHA and do not establish semantic completeness of the guard.

## Adjudication

**Overall: INSUFFICIENT. R-TEST-10: OPEN. R-TEST-11: OPEN.**

The independent report's F1, F2, and F3 are supported by direct inspection of the exact fetched source and its regular expressions. These are guard-coverage defects, not proof that a production bypass is currently reachable.

### Confirmed source-level defects

1. **F1 — computed-loader detection is not fail-closed for quote-prefixed expressions.** The negative lookahead in `hasComputedLoader()` rejects only an argument whose first non-trivia character is not a quote. An argument beginning with a quoted string followed by concatenation (for example, `import("./x.mjs" + "")`) passes that lookahead. The literal-loader matcher requires the closing parenthesis after the literal, so it does not capture the full expression either. This leaves a computed loader unreported by both paths.

2. **F2 — escaped JavaScript string contents are not decoded before URL/path resolution.** The `literal` regex captures the source spelling, not the evaluated JavaScript string value. A specifier containing a JavaScript escape such as `\u002e` therefore does not necessarily resolve to the target path that Node obtains after evaluating the string. The resolver's `null` result is silently skipped by the graph expansion (`if (!target) continue`), so an unresolved relative edge can disappear without failing the guard. The existing `%2E` test does not cover JavaScript string escapes.

3. **F3 — static import/export matching is incomplete.** The static-import regex requires an import/export statement at start of line (or after newline) and does not tokenize comments as trivia around the module string. Consequently, valid forms such as `import /*c*/ "./x.mjs";`, `import a from /*c*/ "./x.mjs";`, and a same-line `; import "./x.mjs";` are outside its demonstrated coverage.

These three defects are sufficient to reject closure claims for R-TEST-10 and R-TEST-11 at this SHA.

### Not promoted to confirmed defects / remain UNKNOWN or bounded

- **F4:** Aliased, reflective, generated, and indirect loader mechanisms are outside the regex scanner's demonstrated coverage. No universal claim is made. The review's limited grep found no active product consumer for several searched forms, but that is not a complete repository-wide proof.
- **F5:** The resolver's candidate list is visibly narrower than full CommonJS resolution. The specific production impact remains unproven; do not classify as an active bypass without a relevant product-root consumer and a reproduced graph omission.
- **F6:** Symlinks are omitted by `Dirent.isFile()`; the review reports no tracked symlinks in the inspected roots. This is a bounded robustness concern, not a demonstrated current path.
- **F7:** HTML-like comments in sloppy-mode CommonJS were not tested. UNKNOWN.

The review did not establish regressions relative to the parent commit. No such claim is adopted here.

## CI and evidence interpretation

The reported 9/9 CI success for `412a062b74f03b2662b34d5011887fcccaf8ba2c` remains a fact about execution of that exact SHA only. It proves that the configured checks passed; it does not override the confirmed counterexamples or prove that R-TEST-10 / R-TEST-11 are resolved.

Do not transfer that CI result to another SHA or branch head.

## Required disposition

- Keep R-TEST-10 **OPEN**.
- Keep R-TEST-11 **OPEN**.
- Keep P01-G closure **NOT ESTABLISHED**.
- Preserve CI-VERIFIED only as exact-SHA CI evidence, not as a semantic closure claim.
- Do not change runtime, product code, tests, or workflows as part of this adjudication.
- Any future correction requires separately scoped M0 authorization, targeted regression tests for F1–F3, a new exact-SHA CI run, and a fresh independent adversarial review of that new SHA.
- AST/parser migration may be evaluated as a future technical option, but is not authorized or selected by this record.

## M0 guardrails preserved

`authorization: NOT_EVALUATED` remains unchanged. Commissioning and protected effects remain STOP. `UNKNOWN-STOP` remains in force. No M1, STEP 7 implementation, YubiKey, broad redesign, device execution, or protected effect is authorized by this review.
