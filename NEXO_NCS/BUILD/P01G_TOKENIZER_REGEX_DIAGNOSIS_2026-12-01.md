# P01-G tokenizer regex-literal diagnosis checkpoint — 2026-12-01

## Scope
Continue the narrowly scoped P01-G tokenizer correction on branch `ncs-m0-p01g-f1-f3-correction-2026-11-30`. This remains NCS M0 work only. Do not expand into M1, STEP 7, redesign, or unrelated implementation.

## Verified Git baseline
- Repository: `snowdenxrp/aldea-ia`
- Branch: `ncs-m0-p01g-f1-f3-correction-2026-11-30`
- Baseline commit: `189d6e3a1667203b32a8d4bcf8956d2d227d249e`
- GitHub comparison of the branch against that commit returned `identical`, ahead 0 / behind 0.
- Baseline commit message: `test(nexo): correct P01-G F2 escape fixtures`
- User reported the temporary diagnostic edit was restored, its backup removed, and local `git status --short` was empty.
- No tokenizer correction has been applied yet.

## Diagnosis under investigation
The reported P01-G failure is caused by the lexical scanner treating an apostrophe inside a JavaScript regular-expression literal as the start of a quoted string. Example source fragment:

```js
const quote = value => "'" + String(value).replace(/'/g, "'\\\\''");
```

The current scanner handles whitespace, line/block comments, single/double-quoted strings, template literals, identifiers, and otherwise emits punctuation one character at a time. It has no regular-expression-literal branch. Therefore the slash-delimited regex body can be misread as a JavaScript string and trigger `unescaped line terminator in JavaScript string literal`.

This diagnosis still requires implementation-level regression tests and execution of the relevant test commands before it can be considered proven/closed.

## Existing guard behavior that must remain intact
Inspection of `tests/nexo/p01g-continuity-no-bypass-guard.test.mjs` confirms downstream token consumers:
- `specifiers()` discovers static import/export specifiers, dynamic literal `import()`, and literal `require()` calls.
- `hasComputedLoader()` fails closed for computed `import()` / `require()` and recognizes `createRequire()`.
- Existing fixtures cover comment-separated literal and computed loaders, `module.require`, `process.mainModule.require`, F1 concatenated loaders, F2 escaped specifiers and unresolved relative imports, and F3 import/export declarations across comments and statement boundaries.
- Do not exclude files, weaken coverage, or alter these downstream functions without a demonstrated necessity.

## Next actions
1. Inspect the remaining F3 assertions and test invocation context (continue from the local file; do not repeat completed source inspections).
2. Design a conservative lexical-context rule to distinguish regex literals from division operators.
3. Ensure regex scanning handles escaped delimiters, escaped backslashes, character classes `[...]`, and optional flags.
4. Add focused regression fixtures for the reported `/'/g` case and division cases, plus regexes containing escaped slashes and bracket classes.
5. Preserve import/export and loader detection semantics.
6. Run `node --check`, the focused P01-G test, and relevant surrounding tests.
7. Review the diff, run `git diff --check`, commit the code/tests/evidence, push, and verify the exact remote commit/SHA before claiming preservation.

## Continuity rule
Preserve meaningful progress, decisions, commands/results, and handoff instructions incrementally in Git. Never claim a change is committed or remotely verified unless the corresponding GitHub state has been checked. If the chat ends, resume from this checkpoint and the latest verified commit; do not repeat completed inspections or audits.
