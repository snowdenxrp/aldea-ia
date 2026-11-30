# NCS M0 — Independent review request: P01-G R-TEST-09 facade options correction

**Reviewer requested:** Claude (independent adversarial review)  
**Repository:** `snowdenxrp/aldea-ia`  
**Branch:** `ncs-m0-p01g-no-bypass-implementation-2026-11-28`  
**Exact code/test SHA:** `860062859b95b59265e6f1f8d0c9a3bec736a791`  
**Previous reviewed code/test SHA:** `68bb9469cac6f186c637f84a0d4a5417655d1446`  
**Current branch HEAD:** documentation-only descendants exist after the exact code/test SHA; review code at `8600628...`, not a later documentation commit.

## 1. Review scope

Review only the bounded R-TEST-09 correction to the production Continuity store facade and its runtime regression test. The owner has already approved the P01-G test modifications within the existing M0 V2.1 authorization boundary. This request is for independent review, not new implementation authorization.

Changed files in the correction:
1. `src/nexo/core/continuity-store.mjs`
   - source commit `adff0478fab1b627802c701e3e2884baaacd30fb`
   - blob `4a32531175ca42ea2bc34513d7be0fce640abd8c`
2. `tests/nexo/continuity-store-public-facade-runtime.test.mjs`
   - test commit / exact code-test SHA `860062859b95b59265e6f1f8d0c9a3bec736a791`
   - blob `15d54560f82da85910d7c56ecb7b5530f6d993cb`

The preceding review finding is recorded as R-TEST-09 in `NCS_M0_P01G_TEST_REVIEW_CHECKPOINT_2026-11-29.md` (latest report commit `62648ecbca225ee376fc0e66ce9d6abc2080f30a`).

## 2. Finding being corrected

At the previous SHA, the production facade passed the complete options object to `createNexoContinuityStoreInternal(options)`. The internal constructor accepts `fsModule`, so callers of the production facade could replace the filesystem implementation used for locking and persistence. The service-level owner API has its own narrower allowlist, but the store facade itself did not.

This did not demonstrate a first-creation method bypass or an existing production caller using `fsModule`; it demonstrated an unintended public injection surface inconsistent with the test-only use of the internal dependency seam.

## 3. Intended correction

The production facade now performs descriptor-safe validation/projection before invoking the internal constructor:
- allowed keys: `filePath`, `lockDeadline`, `lockWaitMs`;
- rejects `fsModule`, unknown keys, symbol keys and non-plain prototypes;
- rejects accessor/non-enumerable properties without evaluating getters;
- retains test-only filesystem injection through `tests/nexo/support/continuity-test-support.mjs`, which imports the internal module directly;
- retains the public output shape of exactly `loadCurrent` and `commitIfCurrent`, frozen.

The runtime test adds negative cases for a data-valued `fsModule`, unknown key, getter-valued `fsModule` (asserting the getter is not evaluated), and symbol-keyed option. It also retains the no-create-on-construction assertion.

## 4. Required adversarial review questions

1. Does the allowlist preserve all legitimate in-repository production call sites at SHA `8600628...`? Inspect at minimum `continuity-service.mjs`, `continuity-queries.mjs`, and `chronicle-append.mjs`; report any omitted valid option.
2. Can any caller still inject `fsModule` through the production facade, including via inherited keys, symbols, getters, proxies, prototype tricks, or option spreading?
3. Are `filePath`, `lockDeadline`, and `lockWaitMs` copied as own enumerable data properties only, without executing accessors?
4. Does the new validation preserve existing error semantics for missing/invalid `filePath` and invalid options?
5. Does the test genuinely fail on the previous implementation and pass on the new one? Are the negative assertions sufficiently discriminating?
6. Is internal filesystem injection still reachable only from the intended test-support import path within the declared product/test graph?
7. Does this correction change or weaken the ratified P01-G first-publication boundary, the load-only owner API, or any existing store-lock behavior?
8. Identify any remaining limitation, but distinguish a coverage boundary from a demonstrated production bypass.

## 5. Exact-SHA CI evidence

All nine GitHub Actions runs completed SUCCESS with `head_sha` exactly `860062859b95b59265e6f1f8d0c9a3bec736a791`:
- deterministic persistence tests: [46328077992](https://github.com/snowdenxrp/aldea-ia/actions/runs/46328077992), job `141551445439`;
- integrated M0 acceptance: [46328078124](https://github.com/snowdenxrp/aldea-ia/actions/runs/46328078124), job `141551438607`;
- bounded mission admission/restart: [46328078000](https://github.com/snowdenxrp/aldea-ia/actions/runs/46328078000);
- canonical mission status: [46328078016](https://github.com/snowdenxrp/aldea-ia/actions/runs/46328078016);
- STEP 4: [46328078030](https://github.com/snowdenxrp/aldea-ia/actions/runs/46328078030);
- STEP 5: [46328078062](https://github.com/snowdenxrp/aldea-ia/actions/runs/46328078062);
- Chronicle: [46328078059](https://github.com/snowdenxrp/aldea-ia/actions/runs/46328078059);
- repair crash cuts: [46328078066](https://github.com/snowdenxrp/aldea-ia/actions/runs/46328078066);
- effect/settlement: [46328078077](https://github.com/snowdenxrp/aldea-ia/actions/runs/46328078077).

The deterministic job log confirms `npm test`, the independent P01-G guard, the public facade runtime contract, positive/expired/mismatched foreground CLI tests and bounded cleanup all passed. The integrated job completed steps 5–9 successfully. CI runner: Ubuntu 26.04.1, Node `v22.23.5`.

CI is evidence of execution, not a substitute for this independent review.

## 6. Output required

Return:
- verdict: `PASS`, `PASS WITH CONDITIONS`, or `INSUFFICIENT`;
- exact SHA and blobs actually inspected;
- findings with severity, exact file/line and a minimal counterexample;
- whether R-TEST-09 is fully resolved;
- whether any additional correction is required before the bounded P01-G claim can be retained.

Do not modify code, tests, workflows, PRs or branches. Do not merge. Do not run Termux/POCO/R1, access real stores, bootstrap, cleanup, readmit, commission or perform protected effects. Do not claim P09 overall or NCS M0 closed. Preserve UNKNOWN-STOP and `authorization: NOT_EVALUATED`.
