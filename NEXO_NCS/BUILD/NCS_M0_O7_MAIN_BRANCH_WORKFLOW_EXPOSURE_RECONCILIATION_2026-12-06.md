# NCS M0 — O7 main-branch workflow exposure reconciliation (2026-12-06)

**Scope:** read-only comparison of the already-reviewed isolated O7 workflow change against `main`, plus reuse of existing Actions run evidence.  
**No-repeat:** no writer/package/source audit, no runtime or store I/O, no workflow dispatch, no merge, no main/PR #110 change, no Termux/R1 operation.

## 1. Exact finding: isolated change is not present on main

The isolated branch `ncs-m0-p01g-template-interpolation-fix-2026-12-05` contains the authorized workflow edit:
- workflow commit: `e9daf693ccaa394df75518becc47a92465df68db`;
- branch workflow blob: `dde40bd6f0be1426d8402a5d3744c3ba26a21887`;
- no `npm run assistants` step;
- only `world-state.json` is staged in both save paths.

The current `main` read-back still has:
- workflow blob: `e11a11b5101c992396737f3520c427c2c6c4f350`;
- step `npm run assistants`;
- `git add world-state.json .lumina-assistant-memory.json` in both normal and retry save paths;
- schedule trigger every five minutes and `contents: write`.

Therefore the isolated branch edit is **not effective on main**. Do not describe O7's Actions enforcement as deployed merely because the isolated branch commit exists.

## 2. Historical runtime evidence reused (not a new execution)

GitHub Actions workflow `Lúmina — simulación persistente`, workflow id `361760078`:
- Run `44416570907` (#6659), scheduled, completed/success. Its job checked out exact head `8fa316b660468194df749706d1b071e7520efc05`. The fetched job log confirms `npm run assistants` / `node scripts/assistants.mjs` executed, then `git add world-state.json .lumina-assistant-memory.json`, committed, and pushed `Actualizar estado de Lúmina` to `main`. Resulting commit `8686bdb49729007cfa7376538b893a0eacae6c50` changes both `.lumina-assistant-memory.json` and `world-state.json`.
- Run `44528132107` (#6661), scheduled, completed/failure. Its job checked out `8686bdb49729007cfa7376538b893a0eacae6c50`; step `Ejecutar diagnóstico de asistentes` failed, and simulation/save steps were skipped. This is a failure signal, not proof of a new memory write.
- Run `44455678242` (#6660) was also returned as scheduled/completed/failure for the same workflow; detailed job evidence was not fetched in this reconciliation.

The successful run log timestamps are 2026-11-18 UTC; the failure run log timestamps are 2026-11-19 UTC. These are historical execution facts, not proof of a run at the current date. They establish that the old main workflow did execute the persistent writer and publish the memory file at least once.

## 3. Branch divergence — merge prohibited

GitHub compare of `main` against the isolated branch returned:
- status: `diverged`;
- isolated branch ahead: 4,695;
- isolated branch behind: 750.

This comparison is not a safe merge basis. No merge, cherry-pick, rebase, force update, workflow dispatch, or modification of `main` was attempted. Preserve the user's explicit boundary: do not touch `main` or PR #110. Any future deployment decision requires a separately reviewed, minimal integration path on the actual current base; do not transplant the whole branch.

## 4. O7 adjudication

- The isolated workflow change is remotely present and its exact blob is verified.
- The current `main` workflow remains configured to run the persistent writer and publish the memory file.
- Historical Actions evidence confirms at least one successful execution of that writer/save path on `main`.
- No claim is made that a scheduled run is executing at this instant; latest-run enumeration by workflow/branch is not exposed by the available GitHub action set in this reconciliation.
- No new CI run for the isolated workflow commit was found in the prior exact-SHA push and workflow_dispatch lookups.

**Disposition:** O7 remains UNKNOWN/OPEN and the Actions no-persistence policy is NOT EFFECTIVE ON MAIN. The isolated change is not deployment evidence. Do not mark O7 PASS or CI-VERIFIED.

## 5. Next safe action

1. Keep the isolated branch and this evidence intact; do not merge it into the divergent `main`.
2. Before any integration, identify the intended current M0 base and the smallest reviewable change set that preserves all existing main history and owner boundaries. This requires a separately authorized integration plan; it is not performed here.
3. Obtain CI for the exact integration SHA only after that authorized integration exists.
4. Keep Termux/R1 and local persistence disabled/fail-closed; no physical Lúmina root is selected.
5. Return to P07-C B2/O4 and B3/O1/O2/O5 only with new admissible evidence; do not repeat the existing candidate/crash-cut/traceability/D2 audits.

## 6. Global gate state

NCS M0 **INCOMPLETE**. O7 UNKNOWN/OPEN; P07-C UNKNOWN/BLOCKING; P05 OPEN (P05-C ratified); P09 OPEN/UNKNOWN; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL; P08 OPEN/LAYOUT UNSELECTED. `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; UNKNOWN-STOP. M0-only.
