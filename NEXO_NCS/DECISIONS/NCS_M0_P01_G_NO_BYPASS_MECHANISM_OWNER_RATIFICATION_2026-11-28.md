# NCS M0 — P01-G/P09 no-bypass mechanism: owner ratification

**Date:** 2026-11-28  
**Branch:** `ncs-m0-active-closure-2026-11-28`  
**Decision type:** explicit owner ratification of the bounded implementation mechanism  
**Scope:** NCS M0 only; P01-G first-creation authorization boundary and its P09 caller coverage.

## 1. Owner decision

The owner explicitly ratifies the implementation mechanism presented in the readiness record `NEXO_NCS/BUILD/NCS_M0_P01_G_P09_NO_BYPASS_IMPLEMENTATION_READINESS_2026-11-28.md`.

The ratified mechanism is:

1. Encapsulate first-creation/write-capable primitives so the general production API and store factory do not expose them.
2. Preserve one declared production first-creation entrypoint behind the existing owner-confirmed CLI ceremony. Caller-supplied I/O, booleans, tokens, digests, PIDs, environment variables, or self-asserted capabilities are not operator identity or authorization.
3. Make ordinary owner/store opening load-only. A missing store remains STOP/UNKNOWN; no implicit initialization, empty-store creation, or legacy-memory migration is permitted in the M0 open path.
4. Remove public compatibility re-exports and programmatic exports that bypass or impersonate the production ceremony, including the bootstrap service export and the injectable CLI runner where it is not constrained to the command entrypoint/test support.
5. Add a dedicated architectural no-bypass guard covering the declared P09 universe: static imports, re-exports, package scripts/entrypoints, and supported dynamic-import forms. The guard must state its limits and must not claim universal absence of computed imports or external consumers.
6. Preserve existing real filesystem/store contract tests using temporary fixtures. Isolate test support from production roots; do not delete or weaken existing tests merely to satisfy the guard. Add separate no-bypass tests and obtain independent review of test changes.
7. Keep bootstrap terminal: no owner creation, Chronicle opening, mission admission, dispatch, or protected effect.

## 2. Implementation authority and boundaries

This ratification selects the above mechanism for implementation as M0 work under the owner's already-recorded NCS M0 V2.1 authorization. Implementation is limited to the ratified P01-G/P09 scope, on a new child branch from the active closure branch. PR #110 and PR #111, their heads, and unrelated branches must remain untouched.

This decision does **not**:
- ratify P07 V2.3 or any P07 mechanism;
- authorize a new R1 capture/window, access to or modification of the protected Continuity object, bootstrap against the real destination, commissioning, or protected effects;
- close P01-G, P09, P05, P07-C, E2/E3, B1/O8, or any other gate merely by documentation;
- authorize Lúmina work, M1, STEP 7, or broad redesign;
- permit weakening existing tests or broadening claims beyond the declared P09 universe.

## 3. Required implementation/evidence discipline

- Reconcile only the exact P09 roots/callers already declared; do not repeat completed broad audits absent new evidence.
- Record the child branch base SHA and every changed path/blob.
- Run only the tests justified by the ratified change; preserve raw results and bind them to the exact commit SHA.
- CI is CI-VERIFIED only when an actual CI result is associated with that exact SHA.
- Unknown, unclassified, changed, corrupt, ambiguous, or unsupported states remain STOP/UNKNOWN.
- Save each material decision, finding, command/result summary, and checkpoint in Git before advancing; verify the commit and file contents from the remote branch.

## 4. Gate state at ratification

This decision authorizes the bounded implementation; it is not implementation evidence.

- P01-G rule: RATIFIED; implementation: NOT YET IMPLEMENTED / GAP.
- P09 general caller universe: OPEN / UNKNOWN.
- P09 bootstrap no-bypass: GAP / UNKNOWN.
- P05: OPEN.
- P07-C: UNKNOWN / BLOCKING.
- E2/E3: PARTIAL / NOT CLOSED.
- B1/O8: UNKNOWN.
- `authorization: NOT_EVALUATED`; commissioning and protected effects STOP.
- **NCS M0 remains INCOMPLETE.**

## 5. Source basis

The decision is grounded in the exact-blob reconciliation and implementation inventory in the readiness record cited above. That record is the implementation target; this decision does not authorize substituting a materially different design without a new owner decision.
