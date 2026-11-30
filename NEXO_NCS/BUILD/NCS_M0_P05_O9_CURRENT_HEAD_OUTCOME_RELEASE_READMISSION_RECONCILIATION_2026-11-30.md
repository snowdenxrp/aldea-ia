# NCS M0 — O9 current-HEAD reconciliation: business outcome, release, readmission

Date: 2026-11-30  
Branch: `ncs-m0-b2-chronicle-lock-release-race-2026-11-29`  
HEAD before this documentation unit: `261ce1dc28cbe2ef012e0d4514c994c02544e1be`  
Scope: exact current-source/test reconciliation of O9a–O9c. No test execution or implementation.

## 1. Normative oracle reused

The ratified O9 contract separates:
- O9a: business persistence outcome from lock-release outcome;
- O9b: release result must not be interpreted as authority for a new acquisition/readmission;
- O9c: readmission only after an approved procedure.

The reconciled O1–O9 matrix (blob `44559bd80a6872cdc0a6a4621953de0d7facba6b`) marks O9a PARTIAL, O9b GAP, O9c GAP. P05-C and the owner's P05 O6/G5 decision prohibit automatic recovery/readmission; incident-specific reclasification requires express owner decision and an approved evidence record. This report does not reopen that decision or invent a recovery procedure.

## 2. Exact current-HEAD evidence

| Source | Blob |
|---|---|
| `src/nexo/core/continuity-store-internal.mjs` | `c13cfc2b14d46880307b73179bac9f9134dae894` |
| `src/nexo/core/chronicle-store.mjs` | `a239e50a1d9420337864d84f22c31391858cb820` |
| `tests/nexo/continuity-store.test.mjs` | `b434443a3ff970e100273ddfa6f5fabc0c1fbe4f` |
| `tests/nexo/chronicle-store.test.mjs` | `de93c0e84cba9da1eb7ba6cfa8a5342ce1460c84` |

## 3. O9a — business persistence vs release

### Continuity

- `commitIfCurrent` preserves the business result and attaches a separate `lockRelease` field.
- Persistent release failure returns `status: failed`, `persistenceStatus: committed`, `storeRevision`, and `lockRelease: {status: failed, ...}`.
- The test verifies the canonical file's committed revision independently while the unresolved lock remains.

### Chronicle

- `initialize` and `append` return a blocked public handoff when release is failed/not-owned/unknown, while separately exposing `persistenceStatus` and `storeRevision`.
- The test verifies that the append is actually persisted even though public handoff is blocked and the lock remains.

**Disposition O9a: PARTIAL, corroborated by current code and test assertions.** This is not a PASS for P05 or proof of durable BLOCKED/readmission behavior.

## 4. O9b — release is not readmission authority

### Continuity

The release helper may retry a transient cleanup failure and reports the distinct state `released_after_retry` with `initialCode`. Tests verify that this status is distinct from the business commit and that the lock directory is gone after retry. Persistent release failure is surfaced separately and blocks the current handoff.

The store method returns after release; no automatic second acquisition is visible in the inspected `initialize`/`commitIfCurrent` paths. However, the test suite does not establish that a caller or independent invocation cannot interpret a successful release/retry result as permission to re-enter after a prior UNKNOWN/BLOCKED incident. The process-local `lockReleaseFailures` marker and P05 durability gaps remain relevant.

### Chronicle

Chronicle's release helper returns `released`, `failed`, `not_owned`, or `unknown`; the inspected helper does not expose Continuity's `released_after_retry` state. The public methods block when release is failed/not-owned/unknown and preserve persistence outcome separately. The tests cover persistent failure and not-owned outcomes, but do not demonstrate an O9b successor/readmission boundary.

**Disposition O9b: GAP remains.** The distinct release metadata is useful partial evidence, but it is not an admission token and does not prove that subsequent acquisition/readmission is governed by durable P05 state. No test or source evidence closes the successor boundary.

## 5. O9c — readmission only after approved procedure

The owner-ratified O6/G5 policy establishes:
- no automatic recovery/readmission;
- PID, lock, token, TTL, timestamp, or absence alone cannot authorize reclasification;
- an incident-specific owner decision and evidence dossier are required;
- no general recovery procedure was approved by that policy.

The current source has no approved incident-resolution workflow that can turn durable BLOCKED into an admissible state. Stale lock errors require explicit recovery; tests manually remove fixtures as test cleanup, which is not a product recovery protocol.

**Disposition O9c: GAP / NOT IMPLEMENTED.** Policy/authority is defined; the operational procedure and enforcement evidence are not.

## 6. Consolidated O9 state

| Subcriterion | Current evidence | Disposition |
|---|---|---|
| O9a | Separate persistence and lockRelease fields; tests observe committed bytes despite blocked handoff | PARTIAL |
| O9b | Release statuses are distinct; no successor/readmission proof, no durable P05 state | GAP |
| O9c | Owner incident decision required; no approved executable procedure | GAP |
| O9 | Composite criterion depends on all subcriteria | PARTIAL; not closed |

## 7. Safety and no-promotion record

No tests were run. No code, tests, workflows, CI, Termux/POCO, stores, bootstrap, lock cleanup, readmission, commissioning, or protected effects were modified or executed. Test-fixture cleanup is not evidence of an approved product recovery path.

Gates unchanged: P05/B3 OPEN/GAP/UNKNOWN; P07-C/B2 UNKNOWN/BLOCKING; O9 PARTIAL; O1/O2/O5/O6 remain open/gapped as previously recorded; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; NCS M0 INCOMPLETE.

## 8. Next permissible work

Do not repeat the O9a assertions. O9b/O9c cannot be closed by adding another assertion around the current process-local release result. They depend on P05 durable BLOCKED and the already-ratified incident-specific authority/procedure boundary. Preserve the gap until the mechanism and procedure are explicitly resolved and authorized; do not infer readmission from a successful lock removal or retry.
