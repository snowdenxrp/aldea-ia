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
