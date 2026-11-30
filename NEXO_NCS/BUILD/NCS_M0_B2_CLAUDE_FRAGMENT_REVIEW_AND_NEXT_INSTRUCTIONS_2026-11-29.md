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


## 7. Delta-only reconciliation against the exact committed evidence — 2026-11-30

**Review base:** remote branch `ncs-m0-b2-chronicle-lock-release-race-2026-11-29`, HEAD before this update `89a44cb4957f9c734d7d04ed0de6a08b91deb827`. This is a documentary review only. No source search, code edit, test, CI dispatch, runtime, R1/Termux/POCO, filesystem operation, lock cleanup, readmission, commissioning or protected effect was performed.

### 7.1 Claude fragment claim dispositions

| Claude claim / request | Disposition | Exact reusable evidence | Boundary |
|---|---|---|---|
| Continuity R1/R2 path-based recursive removal and retry without owner-token revalidation | CONFIRMED for the inspected source snapshot | `NCS_M0_B2_REMOVED_OPERATION_INVENTORY_AND_CLAUDE_DELTA_2026-11-29.md`, blob `bdc8c840a220b68b9a3fdfedfd7471880afdfc0a`; current Continuity source blob `c13cfc2b14d46880307b73179bac9f9134dae894` | Confirms pathname-based call sites and no second token read visible before retry; does not prove target interleaving reachability. |
| Chronicle R3 release and R4 acquire-failure cleanup | CONFIRMED for the inspected source snapshot | Same inventory blob `bdc8c840a220b68b9a3fdfedfd7471880afdfc0a`; Chronicle source blob `a239e50a1d9420337864d84f22c31391858cb820` | Both remain path-based recursive `fsModule.rm`; no R-OBJ/R-NAME proof. |
| Continuity R5 acquire-failure cleanup marked pending by Claude | SUPERSEDED BY EVIDENCE as a pending item; the call site itself is CONFIRMED | Inventory blob `bdc8c840a220b68b9a3fdfedfd7471880afdfc0a` | R5 was found in Continuity acquire cleanup. No need to repeat source search. |
| `mkdir(lock)` then owner-record write creates an incomplete/ownerless interval | CONFIRMED as a source-level interval | `NCS_M0_B2_CONTINUITY_ACTOR_AND_CI_DELTA_RECONCILIATION_2026-11-29.md`, blob `95b168c53c3d2e4a0fbf288d5fd2d51ad7a3a76a` | Static sequence does not prove a hostile replacement is reachable on the target. |
| Chronicle `readLockOwner` collapses errors to null/not_owned on release | SUPERSEDED BY EVIDENCE for the later code/test snapshot; historically CONFIRMED for the earlier source blob | Earlier Chronicle source blob `59d2fdebbcd6ddfb3bbe9524d8da7f52397b4e3a`; updated Chronicle source blob `a239e50a1d9420337864d84f22c31391858cb820`; helper blob `a15fa2f7466fcf4dfeb901d6a919878455c5e16` | The ratified contract is confirmed ENOENT at open => not_owned; other open/read/close/size/parse errors => UNKNOWN. Updated Continuity and Chronicle paths preserve UNKNOWN and block release/readmission. |
| Full Continuity acquire/read/release paths absent | SUPERSEDED BY EVIDENCE | Actor/CI reconciliation blob `95b168c53c3d2e4a0fbf288d5fd2d51ad7a3a76a` | Complete path review is already committed; do not repeat. |
| R-OBJ/R-NAME not demonstrated; token comparison alone is insufficient APP-OWNER evidence | CONFIRMED | Inventory blob `bdc8c840a220b68b9a3fdfedfd7471880afdfc0a`; composition sufficiency blob `903a3c6c00c72d5b0a06be466861de74491dc569` | Owner token is read-time application evidence; it does not bind the later path-based recursive removal to the exact object/name affected. |
| No runtime proof for Node 26.4 / Termux fs.rm semantics | CONFIRMED | Actor/CI reconciliation blob `95b168c53c3d2e4a0fbf288d5fd2d51ad7a3a76a`; composition sufficiency blob `903a3c6c00c72d5b0a06be466861de74491dc569` | CI Node 22 is not target Node 26.4 evidence. No target claim is made. |

### 7.2 Ratified definitions and actor classification

P07 V2.2 + V2.3 ratification is authoritative for this review (ratification blob `3bcdcc4e547ea4e59deb8a794e8eb48e158e1e94`; normative V2.3 blob `7a6fcd2e3d1c93fc725b43dd903f1d117efb9ee3`). The existing actor/CI reconciliation records:

- `COVERED`: participant's actual route demonstrably enters and remains under ratified P-03/P-04 admission before the first protected read.
- `RAW`: actor ignores that protocol, but must still be within the accepted R1 claim boundary for the particular claim.
- `PRIVILEGED`: root/compromised OS/privileged actor, distinct from ordinary same-UID classification.
- `UNCLASSIFIABLE`: insufficient route-specific evidence; UNKNOWN-STOP.

No particular process is classified by same UID, repository membership, process name or local installation alone. Actor class must be fixed before the subcase; it cannot be assigned after observing the result.

### 7.3 CI and the owner-ratified read-error decision

The earlier claim that Chronicle release semantics still require an owner decision is **SUPERSEDED**. The owner ratified the common Continuity/Chronicle contract on 2026-11-29: confirmed ENOENT at `open()` => `not_owned`; all other I/O/read/close/parse/oversize outcomes => UNKNOWN; under UNKNOWN do not delete the lock or permit readmission. Decision file blob: `aab0e4f1ccb5df68f0d84722668eda37ab87e1aa`; ratification commit recorded by that decision: `9b89b9efd0dd11264bf85ba5e1f76bdf7321c49b`.

The implementation and adversarial contract cases are present in Continuity source blob `c13cfc2b14d46880307b73179bac9f9134dae894`, Chronicle source blob `a239e50a1d9420337864d84f22c31391858cb820`, and bounded reader blob `a15fa2f7466fcf4dfeb901d6a919878455c5e16`. Integrated GitHub Actions run `46324636724`, job `141540486384`, reports success on exact code/test SHA `74452d987bda950c5e442d8014458571e6bc37c8`, Node `v22.23.5`, Ubuntu 26.04.1. This validates the included software tests on that exact SHA; it does not validate Node 26.4/Termux, destructive removal identity, actor coverage, B2 or B3.

### 7.4 Separate disposition of the rename seam

The adversarial rename-seam review is already recorded in the existing design, blob `1cbcc2a6f92cd7624f2516730e48c702d02eaa55`: **VALID WITH CONDITIONS**, strictly for fixture characterization of document publication `rename(tempPath,filePath)` under P07-18a/18b. It is not a seam for the five lock-removal `rm` call sites. It does not establish destructive-syscall R-OBJ/R-NAME, APP-OWNER of the removed lock, or B2 closure. Its T3 `fstat(fd)+stat(path)` observation alone does not prove namespace continuity through the effective operation. No rename test was implemented or executed.

### 7.5 B2 evidence-sufficiency verdict and next safe step

**B2 verdict: INSUFFICIENT / UNKNOWN-BLOCKING.** The fragment-only factual requests are substantially reconciled by existing evidence, but the gate's substantive proof obligations remain open:

- R1–R5 are pathname-based recursive removals; no approved destructive-syscall oracle binds the checked object and approved name to the object/name actually affected.
- No target R1 Node/libuv/filesystem evidence demonstrates reachability or destructive-operation semantics.
- No route-specific actor evidence establishes the relevant participants as COVERED or RAW.
- B3/P05 still lacks durable process-independent BLOCKED, anti-reinitialization, and power-loss evidence.
- P09, O7/O8/O9 and E2/E3 dependencies remain open/partial as recorded in the latest STATUS.

The next safe unit is **design-only feasibility of an oracle at the actual destructive `rm` operation**, kept distinct from the already-reviewed `rename` publication seam. It must first determine whether the product's injected `fsModule.rm` boundary can support the required R-OBJ/R-NAME/APP-OWNER evidence or whether a lower-level syscall observer is indispensable. Do not implement or execute a harness, select a mechanism, run tests/CI/R1, or touch Termux/POCO/stores as part of that design review. If the available target cannot provide the required observables, record UNKNOWN-STOP rather than weakening the oracle.

### 7.6 Gate state — unchanged

B2/P07-C **UNKNOWN/BLOCKING**; B3/P05 **GAP/UNKNOWN/OPEN**; P09 **OPEN/NOT ENFORCED**; O7 **UNKNOWN/OPEN**; O8 **UNKNOWN**; O9 **PARTIAL**; E2/E3 **PARTIAL**; mechanism **NONE**; `authorization: NOT_EVALUATED`; commissioning/protected effects **STOP**; NCS M0 **INCOMPLETE**.

No source, test, workflow, runtime, device or filesystem behavior was changed by this review.


## 8. Design-only feasibility: injected `fsModule.rm` versus Node's destructive operations — 2026-11-30

**Question:** Can the existing injected `fsModule.rm(path, {recursive:true, force:true})` boundary itself provide the P07 V2.3 R-OBJ/R-NAME/APP-OWNER oracle for R1–R5?

### 8.1 Exact upstream implementation inspected

The user-relevant Node major/minor was checked against the tagged upstream Node.js **v26.4.0** source, not inferred from generic documentation:

- `lib/internal/fs/promises.js`, lines 151 and 1537–1545: `fs.promises.rm()` validates the path/options and delegates to `lazyRimRaf()(path, options)`.
- `lib/internal/fs/rimraf.js`, line 5: source comment explicitly says “Bring your own custom fs module is not currently supported.”
- The same file, lines 15–22, imports its own `fs` module and destructures `lstat`, `readdir`, `rmdir`, `unlink` (plus related helpers).
- `_rimraf` (line 58), `_rmdir` (line 108), and `_rmchildren` (line 122) perform the recursive traversal and destructive work through those module-scoped functions.

Source refs:
- `https://github.com/nodejs/node/blob/v26.4.0/lib/internal/fs/promises.js`
- `https://github.com/nodejs/node/blob/v26.4.0/lib/internal/fs/rimraf.js`

The public API documentation confirms that `fsPromises.rm(path, {recursive:true})` is the recursive removal interface, but the implementation-level conclusion above comes from the exact v26.4.0 tagged source, not from the API description alone.

### 8.2 Feasibility verdict

**The injected `fsModule.rm` wrapper is NOT SUFFICIENT as the V2.3 destructive-syscall seam for R-OBJ/R-NAME.**

Reason: the product's injected wrapper can intercept the outer `fs.promises.rm(path, options)` invocation and can coordinate a fixture actor before forwarding. It cannot, through that injected object, interpose on the individual `lstat/readdir/unlink/rmdir` operations performed internally by Node's recursive remover. The internal implementation uses its own module-scoped `fs` functions; the source explicitly disclaims custom-fs injection for this algorithm.

This creates a strict evidence boundary:

- The wrapper can record the exact product API call, its path/options, and the result returned by the real `fs.rm`.
- A controlled API-level fixture may characterize a concrete case (for example, a B sentinel occupies the path before the real `fs.rm` call and is then removed). Such a result can be a bounded counterexample/characterization if object identity is independently retained and the fixture excludes other writers.
- The wrapper cannot claim that it observed or controlled each internal destructive operation, cannot bind every internal name resolution to the T3 observation, and cannot prove uninterrupted R-NAME continuity throughout recursive traversal.
- A post-operation `fstat/stat` or final namespace inventory alone cannot reconstruct transient per-operation name resolution or prove which exact internal unlink/rmdir acted on which object under an uncontrolled interleaving.

Therefore the injected `fsModule.rm` boundary may be retained as an **API-level characterization/counterexample seam only**. It must not be promoted to the required R-OBJ/R-NAME destructive-operation oracle or to `PASS_GATE`.

### 8.3 What would be required for a stronger oracle

A stronger claim needs evidence at the actual destructive-operation layer, or a different product cleanup design whose individual destructive operations are themselves explicit, attributable and instrumentable. The available choices are not selected here.

Any candidate must demonstrate, not assume:

1. the exact destructive operation(s) and the object/name each one affects;
2. a retained fd/dirfd identity for the relevant object and an independent observation of the approved name/namespace;
3. the temporal link from the final product check to the actual operation (not merely to the outer `rm` API call);
4. A-temp, B-sentinel, cleanup-owner and operation/lifecycle attribution separately;
5. actor_B_class fixed before the subcase, with COVERED admission demonstrated before first protected read or RAW characterized separately;
6. T0–T7 evidence and the V2.3 three-field result taxonomy;
7. exact Node build, libuv, filesystem/mount and target evidence. Upstream v26.4.0 source is not proof that the installed Termux binary has identical patches/build configuration or runtime behavior.

Do not treat monkey-patching the global `fs` module, relying on undocumented Node internals, an external barrier, or a final-state-only check as an approved internal seam without a separate design and authority review. Do not implement a replacement recursive remover or choose a native/syscall mechanism in this document.

### 8.4 Disposition and next safe action

- `fsModule.rm` outer wrapper: **VALID ONLY FOR API-LEVEL CHARACTERIZATION**, not a complete R-OBJ/R-NAME oracle.
- Actual recursive destructive operations: **NOT OBSERVABLE THROUGH THE INJECTED fsModule BOUNDARY** in the inspected upstream Node v26.4.0 implementation.
- R1–R5: still pathname-based; no identity-safe replacement mechanism is demonstrated.
- B2/P07-C: **UNKNOWN / BLOCKING**. No PASS, PASS_GATE, exploitability, or impossibility claim.
- B3/P05: **GAP / UNKNOWN / OPEN**; no durable BLOCKED/anti-reinitialization/power-loss proof.
- Mechanism selected: **NONE**.

**Next safe action:** document a bounded observability feasibility matrix for the accepted R1 environment, separating (a) upstream/source-known internal Node behavior, (b) what an unprivileged Termux process can observe without root, and (c) what requires unavailable/unauthorized kernel tracing or a product-level redesign. This remains design/research only. Do not execute Termux/POCO commands, R1 experiments, syscall tracing, tests, CI, or filesystem mutation; do not weaken the V2.3 oracle if the target cannot expose the required observables.

No product source, tests, workflows, runtime, device, Termux, stores, lock state, cleanup, readmission, commissioning or protected effects were changed or exercised by this design review.
