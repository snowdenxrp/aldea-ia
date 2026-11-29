# NCS M0 — Chronicle lock release race correction (2026-11-29)

## Scope and provenance

Owner authorization: the user explicitly instructed in this conversation, “Corrige y continúa en el cierre de M0”. This authorizes this bounded Chronicle correction and its regression test under the existing M0 V2.1 boundary; it does not ratify B2, authorize P07-C commissioning, or permit protected effects.

- Work branch: `ncs-m0-b2-chronicle-lock-release-race-2026-11-29`
- Exact base SHA: `501964b081b5929b3dcb980ceb45e9b995517a9a`
- Code/test snapshot before this report: `6988fb9e99f8530a08701d0fc0544a7dac6eefd9`
- Scope: correct the Chronicle lock acquisition race exposed by the Node 22 CI failure `ENOTEMPTY` while removing the test's temporary root. No Continuity changes, no workflow changes, no R1/Termux/POCO work, no protected-object operations.

## Diagnosis

At `src/nexo/core/chronicle-store.mjs`, `acquireLock()` treated a confirmed missing `owner.json` as permission to immediately retry `mkdir(lock)`.

That state is ambiguous in time: it can mean an incomplete lock directory is being initialized, or the current owner has removed its owner record and is still recursively removing the lock directory. A competing process could therefore create a replacement lock directory while the previous owner's recursive `rm(lock)` was still in progress. The competing creation could interfere with recursive removal and leave content behind, consistent with the observed `ENOTEMPTY`.

This diagnosis is based on the concrete code path and is now covered by a deterministic release-gap test. The previous CI log alone did not identify the residual entry, so it was not treated as proof of this cause.

## Correction

In the Chronicle `ownerRead.status === "not_owned"` branch:

1. Stat the lock directory before retrying acquisition.
2. If the directory is already absent (`ENOENT`), retry `mkdir`.
3. If it still exists without an owner record, wait using the existing bounded lock deadline and retry.
4. If directory inspection fails for another reason, fail closed with `NEXO_CHRONICLE_LOCK_STATE_UNKNOWN`.

This prevents a contender from creating a new lock directory during the previous owner's in-flight recursive removal. It preserves the existing bounded wait and fail-closed behavior; it does not add stale-lock reclamation or destructive recovery.

## Regression test

Added a deterministic test to `tests/nexo/chronicle-store.test.mjs`:

- Initialize a Chronicle document.
- Pause the first append's lock release after removing `owner.json`, while leaving the lock directory present.
- Start a second append and confirm it observes the missing owner record and still-existing directory.
- Resume release.
- Require both appends to commit, both operation keys to persist at revision 2, and no lock directory to remain.

The probe is bounded; it does not hang indefinitely if the expected directory inspection is absent.

## Remote preservation

- Implementation commit: `79c86350f0b4ff72002b26841d89ecefb026b2c0`
- Regression test commit: `86aff15c9097589488482739ba6c83564b34ef0e`
- Bounded test-probe correction: `6988fb9e99f8530a08701d0fc0544a7dac6eefd9`
- Current code/test blobs: Chronicle source `a239e50a1d9420337864d84f22c31391858cb820`; Chronicle test `de93c0e84cba9da1eb7ba6cfa8c5342ce1460c84`.
- Remote compare against base: 3 commits ahead, 0 behind; exactly two files changed (Chronicle source and its test).

## Validation status — CI-VERIFIED PASS (2026-11-29)

GitHub Actions run [46324636724](https://github.com/snowdenxrp/aldea-ia/actions/runs/46324636724), job `141540486384`, workflow `Nexo M0 — integrated acceptance regression`:

- Branch: `ncs-m0-b2-chronicle-lock-release-race-2026-11-29`.
- Exact checked-out and tested HEAD: `74452d987bda950c5e442d8014458571e6bc37c8` (matches the expected branch HEAD).
- Workflow conclusion: `success`; job conclusion: `success`.
- Steps 5–9 all completed successfully: canonical continuity admission/store; reconstruction/protected transition contracts; Chronicle store/runtime/public entrypoints; crash cuts/owner recovery; goal verification/outcome classification.
- Job logs explicitly show `Nexo Chronicle store contract tests passed`, `Nexo Chronicle owner-backed runtime tests passed`, and the independent entrypoint contract passed.
- Node: `v22.23.5`; runner: Ubuntu 26.04.1.

This establishes exact-SHA CI success for the integrated workflow and the included regression sequence. It does not prove the target Termux/POCO runtime or the outstanding B2/P07-C oracles. No residual-directory workaround or retry was added; the original test sequence passed as written.

## Gate impact

This correction is a bounded implementation/test delta only. It does not prove R1–R5 reachability, R-OBJ/R-NAME, APP-OWNER/FS-OWNER, actor classification, P07-C, P05/B3 durability, P09, or exact-SHA CI. B2/P07-C remains UNKNOWN/BLOCKING; B3/P05 remains OPEN; P09 remains OPEN/UNKNOWN; `authorization: NOT_EVALUATED`; commissioning and protected effects remain STOP; NCS M0 remains INCOMPLETE.
