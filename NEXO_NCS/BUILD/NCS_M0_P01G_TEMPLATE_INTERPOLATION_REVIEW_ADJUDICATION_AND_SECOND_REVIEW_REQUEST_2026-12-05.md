# P01-G template interpolation review adjudication and second review request (2026-12-05)

## Exact patch target

- Repository: `snowdenxrp/aldea-ia`
- Branch: `ncs-m0-p01g-template-interpolation-fix-2026-12-05`
- Code/test patch commit: `d347443639cfb62a257c437dbe01944ce343b822`
- Parent patch commit: `0da5e99d4de9b3bf4739472898e766f911375bc6`
- Original scanner implementation under review: `1322a8e8a4a0ff4964c11f242c0f8a9b4f75d94c`
- Target file: `tests/nexo/p01g-continuity-no-bypass-guard.test.mjs`
- New target blob: `f3c64601ec9dfb2eba192fd4b6b9f63434863ae4`
- Scope remains one test/guard file. No runtime, workflows, dependencies, or production callers changed.

## Independent review received from Claude — original disposition preserved

The owner supplied an independent adversarial review of the scanner patch. Its disposition was **REQUEST CHANGES**. The review found no bypass or false negative in the exercised cases and assessed the interpolation scanner as functioning on the reviewed code SHA, but identified missing permanent fail-closed assertions and minor diagnostic/maintenance issues.

Findings and owner disposition:

1. **H-1 — medium, permanent malformed-input coverage missing.** Claude externally exercised malformed inputs E1–E8 and observed that all throw, but the repository had no permanent assertions proving fail-closed behavior. **Accepted for correction:** add E1–E8 permanent `assert.throws` fixtures.
2. **H-2 — low, incorrect/duplicated template diagnostic.** The `hadInterpolation` variable led to two identical unterminated-template errors and dead branching. An interpolation missing its closing brace could be reported as an unterminated template literal. **Accepted for correction:** remove `hadInterpolation`; distinguish an unterminated interpolation when a nested template scan occurs within an interpolation; assert the E2 diagnostic.
3. **H-3 — low, pre-existing false positive.** `obj.import(x)` may be classified as a computed loader because the scanner does not check a preceding dot. The same behavior exists in the base commit. **Owner decision: ACCEPT AND DOCUMENT; do not change scanner behavior.** This is fail-closed overblocking, not a bypass.
4. **H-4 — low, recursion limit.** Around 8,000 nested templates can produce a JavaScript `RangeError: Maximum call stack size exceeded`; 2,000 worked in the external check. **Owner decision: ACCEPT AND DOCUMENT; do not rewrite recursion.** The failure remains an exception (fail-closed).
5. **H-5 — informational, invalid predecessor.** Commit `d3a0b48b` contained broken escape handling; commit `1322a8e8` corrected it. **Owner decision: exclude `d3a0b48b` as valid evidence; retain `1322a8e8` as the corrected scanner baseline.**

Additional external evidence reported by Claude:
- Matrix A–AD: 30 cases, zero mismatches.
- Escape cases R–U were exercised externally; these are now promoted into permanent repository fixtures.
- E1–E8 all threw in the external run; they are now promoted into permanent repository fixtures.
- Comparison across 209 JavaScript files: 208 identical; one difference in `src/main.js` where the corrected tokenizer extracted six specs from a regex-containing template; that file is outside the guard's declared product roots. No new errors were reported.
- Depth 2,000 worked; depth 8,000 threw `RangeError`.
- Focused test passed on the reviewed tree; Claude did not run `npm test`, did not verify workflows/CI for the reviewed SHA, and did not validate a reference JS parser.
- These are statements of the supplied review, not newly repeated tests in this patch.

## Patch applied

Two code/test commits were added on top of the reviewed baseline:
- `0da5e99d4de9b3bf4739472898e766f911375bc6`: corrected the diagnostic path and removed the redundant `hadInterpolation` branch.
- `d347443639cfb62a257c437dbe01944ce343b822`: added permanent E1–E8 fail-closed fixtures and R–U escape-parity fixtures.

The permanent E1–E8 assertions require every malformed source to throw. E2 additionally requires the diagnostic `unterminated JavaScript template interpolation`. R–U assert escaped `${` remains raw, an escaped backtick does not hide a later interpolation, even backslash parity leaves the interpolation active, and a paired backslash does not prevent a later real import after the template closes.

## Verification boundary

- GitHub confirms the branch is two commits ahead of the prior checkpoint `2eb45d26adc3a5c240201ff3eaa2817f6d2f14cc`, zero behind; the only code/test file changed is the guard file.
- The new code/test tip is `d347443639cfb62a257c437dbe01944ce343b822`; guard blob is `f3c64601ec9dfb2eba192fd4b6b9f63434863ae4`.
- Three adjacent workflows were observed starting on the new SHA. They do not establish execution of the P01-G guard or `npm test`; their final results must not be used as acceptance evidence for this patch.
- No local Termux test, focused guard test, or full `npm test` has been run from this session. No CI exact-SHA acceptance is claimed.
- The previous workflow runs on `1322a8e8` and other SHAs are not transferable.

## Second independent review requested

Claude is designated by the owner as the independent reviewer/approver. Review the complete diff from `1322a8e8a4a0ff4964c11f242c0f8a9b4f75d94c` through `d347443639cfb62a257c437dbe01944ce343b822`, including the two patch commits. Return **APPROVE** or **REQUEST CHANGES**, with exact lines and concrete reasoning.

Specifically verify:
- E1–E8 are genuinely malformed and each assertion proves an exception rather than an empty token stream.
- E2 reports the intended unterminated-interpolation diagnostic.
- R–U source strings encode the intended runtime JavaScript byte-for-byte and assert the intended loader visibility/opacity.
- The diagnostic change does not misclassify valid nested templates or create a false-negative path.
- H-3 and H-4 remain documented/accepted without code changes.
- Existing interpolation, regex, and F1–F3 behavior is preserved.
- No unrelated scope expansion occurred.

Do not repeat the old tokenizer diagnosis, A–AD matrix, 209-file comparison, or earlier caller search unless this new diff creates a concrete reason. Do not edit the repository during review.

## NCS boundaries

M0 only. No M1, STEP 7, device/Termux/POCO, YubiKey, commissioning, or protected effects. Keep `authorization: NOT_EVALUATED`, UNKNOWN-STOP, P01-G OPEN, P07-C UNKNOWN/BLOCKING, P05 OPEN, P09 OPEN/UNKNOWN, and NCS M0 INCOMPLETE.


## SECOND INDEPENDENT REVIEW RESULT — REQUEST CHANGES (2026-12-05)

Reviewer Claude inspected exact target `d347443639cfb62a257c437dbe01944ce343b822` against base `1322a8e8a4a0ff4964c11f242c0f8a9b4f75d94c`. Result: **REQUEST CHANGES**. The sole blocking issue was insufficient E1–E8 assertions: `assert.throws(fn, undefined)` accepts any thrown exception and therefore does not establish the expected fail-closed lexical error.

Execution evidence reported by Claude (Node v22.23.5): focused guard passed on both base and target exports; probes exercised E1–E8, R–U, H-3 and H-4; two scratchpad mutants tested R–U sensitivity. Full `npm test` and CI were not run.

Expected E1–E8 messages were recorded and assertions strengthened accordingly:
- E1 template literal; E2 template interpolation; E3 JavaScript string; E4 block comment; E5 regex literal; E6 template interpolation; E7 template literal; E8 template interpolation.
- Follow-up code/test commit: `40abc93d57d672afaabffeb398b37ed4a8e7b899`.
- New test blob: `aca865e7fdc13f2375fb46cc1c9db775e7e22dca`.
- GitHub read-back confirmed the exact updated blob and assertions. This does not constitute execution of the new version.

Non-blocking findings retained: R–U behaved as expected and detected the tested escape mutations; H-2's diagnostic distinction is corrected; H-3 remains pre-existing and unchanged; H-4 propagates a RangeError at 8,000 nested templates. No regression was identified in the reviewed scope.

**Next action:** request a narrow independent follow-up review of SHA `40abc93d57d672afaabffeb398b37ed4a8e7b899`, limited to E1–E8 assertion specificity and collateral-diff confirmation. Then run the focused guard and relevant broader suite on the corrected SHA, followed by applicable exact-SHA CI. P01-G remains OPEN; NCS M0 remains INCOMPLETE. M0-only boundaries remain unchanged.



## FOLLOW-UP REVIEW RESULT — APPROVE FOR E1–E8 ONLY (2026-12-05)

Claude reviewed exact follow-up target `40abc93d57d672afaabffeb398b37ed4a8e7b899` and blob `aca865e7fdc13f2375fb46cc1c9db775e7e22dca`. Result: **APPROVE**, explicitly limited to the prior E1–E8 assertion-specificity finding.

Evidence reported:
- All eight fixture-specific expected-error regexes matched the actual tokenizer messages.
- A negative control using a deliberately mismatched pattern was rejected.
- The eight-element fixture/pattern pairing and assertion loop were checked.
- Focused guard executed on an export of exact SHA `40abc93...` and exited 0.
- Diff was limited to the E1–E8 assertion block plus documentation; no runtime, workflow, dependency, or production caller changes.
- R–U were not rerun in this follow-up, as explicitly scoped; previous review results remain the available evidence.
- Full `npm test` and CI were not executed.

The prior REQUEST CHANGES on `d347443...` is resolved for its sole blocking finding. This limited approval is not a P01-G closure or M0 PASS. Next validation: execute focused guard and relevant broader suite on exact SHA `40abc93...`, then obtain applicable exact-SHA CI. Keep P01-G OPEN and NCS M0 INCOMPLETE until all closure criteria are met.
