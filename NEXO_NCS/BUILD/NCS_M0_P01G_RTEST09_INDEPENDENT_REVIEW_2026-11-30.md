# NCS M0 — Independent bounded review of P01-G R-TEST-09
Date: 2026-11-30

## 1. Verdict

**PASS WITH CONDITIONS** for the bounded P01-G/R-TEST-09 correction at exact code/test SHA:

`860062859b95b59265e6f1f8d0c9a3bec736a791`

**R-TEST-09 is resolved at that code/test SHA.** The public Continuity store facade no longer forwards caller-supplied `fsModule` or arbitrary option keys to the internal store. The facade's descriptor-based projection is correctly aligned with the three supported public options.

This verdict does **not** establish P09 closure, universal absence of bypasses, R1 invocation-bound evidence, P05/P07-C closure, authorization evaluation, commissioning, or NCS M0 closure. P09 remains OPEN/UNKNOWN; P07-C remains UNKNOWN/BLOCKING; P05 remains OPEN; `authorization: NOT_EVALUATED`; protected effects and commissioning remain STOP; NCS M0 remains INCOMPLETE.

## 2. Exact sources inspected

All source files below were fetched from repository `snowdenxrp/aldea-ia` at the exact code/test SHA above, except where explicitly noted.

| File | Blob SHA | Review |
|---|---|---|
| `src/nexo/core/continuity-store.mjs` | `4a32531175ca42ea2bc34513d7be0fce640abd8c` | Full source |
| `src/nexo/core/continuity-store-internal.mjs` | `129ece5a2cd3d7cbe05e6cdac1dc7be653eb46d7` | Full source |
| `tests/nexo/continuity-store-public-facade-runtime.test.mjs` | `15d54560f82da85910d7c56ecb7b5530f6d993cb` | Full test |
| `tests/nexo/p01g-continuity-no-bypass-guard.test.mjs` | `6cfd21fc9d1f1b8bbd5c30aa85d60b8eaff48bd8` | Full guard |
| `src/nexo/core/continuity-service.mjs` | `8dbb81a21139bff03b8887ae9686d19b690deb04` | Full source |
| `src/nexo/application/continuity-queries.mjs` | `e1915e94e53e71d37a37952fead37ba62bdae79a` | Full source |
| `src/nexo/application/chronicle-append.mjs` | `898c5af1e93734666e2924a675503739ed17e9bf` | Full source; relevant call sites extracted |
| `tests/nexo/support/continuity-test-support.mjs` | `b329cea29b63e8642a9d6b58aa29a248fd7af5ff` | Full source |
| `package.json` | `3e3c5c2b950ef6539a6de2e94268c38190ba5a8d` | Full source |
| `.github/workflows/nexo-deterministic-tests.yml` | `16c855ad89850a37a1131156f8bddddb86bbedb8` | Full source |

The review request itself was read from the P01-G branch (blob `77231a56c11f984250d957fb4fcc642ceed0a517`). The existing review checkpoint was read from that branch (blob `4901f390b9790c80ba25ba78bfdb7a83cfcdaf4d`).

No source files were modified. No local tests, runtime, Termux, POCO, R1, bootstrap, cleanup, readmission, or protected effects were executed.

## 3. R-TEST-09 analysis

### 3.1 Facade boundary

In `src/nexo/core/continuity-store.mjs`, `readStoreFacadeOptions`:

- permits only own string keys `filePath`, `lockDeadline`, and `lockWaitMs`;
- uses `Reflect.ownKeys`, so symbol keys are visible and rejected;
- checks the prototype is exactly `Object.prototype` or `null`;
- reads own property descriptors rather than evaluating option getters;
- rejects missing descriptors, non-enumerable properties, and accessor descriptors;
- copies descriptor values into a fresh null-prototype object;
- passes only that projected object to `createNexoContinuityStoreInternal`.

The public facade then returns a frozen object containing only `loadCurrent` and `commitIfCurrent`.

The internal implementation does accept `fsModule` and uses it for filesystem operations. The new facade projection prevents that internal seam from being supplied through the production API. The test-only helper imports the internal implementation directly, keeping fixture injection on the intended test-support path.

### 3.2 Adversarial input cases

The runtime contract test covers:
- data-valued `fsModule` rejection;
- unknown-key rejection;
- getter-valued `fsModule` rejection and explicit assertion that the getter was not evaluated;
- symbol-keyed option rejection;
- exact public method set and frozen return object;
- no store creation during facade construction and no creation after rejected options.

Source inspection confirms inherited properties are not copied. Non-plain prototypes are rejected. A Proxy can execute its own traps when inspected, as is inherent to accepting a caller-supplied Proxy; however, the facade still projects only the approved own data descriptors and does not retrieve an `fsModule` property. No Proxy-based path to inject `fsModule` into the internal options object was identified.

### 3.3 Legitimate production call sites

The requested call sites were inspected:

- `continuity-service.mjs`: passes `filePath`, `lockDeadline`, and `lockWaitMs`; its own options reader also restricts its public option surface.
- `continuity-queries.mjs`: calls the facade with `{ filePath: continuityPath }`.
- `chronicle-append.mjs`: at the continuity-store call site, passes `{ filePath: continuityPath, lockDeadline }`; its separate owner-open call uses the service API.

No legitimate option used by these inspected call sites is omitted by the facade allowlist. No production call site supplying a custom `fsModule` was found in these inspected sources.

### 3.4 Error semantics

The facade preserves the missing/invalid path contract by using `NEXO_CONTINUITY_STORE_PATH_REQUIRED` for invalid top-level input and invalid `filePath` descriptors. Other disallowed keys or descriptor/prototype failures use `NEXO_STORE_OPTIONS_INVALID`. Valid data values continue to reach the internal constructor, which retains validation for path type and lock-wait budget.

**Finding:** R-TEST-09 is resolved at SHA `860062859b95b59265e6f1f8d0c9a3bec736a791`. No additional correction is required for this specific finding based on the inspected source and runtime assertions.

## 4. P01-G guard and declared-universe boundary

The guard now canonicalizes relative, absolute, and `file://` import paths through `realpath`; includes literal static imports/re-exports, literal dynamic imports, literal CommonJS `require`, `module.require`, and `process.mainModule.require`; rejects unsupported bare/package-alias specifiers; and rejects recognized computed loader forms across the scanned product roots. It expands the product set through statically resolved local imports and checks the private store/bootstrap importer sets. It separately scans `tests/nexo/**` and confirms the internal primitives are imported there only through the test-support helper.

The workflow inspected independently invokes the guard after `npm test`, so removal of the guard from the package test command alone does not silently remove its CI invocation. The package test script also includes the guard and the public facade runtime test.

### Remaining limitations — coverage boundaries, not confirmed production bypasses

1. The guard is a source-text/regular-expression scanner, not a complete JavaScript parser or whole-program data-flow analysis. It recognizes the listed import and loader forms; arbitrary reflective access, aliased loader functions, `eval`/generated code, or other unrecognized runtime resolution patterns are not proven absent.
2. The product scan roots are `src/nexo/**`, `scripts/nexo*.mjs`, and package-script entrypoints matching the explicit `node scripts/...mjs` pattern, expanded through recognized local import edges. This is not a proof of every conceivable launcher or package entrypoint form.
3. The test-importer scan is scoped to `tests/nexo/**`; it is not a repository-wide inventory of every test directory.
4. The guard checks a declared set of workflow files and required path-filter strings. It does not establish that every external workflow, deployment launcher, installed consumer, child process, or external process is known and covered.
5. Unsupported external/package-alias forms fail closed rather than being resolved. This is a deliberate bounded policy, but it means those forms must be explicitly accounted for before expanding the declared claim.

These limitations are consistent with the existing bounded claim and the explicit UNKNOWN boundary. No live product importer using an unrecognized mechanism was demonstrated in this review. Do not describe the result as universal no-bypass or as P09 closure.

## 5. CI and validation status

The existing P01-G checkpoint records nine GitHub Actions workflow runs as SUCCESS with exact `head_sha` equal to `860062859b95b59265e6f1f8d0c9a3bec736a791`. It records the deterministic job as having run `npm test`, the independent P01-G guard, the public facade runtime contract, the foreground CLI protocol tests, and bounded cleanup regression.

This review inspected the checkpoint's recorded evidence and the workflow definition. A subsequent read-only GitHub API verification independently retrieved the check-run and workflow-run metadata for the exact code/test SHA:

- Commit: `860062859b95b59265e6f1f8d0c9a3bec736a791`.
- Check runs: **9/9 completed SUCCESS**, each with `head_sha` exactly equal to the commit above.
- Workflow runs: **9/9 completed SUCCESS**, each with the same exact `head_sha`.
- Deterministic run `46328077992`, job `141551445439`: completed SUCCESS. Job metadata confirms successful steps `Run tests`, `Run P01-G architecture guard independently`, and `Bounded temporary cleanup regression`.
- Integrated run `46328078124`: completed SUCCESS with the same exact `head_sha`.

This additional verification is metadata-level: the job step conclusions were retrieved, but the raw step logs were not independently downloaded or re-read in this pass. No local tests or runtime were executed. The CI claim is now independently confirmed as exact-SHA GitHub check/workflow metadata, not as a new execution by this reviewer and not as evidence for any other SHA or gate.

## 6. Required output

- **Verdict:** PASS WITH CONDITIONS.
- **Exact code/test SHA:** `860062859b95b59265e6f1f8d0c9a3bec736a791`.
- **R-TEST-09:** RESOLVED at that SHA.
- **Additional R-TEST-09 correction:** none identified.
- **P01-G bounded claim:** may be retained only for the declared repository roots and recognized import/loader syntax exercised by the guard and exact-SHA CI.
- **P09 / universal claim:** NOT CLOSED; external consumers, arbitrary reflective loaders, deployed launchers/processes, and out-of-universe actors remain outside the demonstrated coverage.
- **M0 gates:** unchanged. P05 OPEN; P07-C UNKNOWN/BLOCKING; P09 OPEN/UNKNOWN; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; NCS M0 INCOMPLETE.

This is an independent source review of the bounded R-TEST-09 correction and declared-claim boundary. It is not a code change, merge approval, protected-effect authorization, or M0 closure.
