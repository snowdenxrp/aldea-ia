# P01-G tokenizer regex coverage inspection — 2026-12-01

## Scope
Continue the narrowly scoped P01-G tokenizer correction. No tokenizer or test source files have been modified in this inspection. Preserve M0 scope; do not expand into M1, STEP 7, redesign, or unrelated implementation.

## Verified remote baseline
- Repository: `snowdenxrp/aldea-ia`
- Branch: `ncs-m0-p01g-f1-f3-correction-2026-11-30`
- Remote HEAD before this checkpoint: `224bf10eb210ed088fb2651f0387077039cc8db4`
- This matches the user's reported local/remote checkpoint.
- Prior checkpoint: `NEXO_NCS/BUILD/P01G_TOKENIZER_REGEX_DIAGNOSIS_2026-12-01.md`

## Inspection completed
User supplied complete output for:
- `sed -n '1,110p'`: tokenizer initialization and lexical branches.
- `sed -n '90,190p'`: remaining tokenizer logic, `specifiers()`, `hasComputedLoader()`, and resolver.
- `sed -n '190,280p'`: product-root graph construction and F1/F2/F3 test fixtures.
- `sed -n '280,420p'`: remaining F3 assertions and architecture/workflow checks.

## Confirmed tokenizer behavior
The scanner currently handles whitespace/newlines, line and block comments, single/double-quoted strings with escape decoding, template literals, identifiers, and otherwise emits punctuation one character at a time. There is no regex-literal scanning branch. A slash-delimited regex such as `/'/g` can therefore expose the apostrophe to the ordinary string-literal branch and cause a false unterminated-string failure.

## Existing coverage that must be preserved
- `module.require()` and `process.mainModule.require()` literal edges are discovered.
- Computed forms of those CommonJS loaders fail closed.
- Comment-separated literal dynamic/CommonJS loaders remain visible and are not misclassified as computed.
- Comment-separated computed `import()` / `require()` fail closed.
- F1: quote-prefixed concatenated dynamic import and CommonJS loader expressions fail closed and are not mistaken for literal graph edges.
- F2: JavaScript escape decoding occurs before resolution; unresolved escaped relative imports fail closed.
- F3: static import/export declarations are recognized across comments and same-line statement boundaries.
- Resolver tests cover absolute paths, file URLs, relative paths, query strings, fragments, percent-encoded path segments, and unsupported package-import aliases.
- Product/test import boundaries, package scripts, workflow triggers, and npm test inclusion are asserted later in the file.

## Coverage gap and implementation constraints
The identified gap is specifically lexical handling of JavaScript regex literals. No additional generic import-graph tests are needed. Add focused regression coverage for:
1. The reported regex containing an apostrophe: `/'/g`.
2. Escaped regex delimiters (for example, `/\\//`).
3. Character classes containing slash or quote characters.
4. Regex flags after the closing delimiter.
5. Division expressions that must remain punctuation/operators, not be swallowed as regex.
6. Existing static, literal-dynamic, and computed-loader behavior remaining unchanged.

A conservative lexical-context rule is required to distinguish regex literals from division. The scanner should handle escaped delimiters, backslashes, character classes, and flags, and fail closed on unsupported malformed lexical constructs. Do not implement a full JavaScript parser and do not weaken or rewrite `specifiers()`, `hasComputedLoader()`, resolver behavior, product roots, or existing tests without evidence of necessity.

## Next action
Inspect the exact remaining test invocation/context only if needed, then design the minimal regression cases and tokenizer change. Do not edit files until the proposed lexical rule and fixtures are explicit. After implementation, run syntax validation, the focused P01-G test, relevant surrounding tests, review the diff, run `git diff --check`, commit, push, and verify the exact remote SHA.

## Continuity
Do not repeat the completed source inspections listed above. Continue from this checkpoint and the latest verified remote HEAD. Never claim local or remote preservation without checking it.
