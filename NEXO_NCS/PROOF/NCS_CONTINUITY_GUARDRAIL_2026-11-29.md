# NCS CONTINUITY GUARDRAIL — 2026-11-29

## Purpose

Prevent loss of NCS work when ChatGPT conversations fail, become inaccessible, or are continued in a new chat. This record is a continuity-control decision and incident record; it is not technical evidence for an M0 gate.

## Owner instruction

The owner explicitly requires persistence for every NCS-related assistant response, regardless of apparent importance. The instruction is: save every response; save commands, outputs, errors, decisions, approvals, corrections, and work-state changes. Do not omit a record because a response seems trivial.

## Mandatory operating protocol

1. Before ending an NCS-related turn, create or update a durable record in the repository.
2. Record the user request/decision, assistant response or action, exact commands issued, returned outputs/errors, affected branch and commit when known, and resulting next step.
3. Commit the record to the relevant working branch. Do not silently substitute a different branch or workstream.
4. Verify the resulting commit and file against GitHub remote state before claiming it is saved. Record the exact commit SHA and file path.
5. If remote persistence or verification fails, state **NOT SAVED / BLOCKED** explicitly. Do not proceed as though a checkpoint exists. Preserve the unsaved delta in the current conversation and retry the persistence operation before further work.
6. Never label a response as saved merely because it was written to ChatGPT Memory, a local worktree, or the chat. Memory is supplemental and is not a substitute for the repository record.
7. Keep distinct workstreams, branches, and SHAs separate. Do not merge R1 capture state, B2/B3 evidence, P01-G, or other work into a single inferred HEAD.
8. A record of a response is not evidence of technical PASS, TESTED, CI-VERIFIED, gate closure, authorization, or commissioning.
9. For every NCS-related answer, include a concise persistence receipt: status, branch, file, commit SHA, and remote verification result. If no mutation was needed or possible, explain why and identify the unsaved delta.
10. Do not ask the owner to repeat or re-paste information already present in the conversation, Memory, or repository.

## Incident acknowledged

On 2026-11-29, the owner spent time copying/pasting prior-chat material to reconstruct continuity. The assistant then failed to create and verify a durable repository checkpoint. The owner correctly identified this as wasted effort and a serious continuity failure. This guardrail records the failure and the required corrective protocol; it does not claim that the lost prior-chat content has been fully recovered.

## Recovered state — explicitly partial

- Repository: `snowdenxrp/aldea-ia`.
- R1 branch observed: `ncs-m0-raw1-r1-environment-capture-2026-11-29`.
- User-provided isolated worktree report: `~/aldea-ia-r1` clean; reported HEAD `2b12ee42e9abc2779f672385c89a786242f157a4`. This reported SHA is not independently established as the branch tip by this record.
- Remote `NEXO_NCS/STATUS.md` was fetched from that branch; blob SHA `c8b0bb2549038b25c2408d6f2b72addeb8c72afc`. Its latest visible entries include the pre-entrypoint process-bound RAW-1 preflight design. That design requires explicit owner approval before Termux execution.
- Current M0 status recorded in STATUS: **INCOMPLETE**. B2/P07-C remains UNKNOWN/BLOCKING; B3/P05 remains GAP/UNKNOWN/OPEN; P09 remains OPEN/NOT ENFORCED; O7 UNKNOWN/OPEN; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL; authorization NOT_EVALUATED; commissioning/protected effects STOP.
- A separate earlier incident note reported a failed cleanup in `chronicle-store.test.mjs` with `ENOTEMPTY` under `/tmp/nexo-chronicle-newQ3t`; it is not reconciled here to the R1 branch and must not be conflated with it.
- The recovered material is incomplete. No claim is made that all prior-chat commands, outputs, or decisions have been reconstructed.

## Scope boundaries

This record does not authorize M1, STEP 7 implementation, YubiKey implementation, broad redesign, new R1/Termux/device execution, or protected effects. Continue only within the owner's existing ratified M0 authority and the exact next action documented by the active workstream. Preserve UNKNOWN-STOP and all existing gate states.

## Next continuity action

Resume from the active repository branch and its latest verified handoff/checkpoint. Reconcile only the missing delta from the prior chat; do not repeat already-preserved audits or environmental captures. Before any further NCS work, make the persistence receipt for this record available to the owner.


## Follow-up — owner reaffirmation and persistence receipt (2026-11-29)

The owner reiterated that no NCS-related response is too trivial to preserve and explicitly demanded saving on every response. The assistant acknowledged the requirement and established the mandatory operating protocol above. This follow-up itself is preserved in the next commit.

Persistence receipt for this record:
- Branch: `ncs-m0-raw1-r1-environment-capture-2026-11-29`.
- File: `NEXO_NCS/PROOF/NCS_CONTINUITY_GUARDRAIL_2026-11-29.md`.
- Initial creation commit: `385cf04b0bb320b7c6a4295f4692292f37f8b0ab`.
- Initial remote fetch verified the file content and blob `195a8e80a609fdab74d48b4e887538cf1f91bd8d`.
- This follow-up records the reaffirmation and the persistence receipt; verify the new commit and file after update before claiming this follow-up is saved.


## Forensic recovery delta — prior-chat R1 / M0 continuation (2026-11-29; recovered 2026-11-30)

### Recovery sources and confidence

This reconstruction combines (a) prior-conversation retrieval, (b) direct GitHub reads from the recovered R1 branch, and (c) commit comparison. It is not a claim that every prior-chat message or terminal byte has been recovered. Where exact output was not available, the record says so rather than fabricating it.

### Distinct worktrees and exact Git state

1. The original working directory `~/aldea-ia` was on `main`, HEAD `1834182a2eaf4b1bfe59f9802ce3e49fc89b2ca7`, with `WORKTREE: NOT_CLEAN`. Node was `v26.4.0`; `NODE_OPTIONS` was unset/empty. These local modifications were explicitly not to be inspected, staged, committed, reset, cleaned, stashed, or otherwise altered as part of the preflight.
2. The owner later recovered the remote R1 branch using HTTPS (SSH failed with public-key authentication; no SSH key/token changes were requested). `git ls-remote` identified remote branch `ncs-m0-raw1-r1-environment-capture-2026-11-29` at `2b12ee42e9abc2779f672385c89a786242f157a4`.
3. HTTPS fetch placed the branch under a recovery remote-tracking ref. The isolated worktree was created at `~/aldea-ia-r1`; user-provided checks confirmed it clean, on branch `ncs-m0-raw1-r1-environment-capture-2026-11-29`, HEAD exactly `2b12ee42e9abc2779f672385c89a786242f157a4`. The original dirty `~/aldea-ia` / `main` was kept separate and untouched.
4. GitHub independently confirms commit `2b12ee42e9abc2779f672385c89a786242f157a4`, message `docs(ncs): record R1 preflight guard stop`, created `2026-11-30T03:19:40Z` (local owner display: Sun Nov 29 21:19:40 -0600). It modifies only `NEXO_NCS/BUILD/NCS_M0_R1_ENVIRONMENT_CAPTURE_AUTHORIZATION_CHECKPOINT_2026-11-29.md` (+35/-1). The user's `git show --format=fuller --stat HEAD` output and clean worktree/branch/HEAD checks were reported.
5. Commit `480911fc19eb9a355f0c91e89aef05982531b444` is an ancestor of `2b12ee42e9abc2779f672385c89a786242f157a4`; GitHub compare confirms the R1 branch is 9 commits ahead and 0 behind that base. Do not confuse the ancestor with the recovered branch HEAD.

### R1/RAW-1 technical evidence already preserved

- The read-only environment capture 1/3–3/3 is in the authorization checkpoint §10: Android API 36; kernel `6.6.118-android15-8-ge56cf6b09cca-ab15511674-4k`; ARM64; UID/GID 10378; SELinux `u:r:untrusted_app_27:s0:c122,c257,c512,c768`; mount namespace `mnt:[4026536101]`; HOME `/data/data/com.termux/files/home`; Node `26.4.0`, ABI 147, libuv 1.52.1, V8 14.6.202.34-node.21; root reported EROFS, /data F2FS rw, and the listed filesystem APIs/constants. These are environment/API observations, not proofs of syscall semantics, atomicity, durability, crash consistency, TOCTOU resistance, coordination, or isolation.
- The owner-authorized metadata-only comparison in checkpoint §9 found RAW-1 candidate `/data/data/com.termux/files/home/aldea-ia/.lumina-assistant-memory.json` and known Continuity `/data/data/com.termux/files/home/.nexo-continuity.json` both regular files, same device 65109, different inodes 546133 vs 626506, nlink 1 each, UID/GID 10378/10378, mode 0600, no final symlink, realpath equal to each respective candidate path. The preflight process PID/PPID were 569/24834, not the RAW-1 process. `NEXO_LUMINA_MEMORY_PATH` was UNSET in that separate probe; entrypoint `node scripts/assistants.mjs` was NOT executed.
- Therefore the two observed files were distinct objects at that observation time, but this was not invocation-bound evidence and did not establish absence of all aliases or other protected objects. Formal RAW-1 effective path remains UNKNOWN / NOT ESTABLISHED; O7 UNKNOWN / OPEN.
- The pre-entrypoint `--import` fixture passed only in isolated Node v22.16.0: preload saw intended entrypoint in argv, exited, and entrypoint marker remained absent. It did not validate Android/Termux Node v26.4.0.
- The owner authorized the exact pre-entrypoint process-bound preflight, but the later Termux precondition check found branch `main` instead of the expected R1 branch and worktree NOT_CLEAN. **The preflight was not run.** No `node --import`, preload, entrypoint, writer, tests, bootstrap, cleanup, readmission, branch switch, stash, reset, checkout, clean, staging, or local mutation was performed. This is recorded in checkpoint §14 as `PRECONDITION GUARD STOP — NO PREFLIGHT EXECUTION`.
- The metadata comparison and the environment capture must not be combined to upgrade invocation-bound RAW-1 status.

### Recovered STATUS and governing documents

Directly fetched from branch `ncs-m0-raw1-r1-environment-capture-2026-11-29`:

- `NEXO_NCS/STATUS.md`, blob `c8b0bb2549038b25c2408d6f2b72addeb8c72afc`.
- `NEXO_NCS/README.md`, blob `f44cdfa7b7cd35664e5226cbd438237f9b7d1d39`.
- `NEXO_NCS/MASTER/README.md`, blob `a369465f43e7a6f12cefe277b17b3b995d0d6f4f`.
- `NEXO_NCS/CORE/README.md`, blob `82db0ac21edcb9a9bdcbb2760da8f48c7ad3ca36`.
- `NEXO_NCS/OPERATIONS/NON_REPETITION_PROTOCOL.md`, blob `0b96b8402b9db092b31841d6000723dac047e450`.
- `NEXO_NCS/HANDOFF/NCS_NEXT_CHAT_2026-11-07_M0_CONTINUITY_CORRECTED.md`, blob `7dd38817ebace0f591150ad60cfcbe520b39ff03`.
- `NEXO_NCS/BUILD/NCS_M0_R1_ENVIRONMENT_CAPTURE_AUTHORIZATION_CHECKPOINT_2026-11-29.md`, blob `6f78dd88169958c55a7cc572ca609d6c31e89ce7`.
- `NEXO_NCS/BUILD/NCS_M0_R1_RAW1_ENVIRONMENT_CAPTURE_CRITERIA_RECONCILIATION_2026-11-29.md`, blob `3bf8f06577f4f601bc9bb0cc0666dcef83f0d3b5`.

The README prescribes STATUS → MASTER → CORE → non-repetition protocol → handoff → current BUILD task. The protocol says use only the handoff STATUS identifies as current, do not repeat known audits, and reopen only with concrete new evidence. The 2026-11-07 handoff contains historical material and explicitly says later STATUS/commits supersede historical sections; do not let its older B1/O8 instruction override newer STATUS.

### What the recovered STATUS says about other independent M0 tracks

The newest STATUS deltas distinguish these tracks; do not conflate them with R1:

- P01-G focused test/guard review: code/tests SHA `860062859b95b59265e6f1f8d0c9a3bec736a791`, GitHub Actions 9/9 success on that exact SHA; independent Claude review request remains pending.
- Chronicle lock-release race correction: exact-SHA integrated CI run `46324636724`, job `141540486384`, PASS on SHA `74452d987bda950c5e442d8014458571e6bc37c8`. This is not R1/Termux proof and does not close B2.
- B2/B3 composition sufficiency: commit `bc0ca23690233aa14f669de099cd75a6be46d976`; result INSUFFICIENT / UNKNOWN-BLOCKING; no architecture selected.
- Lock-owner error contract was owner-ratified for both Continuity and Chronicle: confirmed ENOENT => not_owned; all other read/I/O/parse errors => UNKNOWN; UNKNOWN preserves lock and blocks readmission. Implementation and test evidence are separately tracked; do not infer B2 closure.
- The latest STATUS states B2/P07-C UNKNOWN/BLOCKING; B3/P05 GAP/UNKNOWN/OPEN; P09 pre-read OPEN/NOT ENFORCED; O7 UNKNOWN/OPEN; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL; mechanism NONE; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; NCS M0 INCOMPLETE.

### Exact prior-chat continuation state

Conversation retrieval found two distinct points and they must not be merged:

1. In one continuation, the owner supplied `NEXO_NCS/STATUS.md` lines 1–180 from the clean `~/aldea-ia-r1` worktree (around 2026-11-30T03:59:41Z). The assistant summarized four tracks: P01-G independent adversarial review pending; B2/P07-C insufficient despite Chronicle exact-SHA CI PASS; lock-owner CI on the relevant branch still pending; P05/B3/P09 open. It then requested `sed -n '181,360p' NEXO_NCS/STATUS.md` to read the continuation protocol and then contrast B2/B3 and P01-G handoffs. The exact pasted terminal bytes for lines 181–360 were not recovered from conversation search; the remote file itself has since been read directly.
2. In a later continuation (around 2026-11-30T04:27:55Z), the owner again confirmed the isolated R1 worktree clean at HEAD `2b12ee42e9abc2779f672385c89a786242f157a4`, HTTPS recovery verified, no new push, and original dirty `~/aldea-ia` / `main` intact. The assistant's latest instruction was to read `NEXO_NCS/STATUS.md` from `~/aldea-ia-r1` using `sed -n '1,180p'`, then read the second half and handoffs. A subsequent assistant message said the STATUS output had not yet been received. This was the last recoverable conversational action before this recovery effort.

### Correct continuation point after this recovery

The requested STATUS and handoff material has now been read directly from the verified GitHub branch, so the owner does not need to repeat those terminal reads. Resume by reconciling only the missing delta from the prior chat against the already-fetched STATUS and governing documents. Do not touch the dirty `~/aldea-ia` worktree. Do not repeat the environment capture, metadata comparison, B2 inventory, P01-G audits, or any other work already preserved. Before any technical action, determine the exact next BUILD task from the newest STATUS delta and its cited artifact; preserve all existing UNKNOWN/STOP and authorization boundaries.
