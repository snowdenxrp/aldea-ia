# P01-G template interpolation fix — independent review request (2026-12-05)

## Review authority and exact target

The repository owner explicitly designated Claude as the independent reviewer and approver for this code-and-test diff, under the ratified NCS M0 V2.1 authorization.

- Repository: `snowdenxrp/aldea-ia`
- Branch: `ncs-m0-p01g-template-interpolation-fix-2026-12-05`
- Exact code/test commit to review: `1322a8e8a4a0ff4964c11f242c0f8a9b4f75d94c`
- Parent: `b7f6dba6cb3272c4ae4a9151e731653728901fd8`
- Target file: `tests/nexo/p01g-continuity-no-bypass-guard.test.mjs`
- Target blob: `39eb72bf60ce042d77bc420fe5a1918a7a449aac`
- Scope: one test/guard file only; no runtime files, workflows, dependencies, or production callers changed.

Review the exact commit above, not a later branch HEAD if it contains only documentation. Do not modify the repository or create commits during review.

## Defect being corrected

The previous tokenizer treated an entire template literal as one opaque token. Executable code inside `${...}` was therefore invisible to both `specifiers()` and `hasComputedLoader()`. The prior adjudication already confirmed this defect; do not repeat the old caller grep or re-adjudicate the unchanged original blob.

## Proposed implementation

- Template raw text is emitted as an opaque `template` token.
- Each `${...}` expression is recursively scanned as JavaScript.
- Each interpolation tracks its own brace depth and lexical context.
- Strings, comments, regex literals, and nested template literals are consumed by their lexical scanners and therefore do not prematurely close the interpolation.
- The interpolation's closing brace is consumed as a boundary, not exposed as an executable token.
- Existing module-loader extraction and computed-loader fail-closed checks consume the resulting token stream.

## New regression fixtures

The diff adds checks for:
1. Literal dynamic import inside an interpolation is extracted.
2. Computed `import(target)` inside an interpolation is rejected by the computed-loader guard.
3. Computed `require(target)` inside an interpolation is rejected.
4. A nested template interpolation exposes its inner literal import.
5. Loader-like text in template raw text remains opaque.
6. Object braces and a closing brace inside a string do not terminate interpolation scanning.
7. A closing brace inside a comment does not terminate interpolation scanning.
8. A closing brace inside a regex literal does not terminate interpolation scanning.

Existing F1–F3 and regex fixtures remain in the file and must continue passing.

## Required independent review

Please inspect the complete diff against the parent and return a written decision with one of these exact outcomes:

- **APPROVE** — the scanner change is correct and sufficiently conservative for the declared P01-G syntax/roots; or
- **REQUEST CHANGES** — enumerate each concrete defect, false positive/negative, missing regression, or scope concern, with exact lines and a proposed correction.

Specifically assess:
- Correct handling of escaped backticks, escaped `${`, backslash parity, and template raw text.
- Nested templates and nested interpolations.
- Brace depth for object literals, blocks, and nested expressions.
- Braces inside strings, line/block comments, regex literals, and regex character classes.
- Regex-vs-division context at the start and within interpolations.
- Whether token boundaries can accidentally join a loader keyword to syntax outside the interpolation.
- Whether computed `import()`, `require()`, and `createRequire()` remain fail-closed when nested.
- Preservation of prior F1–F3/regex behavior and absence of raw-template false positives.
- Whether malformed or unsupported syntax fails conservatively rather than silently omitting a loader.

Do not approve based only on the new fixtures. Look for adversarial JavaScript lexical cases not explicitly covered.

## Verification boundary

The exact code/test commit `1322a8e8a4a0ff4964c11f242c0f8a9b4f75d94c` has three GitHub Actions workflow runs associated with its push SHA, all completed successfully:

- Run `47578659939`: STEP 4 semantic validation; `tests/nexo/final-semantic-validator.test.mjs`.
- Run `47578659914`: STEP 5 outcome classification; outcome-classifier, restart-reconstruction, and protected-transition tests.
- Run `47578659877`: bounded mission admission and restart continuity; includes orchestrator/runtime/effect-adapter/restart, continuity-contract/store/migration, and chronicle tests.

These are useful adjacent regression signals, but **none executes `tests/nexo/p01g-continuity-no-bypass-guard.test.mjs` or the full `npm test` suite**. The focused guard and full suite have not yet been executed on this patch. Do not infer PASS from these three successful runs or from historical CI. The previous run `47481071757` belongs to a different SHA and is not evidence for this patch.

After independent review approval, the owner/maintainer must run the focused guard test and the relevant broader suite, then obtain CI evidence for the exact resulting code/test SHA. Any review-driven code/test changes require a new exact-SHA review.

## NCS boundaries

This work remains M0-only. No M1, STEP 7, device/Termux/POCO, YubiKey, commissioning, or protected effects. Keep `authorization: NOT_EVALUATED`, UNKNOWN-STOP, and all existing global gates unchanged. NCS M0 remains INCOMPLETE until all gates are closed with exact evidence.



## SECOND REVIEW RESULT AND MINIMAL FOLLOW-UP PATCH (2026-12-05)

Claude's independent review returned **REQUEST CHANGES** for target `d347443639cfb62a257c437dbe01944ce343b822`. The sole blocking finding was that E1–E8 used `assert.throws(fn, undefined)`, which proves only that some exception occurred. Claude executed the focused guard against base and target exports (both exit 0), probed the expected exception messages, R–U, H-3 and H-4, and ran two scratchpad mutants. It did not run full `npm test` or CI.

Observed expected errors:
- E1: `unterminated JavaScript template literal`
- E2: `unterminated JavaScript template interpolation`
- E3: `unterminated JavaScript string literal`
- E4: `unterminated block comment in product source`
- E5: `unterminated JavaScript regular expression literal`
- E6: `unterminated JavaScript template interpolation`
- E7: `unterminated JavaScript template literal`
- E8: `unterminated JavaScript template interpolation`

A minimal correction was made on the same isolated branch:
- New commit: `40abc93d57d672afaabffeb398b37ed4a8e7b899`
- New guard blob: `aca865e7fdc13f2375fb46cc1c9db775e7e22dca`
- Each E1–E8 fixture now asserts its corresponding expected error message.
- No runtime, workflows, dependencies, or production callers changed.
- GitHub read-back verified the new blob and assertion block; this is not execution evidence.

Claude's prior findings remain: R–U behaved as expected and were sensitive to the tested escape mutants; H-2 corrected the diagnostic context; H-3 was pre-existing and unchanged; H-4 propagates RangeError at the observed 8,000 nesting depth. No regressions were identified in the tested scope.

**Required next step:** narrow independent follow-up review of exact SHA `40abc93d57d672afaabffeb398b37ed4a8e7b899`, checking E1–E8 assertion specificity and confirming no collateral diff. After that, execute focused guard and broader suite on the corrected SHA and obtain applicable exact-SHA CI. Until then P01-G remains OPEN and NCS M0 INCOMPLETE. No M1/STEP 7/commissioning/protected effects.
