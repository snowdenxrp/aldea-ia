# NCS M0 — B2 Claude delta: cross-branch authority reconciliation
Date: 2026-11-29
Review branch: `ncs-m0-b2-claude-delta-reconciliation-2026-11-29`
Base checkpoint: `83d729fe07bb9a7d902fa0f03afcdb52456d5394`

## 1. Purpose and method

Read-only verification of Claude's latest B2 sufficiency report. The report found the two owner-ratification files absent from its shallow clone and from the branch it inspected, and therefore treated their authority as unverified. This reconciliation checks the exact paths and blob identities on the separate owner-ratification branch. It does not repeat the source inventory or change any code.

## 2. Cross-branch authority finding

Claude's observation is accurate only for the review branch (and the P09 branch it cited), not for the repository as a whole.

Both primary decision records exist on remote branch:
`ncs-m0-p07-v22-v23-final-ratification-review-2026-11-27`.

### P07 V2.2 + V2.3 ratification
- Path: `NEXO_NCS/DECISIONS/NCS_M0_P07_V22_V23_OWNER_RATIFICATION_2026-11-27.md`
- Blob: `3bcdcc4e547ea4e59deb8a794e8eb48e158e1e94`
- Commit: `228df5e100fa969b99e6acdfc746cb690307427c`
- Remote commit URL: https://github.com/snowdenxrp/aldea-ia/commit/228df5e100fa969b99e6acdfc746cb690307427c

The commit's added-file diff contains the complete ratification. It records the owner's express approval of the six P07 V2.2/V2.3 documents and explicitly preserves P07-C UNKNOWN/BLOCKING, P05 OPEN, P09 OPEN/UNKNOWN, authorization NOT_EVALUATED, and STOP for commissioning/protected effects.

### P07-A / P05-O6 / APP-OWNER / residues decisions
- Path: `NEXO_NCS/DECISIONS/NCS_M0_P07_A_P05_O6_OWNER_DECISIONS_2026-11-27.md`
- Blob: `6cc5b21448abc3d31e284aebda0d1b7be3e32514`
- Commit: `5fcf21c3aef51a66049b36f2dec7f5af09dfcdde`
- Remote commit URL: https://github.com/snowdenxrp/aldea-ia/commit/5fcf21c3aef51a66049b36f2dec7f5af09dfcdde

The commit's added-file diff contains the complete recorded decisions: P07-A single-root/alias policy; manual owner-by-incident O6/G5 resolution; strict APP-OWNER attribution separated from FS-OWNER; and indefinite retention of ambiguous residues during M0.

Both commits were fetched by exact SHA from GitHub, and both files were fetched from the ratification branch. Their returned blob SHAs match the identities cited by the B2/B3 crosswalk and policy-application document.

### Branch provenance discrepancy

The B2/B3 crosswalk and policy-application record identify their source branch as `ncs-m0-p09-pre-read-admission-implementation-2026-11-29`, while the two primary owner-decision records are present on `ncs-m0-p07-v22-v23-final-ratification-review-2026-11-27`. The two records are not present at the cited paths on either the B2 review branch or the P09 branch. This is a provenance/navigation inconsistency, not evidence that the ratifications do not exist. Future references should cite the ratification branch and exact commits above.

## 3. Reconciliation of Claude's authority objection

Disposition: **SUPERSEDED BY CROSS-BRANCH EVIDENCE**, with a provenance correction required.

The conclusion “the ratifications are not verifiable in this repository” is too broad. The records are verifiable in the repository on the dedicated ratification branch, and their exact blobs/commits match the identities cited by the crosswalk. The narrower statement “the files are absent from the reviewed branch” remains true.

This does not independently prove the underlying conversational act beyond the repository's recorded decision trail; it establishes that the authoritative decision records and exact Git objects are present remotely.

## 4. Reconciliation of the remaining B2 report

The overall B2 verdict remains **INSUFFICIENT / UNKNOWN-BLOCKING**.

Confirmed from the existing source evidence:
- The complete lexical inventory in the two inspected source blobs identifies five lock-removal call sites R1–R5.
- Continuity and Chronicle lock release/acquire cleanup use path-based recursive removal after owner/token checks; no fd-bound object identity or namespace continuity is demonstrated at the destructive removal points.
- Continuity and Chronicle release helpers collapse owner-read/parse errors to null and then report not-owned; acquire has a separate second-read path that distinguishes ENOENT retry from other UNKNOWN errors.
- The proposed `fsModule.rename` seam is for document publication. It does not interpose on the five lock-removal `rm` call sites and cannot validate B2 release/acquire cleanup. Keep its P07 publication assessment separate.
- CI configuration declares Node 22 major in the five identified workflows; this is not exact patch/runtime evidence and does not establish Node 26.4/Termux semantics.

Still unresolved:
1. Runtime reachability and adversarial interleavings for R1–R5 on the accepted R1 target.
2. Actual R-OBJ/R-NAME evidence at the destructive lock-removal syscall, plus APP-OWNER and actor classification for each relevant route.
3. Exact target Node/libuv/filesystem behavior; no R1 execution is authorized by this review.
4. Historical exact-SHA CI evidence for the relevant product SHA.
5. Whether release owner-read errors must propagate UNKNOWN rather than collapse to not-owned.

The report's two additional static observations are retained as hypotheses for contract review, not as runtime findings:
- A crash between lock-directory mkdir and owner.json write can leave an ownerless directory; the ENOENT retry path may end in timeout rather than the stale-recovery diagnostic. This is fail-closed in the inspected flow and was not executed.
- Continuity retries lock rm once after failure; Chronicle does not. This is an implementation asymmetry, not by itself proof of a safety violation.

## 5. Owner decision still required

The owner must decide the required release semantics when reading/parsing lock owner state fails for reasons other than confirmed absence. The decision must explicitly state whether it applies to both Continuity and Chronicle:
- Keep mapping helper-null to `not_owned`; or
- propagate UNKNOWN for non-ENOENT read/parse failures; or
- distinguish confirmed ENOENT from other failures and propagate UNKNOWN for the latter.

No option is selected here and no code change is authorized by this report.

## 6. Disposition and boundaries

- B2/P07-C: **UNKNOWN/BLOCKING**.
- B3/P05: **GAP/UNKNOWN/OPEN**.
- P09: **OPEN/NOT ENFORCED**.
- `authorization: NOT_EVALUATED`.
- Commissioning/protected effects: **STOP**.
- NCS M0: **INCOMPLETE**.

Read-only review only. No code, tests, runtime, CI, R1, Termux/POCO, filesystem mutation, lock cleanup/reclaim, readmission, or protected effects were performed. No mechanism was selected. The `fsModule.rename` seam remains a separate publication question and is not B2 lock-cleanup evidence.


## Subsequent owner ratification — 2026-11-29

The owner explicitly ratified the lock-owner read-error contract for both Continuity and Chronicle: confirmed `ENOENT` → `not_owned`; all other read/I/O/parse errors → `UNKNOWN`; under `UNKNOWN`, do not delete the lock or permit readmission. The canonical decision record is `NEXO_NCS/DECISIONS/NCS_M0_B2_OWNER_RATIFICATION_LOCK_OWNER_READ_ERROR_CONTRACT_2026-11-29.md` (commit `3b7f44d44e6f571855a4312a2d422f999a85ba3e`). The ratification does not authorize implementation or execution and does not change B2's UNKNOWN/BLOCKING verdict.
