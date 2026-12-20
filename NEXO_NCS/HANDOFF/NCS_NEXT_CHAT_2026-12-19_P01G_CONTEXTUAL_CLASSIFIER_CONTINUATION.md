# P01-G contextual classifier continuation — 2026-12-19

## Purpose and authority boundary

This document preserves the read-only continuation of the P01-G review. It records the exact remote anchor, the corrected defect classification, and the acceptance contract for a future minimal patch.

**No implementation change is authorized by this document.** No runtime, test, workflow, branch topology, protected object, P07-C, Lúmina, M1, STEP 7, or device changes are authorized. This checkpoint is documentation only. P01-G remains OPEN; M0 remains INCOMPLETE.

## Remote anchor verified before this checkpoint

- Repository: `snowdenxrp/aldea-ia`
- Branch: `ncs-m0-p01g-regex-context-fix-candidate-2026-12-12`
- Branch HEAD before this documentation commit: `513c2e9886366ee57dfcb664d5c7255bff4efa01`
- The branch endpoint was read directly; HEAD's parent is `7e65235d9cbc8af8272fbb6268f2707ed0490c24`.
- Published guard path: `tests/nexo/p01g-continuity-no-bypass-guard.test.mjs`
- Published guard blob read in this session: `34b4705e52f020ab88898d1d3d91e29cc98ab07d`
- The fetched function bodies for `specifiers()` and `hasComputedLoader()` were from that published guard blob.
- The Claude v3 proposal remains unincorporated. Its reported SHA-256 is `af1bca7341e3d0fafdd6bf156627cb6b245562e931ffe11d436116e60d1b2bcf`; its reported Git blob is `86c7ad3078da32b11191db804997a51760c8e6ab`. These are reported artifact identities, not proof that the temporary file is available or committed.

## Corrected technical findings

### Published guard (blob 34b4705...)

1. `specifiers()` scans identifier tokens named `require` and `import` and records literal-call arguments without consistently checking whether the identifier is a property name. Thus ordinary methods such as `obj.require("./x")` and `obj.import("./x")` can create spurious graph edges.
2. `hasComputedLoader()` treats `require(target)` and `import(target)` as opaque/computed loaders, but does not consistently distinguish ordinary object methods from loader roots. Therefore `obj.require(target)` and `obj.import(target)` can be false-positive rejections.
3. The published guard permits ordinary property access `obj.process.env` because the `process` token is followed by a dot; it rejects `obj.process()` because that token is followed by a call rather than a dot. Do not conflate these two cases.
4. `module.require("./literal-private.mjs")` is explicitly expected to be statically enumerable in the published tests.
5. The published guard's process-root check is nominal and does not validate that a `process.mainModule.require` chain is rooted directly at the identifier `process`. A prefixed chain such as `foo.process.mainModule.require("./x")` can be misclassified by the loose identifier scan.
6. These are static code-reading findings against the published blob; no new runtime test or exploit execution was performed in this continuation.

### Claude v3 proposal (not incorporated)

1. v3's `specifiers()` is unchanged, so the ordinary-method false graph edges remain.
2. v3 adds `global` to sensitive roots and addresses the demonstrated `global["process"]["mainModule"]["require"](...)` bypass. That prior demonstration is already documented and must not be repeated without new evidence.
3. v3 improves property/spread discrimination for `module` and `globalThis`.
4. v3's process handling is broader/inconsistent: it can reject property occurrences such as `obj.process.env` merely because `process` is a property. This is a precision defect, not evidence that the ordinary property is a loader.
5. The v3 ordinary-method graph issue and its process-property precision issue are distinct from the original demonstrated global-computed-root bypass.

## Required shared classification contract

The future minimal correction should make `specifiers()` and `hasComputedLoader()` consume the same contextual classification result. It must not be a universal JavaScript parser and must not weaken existing fail-closed handling for recognized sensitive roots.

### Recognized static loader forms

- Bare direct CommonJS call: `require(...)`
- Bare dynamic import operator: `import(...)`
- Exact root chain: `module.require(...)`
- Exact root chain: `process.mainModule.require(...)`

The root must be the actual identifier at the beginning of the chain, not a property embedded in a longer chain. For example, `foo.module.require(...)` and `foo.process.mainModule.require(...)` are not equivalent to the recognized root chains.

### Classification outcomes

- Recognized loader + one complete literal argument: record exactly one graph edge.
- Recognized loader + computed/non-literal argument: reject fail-closed; do not add a guessed edge.
- Ordinary property method such as `obj.require(...)`, `obj.import(...)`, `obj.process(...)`, `obj.module(...)`, or `obj.globalThis(...)`: neither create a loader edge nor trigger a loader rejection solely because of the property name.
- A property access that is not a call must not be reinterpreted as a loader call.
- Preserve independent sensitive-root checks for aliases, computed access, dynamic evaluators, loader factories, and the previously demonstrated global-root pattern.
- Static `import ... from` and `export ... from` declarations retain their existing separate handling.

### Optional chaining and computed intermediates

Do not silently normalize optional-chain or computed-intermediate forms into one of the exact recognized chains. They need explicit fail-closed behavior where they touch a recognized sensitive root or loader member. Ordinary unrelated object methods remain ordinary methods.

Acceptance fixtures must distinguish at least:
- `module?.require("./x")`
- `module?.["require"]("./x")`
- `process?.mainModule.require("./x")`
- `process["mainModule"]["require"]("./x")`
- `foo.module.require("./x")`
- `foo.process.mainModule.require("./x")`

No blanket rule should reject every optional-chain property in the source; rejection must be tied to the recognized sensitive-root context.

## Acceptance matrix for the minimal future patch

| Input class | Expected graph behavior | Expected loader decision |
|---|---|---|
| `require("./x")` | one edge | allow |
| `import("./x")` | one edge | allow |
| `module.require("./x")` | one edge | allow |
| `process.mainModule.require("./x")` | one edge | allow |
| `require(target)` | no edge | reject |
| `import(target)` | no edge | reject |
| `module.require(target)` | no edge | reject |
| `process.mainModule.require(target)` | no edge | reject |
| `obj.require("./x")` | no edge | do not reject solely by name |
| `obj.import("./x")` | no edge | do not reject solely by name |
| `obj.require(target)` | no edge | do not reject solely by name |
| `obj.import(target)` | no edge | do not reject solely by name |
| `obj.process()` | no edge | do not reject solely by name |
| `obj.process.env` | no edge | do not reject solely by name |
| `obj.module()` / `obj.globalThis()` | no edge | do not reject solely by name |
| `foo.module.require("./x")` | no root edge | not accepted as exact module root |
| `foo.process.mainModule.require("./x")` | no root edge | not accepted as exact process root |
| recognized root with optional/computed intermediate | no guessed edge | explicit fail-closed |
| bare/computed aliases of sensitive roots | no guessed edge | preserve existing fail-closed controls |

Regression fixtures must also retain comments, line breaks, template interpolations, nested templates, regex/division contexts, spread, static import/export, `eval`, `Function`, and `createRequire` coverage. Do not alter the latter controls without a separate demonstrated counterexample.

## Out-of-scope / unresolved

- R1–R4 remain unresolved limitations, not solved.
- `window`, `self`, and `this` as evaluator roots remain contract decisions.
- `.constructor`, `module.constructor._load`, `process.binding`, `process.dlopen`, `process.getBuiltinModule`, and `vm` remain outside the current bounded contract.
- `child_process` requires a separate allowlist decision because legitimate use exists in `scripts/nexo.mjs`.
- Do not widen P01-G into a general-purpose JavaScript parser or static analyzer.

## Work not to repeat without a verified delta

- Reconciliation of the historical guard blobs `34b4705...` and `9deb79f...`.
- The demonstrated `global["process"]["mainModule"]["require"]` bypass.
- Spread-tokenizer analysis and existing literal `process.mainModule.require("./x")` fixture.
- Claude's independent v3 review and previously reported probe results.
- The unrelated pre-existing `src/main.js` backslash-n syntax issue.
- Do not claim full test-suite execution, exact-SHA CI verification, P01-G closure, or M0 closure.

## Next permitted action

Continue read-only specification work and verify any new claim against the exact published guard blob or the preserved v3 diff. Once the acceptance contract is stable, prepare a minimal proposed delta for review. Any implementation, test modification, branch creation, commit/push of code, workflow change, or CI run requires separate explicit authorization.

## Status

- P01-G: OPEN.
- M0: INCOMPLETE.
- P07-C: UNKNOWN/BLOCKING.
- P05: OPEN (P05-C policy ratified; no closure).
- P09: OPEN/UNKNOWN.
- O7 active; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL; P08 implementation pending.
- This checkpoint records analysis only; it is not implementation or validation evidence.


## Additional correction: loader references and alias preservation

A shared classifier must distinguish a call from a loader reference that can escape and be invoked later. The ordinary-method exemption must not accidentally weaken the existing alias defense.

Required contextual outcomes:

- Bare `require` used as a value (not a property) remains opaque and fail-closed.
- Exact-root `module.require` used as a value (not called immediately) remains opaque and fail-closed; the existing fixture `const loader = module.require; loader("./private.mjs")` must continue to reject.
- Exact-root `process.mainModule.require` used as a value must likewise be treated as an escaping sensitive loader reference and fail closed.
- `obj.require` or `obj.import` used as an ordinary object member/method must not be rejected solely by spelling.
- A property named `require` on an unrelated receiver must not be upgraded to a sensitive loader merely because the property is passed around.
- Bare `module`, `globalThis`, and `process` alias protections remain independent of the method-name classifier. Do not weaken their existing fail-closed behavior.

A useful internal classification vocabulary for the future implementation (conceptual, not code authorized for application):

1. `ROOT_LOADER_LITERAL_CALL`
2. `ROOT_LOADER_COMPUTED_CALL`
3. `ROOT_LOADER_ESCAPING_REFERENCE`
4. `ORDINARY_PROPERTY_CALL`
5. `ORDINARY_PROPERTY_REFERENCE`
6. `SENSITIVE_ROOT_ALIAS_OR_COMPUTED_ACCESS`
7. `NOT_A_LOADER`

Both graph extraction and rejection logic should consume the same classification result. The graph extractor records only `ROOT_LOADER_LITERAL_CALL`; the rejection logic rejects `ROOT_LOADER_COMPUTED_CALL`, `ROOT_LOADER_ESCAPING_REFERENCE`, and `SENSITIVE_ROOT_ALIAS_OR_COMPUTED_ACCESS`. Ordinary property outcomes must neither add edges nor cause rejection. This vocabulary is a design aid; final names and exact token boundaries remain subject to static review and regression fixtures.


## Token-level decision procedure — tightened review draft

This section turns the shared classification contract into a bounded procedure. It is still a design specification, not an implementation or authorization to alter the guard.

### 1. Establish token context before classifying names

For each identifier token at index `i`, first determine whether it is:
- a bare identifier (not preceded by `.` or the token pair `?.`);
- a property key/member name (preceded by `.` or `?.`);
- inside executable code (including template substitutions), rather than template raw text, comments, strings, or regex literals.

The scanner must use the tokenizer's token boundaries and trivia metadata; it must not reconstruct source with regexes or search raw substrings. Comments and line breaks are trivia for member-chain adjacency, but line-break metadata must remain available where JavaScript grammar makes it relevant.

### 2. Recognize only complete root chains

A candidate root chain is recognized from its left edge, not from a matching suffix:
- `require`: bare identifier, followed immediately in token sequence by `(`.
- `import`: bare identifier, followed by `(`, and not `import.meta`; static import declarations are handled by the separate static-from path.
- `module.require`: bare `module`, then ordinary dot, then identifier `require`.
- `process.mainModule.require`: bare `process`, then ordinary dot + `mainModule`, then ordinary dot + `require`.

A candidate is not an exact root if its left edge is itself a property/member access, e.g. `foo.module.require` or `foo.process.mainModule.require`. Never classify by finding `module.require` or `process.mainModule.require` as a suffix.

### 3. Distinguish invocation from reference escape

After recognizing the complete loader expression:
- If the next token is `(`, classify the expression as a call. A single string token followed by the matching immediate `)` is a literal call; all other argument shapes are computed/non-literal and fail closed.
- If the expression is not immediately called, classify it as an escaping loader reference and fail closed. This preserves `const loader = require`, `const loader = module.require`, and `const loader = process.mainModule.require`.
- A property expression whose receiver is not an exact sensitive root, such as `obj.require`, remains an ordinary property reference/call and is not rejected solely by spelling.

The current bounded grammar does not prove arbitrary alias flow. It must preserve the existing explicit bare-root and exact-root reference protections without claiming to resolve general JavaScript bindings.

### 4. Handle computed and optional access at the root boundary

When a bare sensitive root is followed by a computed member access or optional-chain boundary in a loader-bearing path, do not reinterpret it as an ordinary method and do not guess a graph edge. Classify it as sensitive-root computed/optional access and fail closed. Required examples include:
- `module["require"](...)`, `module?.require(...)`, `module?.["require"](...)`;
- `process["mainModule"].require(...)`, `process?.mainModule.require(...)`, `process.mainModule["require"](...)`;
- `global["process"]["mainModule"]["require"](...)` as an already-demonstrated regression that must remain rejected.

Do not broaden this into a blanket rejection of optional chaining on unrelated receivers. `obj?.require(...)` and `obj?.import(...)` remain ordinary property operations unless another independently recognized sensitive root is present.

For a computed/optional chain that touches a sensitive root but cannot be parsed unambiguously by the bounded token grammar, fail closed. Never convert it into a literal edge.

### 5. Keep dynamic import separate from property names and static declarations

- Bare `import("./x")` is a dynamic-import operator and may contribute a literal edge.
- `obj.import("./x")` and `obj?.import("./x")` are ordinary method calls: no edge and no loader rejection solely by name.
- `import.meta` is not a loader call.
- Static `import ... from "./x"` and `export ... from "./x"` remain on their existing declaration scanner path. The dynamic-call classifier must not consume or reinterpret those declarations.
- A bare dynamic `import(target)` is a computed loader and fails closed; a property call `obj.import(target)` does not.

### 6. Single-source classification invariant

The implementation, if separately authorized, should produce one classification result per relevant token position and have both consumers use it:
- graph extraction records only `ROOT_LOADER_LITERAL_CALL`;
- rejection logic rejects `ROOT_LOADER_COMPUTED_CALL`, `ROOT_LOADER_ESCAPING_REFERENCE`, and `SENSITIVE_ROOT_ALIAS_OR_COMPUTED_ACCESS`;
- `ORDINARY_PROPERTY_CALL`, `ORDINARY_PROPERTY_REFERENCE`, and `NOT_A_LOADER` create no graph edge and no loader rejection.

No independent name-only scan may remain in either consumer, because that would recreate the current disagreement between graph extraction and rejection.

### 7. Minimum fixture matrix before calling the correction implementation-ready

The future tests must assert both `specifiers(source)` and `hasComputedLoader(source)` for each applicable case, not just one side:
- bare literal/computed `require` and `import`;
- exact-root literal/computed `module.require` and `process.mainModule.require`;
- bare and exact-root escaping references, including later alias invocation;
- ordinary `obj.require`, `obj.import`, `obj.process`, `obj.module`, `obj.globalThis` as calls, references, literal arguments, and computed arguments;
- prefixed suffixes `foo.module.require` and `foo.process.mainModule.require`;
- optional/computed variants on both sensitive roots and unrelated receivers;
- static import/export-from, `import.meta`, comments, newlines, template substitutions/nesting, spread, and the existing regex/division adversarial fixtures;
- existing `eval`, `Function`, `createRequire`, `global` computed-root, and bare-root alias regressions unchanged.

Each negative ordinary-property fixture must prove both absence of a graph edge and absence of a loader rejection. Each sensitive-root fixture must prove the expected fail-closed result. A test that checks only one consumer is insufficient.

### 8. Readiness gate

The specification is implementation-ready only when the exact token sequences for ordinary dot, optional chain, computed bracket, call opener, argument, and closing delimiter are mapped against the actual tokenizer output; all existing alias fixtures are accounted for; and every matrix row has an unambiguous expected result. After that, implementation still requires explicit authorization, followed by focused tests, full relevant test suite, exact-SHA CI, and independent review. Until those occur: P01-G OPEN; M0 INCOMPLETE.


## Exact tokenizer representation and confirmed consumer disagreement

A second static pass over the exact published guard blob `34b4705e52f020ab88898d1d3d91e29cc98ab07d` confirms the token-level details that the future classifier must use:

- The tokenizer emits punctuation one character at a time. Optional chaining `?.` is therefore two punctuation tokens: `?` followed by `.`; computed access uses `[` and `]`; calls use `(` and `)`.
- Whitespace and comments are discarded as trivia. A block comment containing a line terminator sets `lineBreakBefore` for the next emitted token. A line comment also leaves a line-break boundary. The classifier can use adjacent token indices for member chains, but must not treat source offsets as contiguous.
- Identifier tokens carry exact identifier spelling; strings, regex literals, and template raw segments have distinct token types. Template substitutions are recursively emitted as executable tokens.
- The existing `hasComputedLoader()` local `isProperty` recognizes both `.` and the token triple `?`, `.`, identifier. This is a useful existing primitive, but it is not sufficient by itself to validate a complete root chain.

The exact current consumer mismatch is now explicit:
1. `specifiers()` does not test whether `require` is a property before recording a literal `require(...)` edge. It therefore records an edge for `obj.require("./x")`, and likewise for the exact-root/prefixed ambiguity.
2. `specifiers()` does not test whether `import` is a property before recording a literal dynamic-call edge. It can record an edge for `obj.import("./x")` and `obj?.import("./x")`. Its special-case for a following dot only handles `import.meta` by syntax shape, not general member context.
3. `hasComputedLoader()` treats any `require(target)` as computed even when `require` is a property on an ordinary receiver; this can reject `obj.require(target)`.
4. `hasComputedLoader()` treats any `import(target)` as computed even when `import` is a property on an ordinary receiver; this can reject `obj.import(target)` and `obj?.import(target)`.
5. Its `require` reference branch rejects property references broadly, so `obj.require` can be rejected even though it is not an exact-root loader reference.
6. The token scan sees `module` and `process` occurrences by spelling without validating the left edge of their chains. Therefore exact-root and prefixed-suffix cases must be classified separately; a suffix match is insufficient.

This confirms that the minimal fix cannot be a one-line `isProperty` check in only one consumer. The same root-aware classifier must be used by both consumers, and the test matrix must assert their joint behavior.


## Regression matrix — exact expected outcomes

The following matrix is derived from the current published function bodies and is the minimum joint contract for the correction. “Edge” means the exact literal specifier appears in `specifiers(source)`; “Reject” means `hasComputedLoader(source)` returns true.

| Source | Expected edge | Expected reject | Classification |
|---|---:|---:|---|
| `require("./x")` | yes | no | bare root literal call |
| `require(target)` | no | yes | bare root computed call |
| `import("./x")` | yes | no | dynamic import literal call |
| `import(target)` | no | yes | dynamic import computed call |
| `module.require("./x")` | yes | no | exact module-root literal call |
| `module.require(target)` | no | yes | exact module-root computed call |
| `process.mainModule.require("./x")` | yes | no | exact process-root literal call |
| `process.mainModule.require(target)` | no | yes | exact process-root computed call |
| `const x = require` | no | yes | bare loader escaping reference |
| `const x = module.require` | no | yes | exact-root loader escaping reference |
| `const x = process.mainModule.require` | no | yes | exact-root loader escaping reference |
| `obj.require("./x")` | no | no | ordinary property literal call |
| `obj.require(target)` | no | no | ordinary property computed-argument call |
| `obj.import("./x")` | no | no | ordinary property literal call |
| `obj.import(target)` | no | no | ordinary property computed-argument call |
| `obj?.require("./x")` | no | no | optional ordinary property call |
| `obj?.import(target)` | no | no | optional ordinary property call |
| `obj.process()` | no | no | ordinary property call |
| `obj.module.foo` | no | no | ordinary property chain |
| `foo.module.require("./x")` | no | no | prefixed suffix, not exact root |
| `foo.process.mainModule.require("./x")` | no | no | prefixed suffix, not exact root |
| `foo.module.require(target)` | no | no | ordinary prefixed property call |
| `foo.process.mainModule.require(target)` | no | no | ordinary prefixed property call |
| `module["require"]("./x")` | no | yes | computed sensitive-root access |
| `module?.require("./x")` | no | yes | optional sensitive-root access |
| `process.mainModule["require"]("./x")` | no | yes | computed sensitive-root access |
| `process?.mainModule.require("./x")` | no | yes | optional sensitive-root access |
| `import.meta` | no | no | import meta, not loader |
| `import a from "./x"` | yes | no | static import declaration |
| `export { a } from "./x"` | yes | no | static re-export declaration |

### Important nuance: references vs call receivers

A token classifier must not treat every occurrence of a sensitive spelling as equivalent:
- The property token in `obj.require` is not a reference to the host loader.
- The root expression in `module.require` is the host loader and must remain opaque if it escapes without an immediate call.
- The bare `require` identifier is itself an escaping loader reference when not a property name.
- A property call on an unrelated receiver stays ordinary even when its argument is a nonliteral expression.
- A suffix such as `foo.module.require` is not promoted to an exact root merely because its final tokens match.

### Classification precedence

For each candidate, apply the following precedence to avoid overlapping rules:
1. Exclude non-code token contexts (comments, strings, regex, template raw text).
2. Determine whether the candidate token is a property name; if so, do not classify it as a bare `require` or `import` operator.
3. If the candidate is a root name (`module`, `process`, `globalThis`, `global`), establish whether it is itself bare or a property of another receiver before applying existing root-alias/computed-root safeguards.
4. Match the entire allowed loader chain from its left edge. Do not match suffixes.
5. Distinguish immediate call from escaping reference.
6. For calls, distinguish one decoded string literal argument from all other expressions.
7. Feed the same classification to graph extraction and rejection logic.

The matrix intentionally does not claim that every JavaScript alias is resolved. Existing fail-closed handling for bare roots and exact-root escaping references remains the contract. Any extension to binding-aware alias analysis is a separate scope decision.

### Existing-test coverage gap confirmed

The published test file has explicit coverage for literal and computed bare/exact-root loaders, aliases, comments, optional computed access, and an ordinary `object.eval()` method. It does not contain direct `obj.require()` / `obj.import()` fixtures or prefixed suffix fixtures. Those omissions explain why the current consumer disagreement can persist without an existing assertion failing. This is a test-coverage finding, not evidence that a new test run was performed.
