# NCS M0 — P01-G exact-SHA adversarial review request

**Requested reviewer:** Claude (independent adversarial source review)  
**Repository:** `snowdenxrp/aldea-ia`  
**Branch:** `ncs-m0-p01g-f1-f3-correction-2026-11-30`  
**Current remote branch HEAD:** `53c41988e256edcf4ed7fb921629ed0675f21c17`  
**Exact code/test commit to inspect:** `890195980ceac813b4ae7cccd07136589f842250`  
**Guard file:** `tests/nexo/p01g-continuity-no-bypass-guard.test.mjs`  
**Guard blob:** `a5e5d2e6ec1ed17d6b561471ca68a3075c9f0265`  
**Exact-SHA CI evidence:** run [47481071757](https://github.com/snowdenxrp/aldea-ia/actions/runs/47481071757), `head_sha=d59e2b14f5870470da7dc72d9b5a42a75ad7f263`, completed/success.  
**CI relationship:** compare confirms `89019598...` is an ancestor of `d59e2b14...`; the 17 intervening commits change only the BUILD handoff and STATUS, not code, tests, or workflows. Two further commits from `d59e2b14...` to current HEAD `53c41988...` also change only those two documents. Do not describe the CI run as attached to SHA `89019598...`; it is exact for `d59e2b14...` with the same code/test tree.

## Review scope

Perform a fresh adversarial source review of the exact guard blob and its F1–F3/regex-tokenizer corrections. Do not repeat the already-resolved R-TEST-10/R-TEST-11 review against the old SHA `412a062...`; review the current exact blob above.

A preliminary source inspection identified a potential coverage gap requiring independent adjudication:

- In `tokenize()`, the template-literal branch (around lines 163–173) consumes the entire backtick-delimited literal as one opaque `template` token.
- It does not tokenize JavaScript expression substitutions `${...}`.
- `specifiers()` and `hasComputedLoader()` inspect the token stream, so loader calls inside a template substitution are invisible to both.
- Minimal examples to assess:
  ```js
  const value = `${import("./module.mjs")}`;
  const computed = `${import(target)}`;
  ```
- This establishes a scanner blind spot by source inspection, not an observed production caller or confirmed product bypass.

## Questions requiring an adversarial answer

1. Are F1, F2 and F3 correctly handled by the current tokenizer/scanner and tests?
2. Do the regex-literal handling and its fixtures represent valid JavaScript regex literals, including escaped delimiters, character classes, flags, and division operators?
3. Does treating an entire template literal as opaque miss valid dynamic imports or CommonJS loaders inside `${...}` expressions?
4. If template substitutions are not supported, does the guard fail closed or silently omit their loader calls? Is this compatible with the ratified P01-G/P09 claim?
5. What is the smallest regression fixture that distinguishes safe handling from this gap?
6. Is the correct bounded disposition to parse template expressions or conservatively reject/mark UNKNOWN any template substitution in declared product roots until supported?
7. Identify any other concrete false-negative counterexample in the exact source. Distinguish scanner limitations from actual production importers.
8. State the precise supported syntax and remaining out-of-scope boundaries. Do not claim universal absence of computed, reflective, aliased, generated, external, or out-of-universe loaders.

## Required output

- Verdict: `PASS`, `PASS WITH CONDITIONS`, or `INSUFFICIENT`.
- Exact SHA and blob inspected.
- Findings with severity, exact file/line, minimal counterexample, and impact on the bounded claim.
- Explicit disposition of F1/F2/F3 and regex coverage.
- Explicit disposition of the template-interpolation issue.
- Minimal corrective acceptance criteria if a finding remains.

## Restrictions

Do not modify code, tests, workflows, branches, PRs, or owner decisions. Do not merge. Do not execute Termux/POCO/R1, real stores, bootstrap, cleanup, readmission, commissioning, or protected effects. This request is for independent review only; it grants no implementation or operational authority.

**Current gate state:** P01-G remains OPEN pending remaining acceptance and independent-review criteria; P09 OPEN/UNKNOWN; P05 OPEN; P07-C UNKNOWN/BLOCKING; E2/E3 PARTIAL; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; NCS M0 INCOMPLETE.
