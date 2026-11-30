# NCS M0 — P09 pre-read dependency reconfirmation against current HEAD

Date: 2026-11-30  
Branch: `ncs-m0-b2-chronicle-lock-release-race-2026-11-29`  
HEAD before this documentation commit: `6afe05214750e8ef7556eb8fec06ed3376edc457`  
Scope: exact-blob reconfirmation only; no caller census, implementation, runtime, tests, CI, device, or protected-store operations.

## 1. Purpose

Determine whether the already-preserved P09 pre-read/admission finding has changed on the current M0 working branch. This is explicitly not a repeat of the 188-file caller census, historical tree scans, P01-G guard review, or the 2026-11-29 P09 dependency checkpoint.

## 2. Exact current-HEAD source identity

The current branch tree resolves the following source blobs:

| Source | Current blob | Relevant fact |
|---|---|---|
| `src/nexo/application/chronicle-append.mjs` | `898c5af1e93734666e2924a675503739ed17e9bf` | `runNexoChronicleAppend` loads Chronicle and Continuity at lines 319/324 before calling `openNexoContinuityOwner` at line 335. |
| `src/nexo/application/continuity-queries.mjs` | `e1915e94e53e71d37a37952fead37ba62bdae79a` | Public query/preview functions continue to accept a raw `continuityPath` and call `loadCurrent()` directly; no D1 admission context is acquired/held in those functions. |
| `src/nexo/application/index.mjs` | `fd2f219f5f3731cb0badfe0b4ab2f26afdea14c3` | Re-exports the public Chronicle append and query/preview APIs. |
| `tests/nexo/m0-import-graph-guard.test.mjs` | `9a4e2a3ec42dcce5737555b182ca367649085405` | Enforces repository-local import-domain/classification constraints; it is not evidence of D1 runtime admission or of external/dynamic consumers being covered. |

These exact source blob IDs match the already preserved 2026-11-29 P09 pre-read dependency checkpoint. No source delta was found in this area on the current branch.

## 3. Interpretation under ratified D1–D6

The D1–D6 contract requires admission before the first persistent store read and retention through the last snapshot use/write, with Chronicle admission owned by the public application API so direct callers are covered. The observed pre-read sequence in Chronicle append and direct store reads in public query APIs do not satisfy that ordering today.

The import-graph guard has a narrower role: it constrains repository-local literal import graphs and domain boundaries. It cannot establish admission coverage, prove the external/dynamic caller universe closed, or replace the D1 runtime contract.

## 4. Dependency and authorization boundary

The existing 2026-11-29 checkpoint remains controlling for implementation readiness:
- P05-C is ratified, but P05 durable/interprocess BLOCKED enforcement and crash/successor evidence remain open.
- P07 V2.2+V2.3 and P07-A/O6/APP-OWNER/residue decisions are ratified within their documented limits; P07-C/B2 replacement-safe identity/cleanup enforcement remains UNKNOWN/BLOCKING. Mechanism remains NONE SELECTED.
- P08 mapping is ratified; effective resolver/CLI grammar/compatibility evidence remains pending.
- P09 external/dynamic/indirect consumers remain UNKNOWN/OPEN.

D1–D6 authorize implementation only within their behavior contract; they do not select the filesystem primitive, settle P05/P07, or authorize treating PID/TTL/path absence as admission identity. Therefore this reconfirmation does not authorize changing query/Chronicle runtime or adding a guessed admission mechanism.

## 5. Result

**P09 pre-read admission remains OPEN / NOT ENFORCED.** External/dynamic/indirect caller coverage remains UNKNOWN / OPEN. This is a no-delta reconfirmation, not a new defect claim and not a gate closure.

Do not repeat this exact blob/line audit unless one of the source blobs changes. Resume from the unresolved dependency decision/evidence, not by re-running the historical caller census.

No runtime, tests, workflows, CI, R1, Termux/POCO, store, bootstrap, cleanup, readmission, commissioning, or protected effect was executed. No code or test file was modified.
