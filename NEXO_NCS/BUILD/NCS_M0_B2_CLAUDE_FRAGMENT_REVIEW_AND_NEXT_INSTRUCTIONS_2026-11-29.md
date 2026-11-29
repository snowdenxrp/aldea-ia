# NCS M0 B2 — Claude fragment review and next instructions
Date: 2026-11-29
Branch: `ncs-m0-b2-claude-delta-reconciliation-2026-11-29`

## 1. Incoming Claude report — disposition

Claude's latest report is retained as a fragment-limited review, not as a new repository audit. Claude explicitly lacked access to the branch, the cited commit beginning `9430fb`, the cross-review document, and the normative COVERED/RAW definitions. Its line references are approximate and its removed-operation inventory is incomplete by construction.

Claude's verdict is **B2 UNKNOWN/BLOCKING**. This is consistent with the current NCS state. It does not establish impossibility, exploitability, or runtime behavior.

The report raises/retains:
- R1/R2: Continuity release path-based recursive rm and retry without token revalidation.
- R3/R4: Chronicle release and acquire-cleanup path-based recursive rm.
- R5: Continuity acquire-cleanup analogue (Claude marked pending because its fragment was absent).
- mkdir(lock) → writeFile(owner.json) transient ownerless directory.
- Chronicle readLockOwner catches errors and may collapse unreadable/invalid owner into null/not_owned on release; UNKNOWN error code not propagated there.
- R-OBJ and R-NAME not demonstrated by path-based code; APP-OWNER token comparison alone does not establish identity of the object removed.
- No runtime test or Node 26.4 fs.rm semantics verified; no execution was performed.

## 2. Existing repository evidence — do not repeat

The requested source inventory and full lock paths have already been inspected and committed on this branch:

1. `NEXO_NCS/BUILD/NCS_M0_B2_REMOVED_OPERATION_INVENTORY_AND_CLAUDE_DELTA_2026-11-29.md`
   Commit: `235847143c77d1fb1db7475d32f0109d4ff1c318`
   Blob: `bdc8c840a220b68b9a3fdfedfd7471880afdfc0a`
   Covers complete lexical inventory in exact source blobs, including R1–R5; explicitly separates document-temp cleanup/rename from lock removers.

2. `NEXO_NCS/BUILD/NCS_M0_B2_CONTINUITY_ACTOR_AND_CI_DELTA_RECONCILIATION_2026-11-29.md`
   Commit: `414f5f022eb5228fb6986540c9fb638503e268d7`
   Blob: `85a4d0f22b99089fb2aee1e8d3669d46fbf2a8f3`
   Covers complete Continuity readLockOwner/acquire/release paths, Chronicle distinctions between release and acquire error paths, R1 owner boundary, normative COVERED/RAW/PRIVILEGED/UNCLASSIFIABLE classification, and CI Node major 22 configuration.

3. Rename seam design:
   `NEXO_NCS/BUILD/NCS_M0_B2_RENAME_SEAM_VALIDATION_DESIGN_2026-11-29.md`
   Commit: `721440f83f48effefaf3c5bf3565cfda11a0914d`
   Design only; no execution or implementation.

4. Adversarial seam review request:
   `NEXO_NCS/BUILD/NCS_M0_B2_RENAME_SEAM_ADVERSARIAL_REVIEW_REQUEST_CLAUDE_2026-11-29.md`
   Commit: `1845009c80372d51109be52c7111cd58b7c0327c`

5. Ratified owner policy application:
   `NEXO_NCS/BUILD/NCS_M0_B2_RATIFIED_OWNER_POLICY_APPLICATION_2026-11-29.md`
   Commit: `17d8b565b26bc0b4d4c9f273559ed22f94d567c0`

6. Crosswalk:
   `NCS_M0_B2_B3_RATIFIED_DECISIONS_TO_EVIDENCE_CROSSWALK_2026-11-29.md`
   Blob: `4eff5909770e88fd3457ad9b2003f32c1bbbd442`

7. Latest STATUS checkpoint before this intake:
   Commit: `8d30b125b4ea1674e8793c1e1cb3edd110e789f2`
   Blob: `ab41fd5d0dc86ebcae207a261710af21e8b9e5e8`

## 3. Reconciliation notes

- Claude's R1–R5 table is broadly consistent with the full inventory, but R5 is not pending in repository evidence: Continuity acquire cleanup was located and documented.
- Claude's claim that full acquireLock/readLockOwner paths are missing is superseded by the Continuity/actor/CI reconciliation document.
- Claude's actor matrix is not normative evidence. Use ratified P07 V2.2 + V2.3 and the crosswalk. Do not label the protocol code COVERED merely because it is under analysis; COVERED requires demonstrable participation in the ratified admission protocol.
- Do not widen D6 exclusions: root/compromised OS and malicious same-UID actors are outside the accepted R1 owner boundary, but this does not classify every same-UID process as PRIVILEGED or automatically exempt it. Unclassifiable routes remain UNKNOWN-STOP.
- Chronicle's swallowed read errors are an identified discrepancy for release. Do not modify behavior without an explicit owner decision and contract reconciliation.
- Node workflows declare Node 22 major, not exact patch. This does not verify Node 26.4 semantics. Do not perform runtime/R1 testing without explicit authorization.
- The proposed `flock` alternative remains unratified research only.
- Keep B2 UNKNOWN/BLOCKING; B3/P05 GAP/UNKNOWN/OPEN; P09 OPEN/NOT ENFORCED; authorization NOT_EVALUATED; M0 INCOMPLETE.

## 4. Next instructions for Claude — delta-only review

Provide Claude this branch and the exact paths/commits above, plus the incoming report. Require it to:

1. Read the complete two reconciliation documents, the ratified crosswalk, the P07 V2.2/V2.3 normative documents and matrices, and the seam design/request. Do not rely on snippets or this summary alone.
2. Reconcile each numbered claim in its latest report against the exact evidence. For each item, label **CONFIRMED**, **SUPERSEDED BY EVIDENCE**, **PARTIALLY CONFIRMED**, or **UNRESOLVED**, with exact file path, source blob/commit, and line references.
3. Explicitly close the five requests Claude previously listed:
   - complete rm/unlink/rmdir/rename inventory in both modules and containing functions;
   - complete Continuity readLockOwner/acquireLock/reclaim/release paths;
   - Chronicle bounded-read helper/error propagation distinction;
   - normative COVERED/RAW/R1 definitions;
   - Node CI configuration versus unverified runtime semantics.
   Do not redo the source search; verify the existing committed evidence and identify any actual gap.
4. Issue a B2 evidence-sufficiency verdict: **SUFFICIENT FOR NEXT GATE** or **INSUFFICIENT / UNKNOWN-BLOCKING**. Do not issue PASS, closure, or claim exploitability/impossibility without evidence.
5. Keep the rename seam review separate. If reviewing it, explicitly assess wrapper interposition, exactly-once forwarding to real fs.rename, T0–T7 capture, deterministic actor coordination (no sleeps), fd-bound R-OBJ, R-NAME, APP-OWNER/FS-OWNER separation, actor classification, and accepted R1 boundary. A source cross-review is not a seam verdict.
6. Identify the exact owner decision required for Chronicle release error semantics; state alternatives and consequences, but do not choose or implement on the owner's behalf.
7. Return concise findings and proposed next safe step. No broad redesign and no repetition of completed inventory.

## 5. Hard execution boundaries

Read-only repository review only. No code changes, tests, runtime execution, device/Termux commands, R1 experiments, filesystem mutation, lock cleanup/reclaim, commissioning, or protected effects. Do not implement flock or change Chronicle semantics. M0 only; no M1/STEP 7/YubiKey scope.

## 6. Continuity rule

Before further work, verify branch HEAD and the cited documents on the remote. Preserve every material new decision/result in Git before moving to another task. Do not claim remote persistence until the commit and exact file are verified.
