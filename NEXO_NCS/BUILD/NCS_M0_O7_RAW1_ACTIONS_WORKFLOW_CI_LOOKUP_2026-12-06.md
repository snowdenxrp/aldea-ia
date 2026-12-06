# NCS M0 — RAW-1 GitHub Actions workflow CI lookup (2026-12-06)

**Branch:** `ncs-m0-p01g-template-interpolation-fix-2026-12-05`  
**Scope:** read-only verification of the already-authorized workflow change; no workflow dispatch, runtime execution, or device/store operation.

## Exact workflow change

- Workflow commit: `e9daf693ccaa394df75518becc47a92465df68db`.
- Commit message: `fix(lumina): disable persistent assistant memory in Actions`.
- Commit diff contains exactly one path: `.github/workflows/lumina-simulation.yml`.
- Current branch read-back of that path: blob `dde40bd6f0be1426d8402a5d3744c3ba26a21887`.
- The checked-in workflow no longer invokes `npm run assistants` and stages only `world-state.json` in both normal and retry paths. It retains `npm test` and `npm run simulate`.

## Fresh exact-SHA run lookup

Queried GitHub Actions runs associated with exact commit `e9daf693ccaa394df75518becc47a92465df68db` for:
- event `push`: zero associated runs returned;
- event `workflow_dispatch`: zero associated runs returned.

This is a bounded lookup, not proof that no run exists under every possible event or later commit. No run/job/log was available from these two exact-SHA queries. Therefore the workflow change is remotely present, but **CI exact-SHA is NOT VERIFIED**. Do not infer success from P01-G CI or any other SHA.

## Reconciliation / no-repeat

- Reused the existing O7 decision, anchor matrix, workflow diff and blob; no writer/package/runtime/test/source audit was repeated.
- The anchor matrix's prior statement that no push run was found is consistent with this fresh query. The additional dispatch lookup also returned none.
- No changes were made to runtime, tests, package, workflow, stores, filesystem, Termux/R1, `main`, PR #110, or protected effects.
- No workflow was dispatched or re-run.

## Gate disposition

O7 remains UNKNOWN/OPEN: the Actions workflow no longer invokes the persistent memory writer, but exact-SHA CI evidence is absent and enforcement across all relevant launchers/environments is not established. Termux/R1 and local development remain under C (no persistence, fail-closed); no physical root is selected. LP-1…LP-6 are not individually ratified; LP-2 remains blocked for Termux/local.

Global gates unchanged: P07-C UNKNOWN/BLOCKING; P05 OPEN (P05-C ratified); P09 OPEN/UNKNOWN; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL; P08 OPEN/LAYOUT UNSELECTED; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; UNKNOWN-STOP; NCS M0 INCOMPLETE. M0-only.
