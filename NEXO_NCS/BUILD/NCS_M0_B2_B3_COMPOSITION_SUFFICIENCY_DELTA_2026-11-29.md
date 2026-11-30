# NCS M0 — B2/B3 composition sufficiency delta (2026-11-29)

## 1. Purpose, scope and verdict

This document executes the next step specified by the existing B2/B3 ratified-decision crosswalk: assess the documented composition candidate property by property, map each unresolved property to an adversarial counterexample, and determine whether the current evidence is sufficient to propose/claim a complete architecture.

**Verdict: INSUFFICIENT / UNKNOWN-BLOCKING.** No currently documented candidate or composition demonstrates B2 + B3 + their dependencies. This is a finding about the candidates and evidence inspected; it is **not** proof that no possible mechanism can ever satisfy the contract. No mechanism is selected.

This is a documentary sufficiency assessment only. It does not implement a primitive, harness, test, workflow, runtime change, or target experiment. No R1/Termux/POCO window, real store access, cleanup, readmission, commissioning, or protected effect occurred.

## 2. Exact evidence set and provenance

### Current code/test snapshot on the Chronicle correction branch

- Branch: `ncs-m0-b2-chronicle-lock-release-race-2026-11-29`.
- Code/test SHA validated by integrated CI: `74452d987bda950c5e442d8014458571e6bc37c8`.
- Current documentation HEAD before this report: `507250426b9de8d3ee64b7d76f0856977ba6e1c3`.
- Continuity source blob: `c13cfc2b14d46880307b73179bac9f9134dae894`.
- Chronicle source blob: `a239e50a1d9420337864d84f22c31391858cb820`.
- Continuity test blob: `b434443a3ff970e100273ddfa6f5fabc0c1fbe4f`.
- Chronicle test blob: `de93c0e84cba9da1eb7ba6cfa8a5342ce1460c84`.

Exact-SHA integrated CI: [run 46324636724](https://github.com/snowdenxrp/aldea-ia/actions/runs/46324636724), job `141540486384`, success on SHA `74452d987bda950c5e442d8014458571e6bc37c8`. It validates the included software regression suite on GitHub's Node `v22.23.5` runner. It does not validate Node 26.4/Termux, R1, the target filesystem, or B2/B3 oracles that have not been implemented.

### Normative and analytical sources

- P07 V2.2 normative contract: blob `7ce10f7e02516da4438358c3d637a275001c6019`.
- P07 V2.3 normative delta: blob `7a6fcd2e3d1c93fc725b43dd903f1d117efb9ee3`.
- P07 V2.3 scenario/oracle delta: blob `39c59981a6036bb4f902560ffc9d756499174abe`.
- Owner ratification P07 V2.2+V2.3: blob `3bcdcc4e547ea4e59deb8a794e8eb48e158e1e94`.
- Ratified B2/B3 decision-to-evidence crosswalk: `NCS_M0_B2_B3_RATIFIED_DECISIONS_TO_EVIDENCE_CROSSWALK_2026-11-29.md`, blob `4eff5909770e88fd3457ad9b2003f32c1bbbd442`.
- Candidate sufficiency review: blob `e5e828c92132eac56f21cd5d2d73277a36175a3b`.
- Composed admission/crash-cut analysis: blob `1c700c023061239819e52c8a6a48a5d11a37747c`.
- Ratified owner-policy application (APP-OWNER, O6/G5, D1–D6, residues): blob `4531aa5712622ccacbb1f71a8c08217ff8994843`.

The prior source inventory and crash-cut analysis are reused; they are not repeated as new discoveries.

## 3. Current destructive paths — bounded source delta

The current exact source blobs still contain five lock-directory removals by pathname:

| ID | Module | Current source location | Context | Observed operation |
|---|---|---:|---|---|
| R1 | Continuity | `continuity-store-internal.mjs:85` | release after owner/token read | `fsModule.rm(lockPath, { recursive: true, force: true })` |
| R2 | Continuity | `continuity-store-internal.mjs:92` | second release attempt after first rm error | same path-based recursive rm; no second owner/token read is visible |
| R3 | Chronicle | `chronicle-store.mjs:92` | release after owner/token read | `fsModule.rm(lock, { recursive: true, force: true })` |
| R4 | Chronicle | `chronicle-store.mjs:81` | cleanup after owner-record write failure | same path-based recursive rm |
| R5 | Continuity | `continuity-store-internal.mjs:74` | cleanup after owner-record write failure | same path-based recursive rm |

The bounded Chronicle release-gap correction changes acquisition behavior while the owner record is absent and the lock directory is still being removed. It does **not** change the identity semantics of R3/R4, nor the Continuity R1/R2/R5 removers. The current CI PASS therefore does not establish replacement-safe cleanup.

The current tests include owner-read disposition cases and a Chronicle release-gap concurrency test. The Chronicle test pauses the release rm after removing `owner.json`, then checks that a contender waits. The inspected tests do not demonstrate an adversarial replacement of the lock pathname with an independently attributed sentinel followed by forwarding the product's real recursive rm and proving the exact object/name affected. No such R1–R5 adversarial oracle is claimed here.

### Seam qualification

The internal store accepts an injected `fsModule`, and its removal call sites invoke `fsModule.rm(path,...)`. This is a **candidate API-level interposition point** for deterministic fixture characterization. It is not yet accepted as the V2.3 destructive-syscall seam: the wrapper is before Node's `fs.rm` API, while recursive removal may perform multiple lower-level operations; no syscall trace or target Node/libuv behavior is available.

Additional API-boundary observation requiring separate disposition: the current `createNexoContinuityStore(options)` facade forwards its options object directly to `createNexoContinuityStoreInternal(options)`, whose option parser accepts `fsModule`. The service-level `openNexoContinuityOwner` has a narrower allowlist, but the store facade itself does not visibly filter `fsModule`. This does not prove a live exploit or P01-G violation; it means the dependency-injection seam must not be described as test-only or assumed private without reconciling the public facade contract and P09 boundary.

## 4. B2/O4 sufficiency matrix

| Required property | Evidence currently present | Residual adversarial counterexample | Sufficiency |
|---|---|---|---|
| APP-OWNER: exact object + operation + role + lifecycle attribution | Owner record/token is read before release; owner-read errors now have a ratified ENOENT vs UNKNOWN contract. | A reads owner/token for lock object I1. Before path-based rm, B moves I1 away and places unrelated directory/sentinel I2 at the same pathname. A's token check described I1, but rm resolves the name to I2. Token equality is not attribution of the object actually removed. | **NOT DEMONSTRATED** |
| R-OBJ: identity of the object affected | Current call sites pass a pathname to recursive rm; no fd-bound identity is passed to rm. | A's prior owner read or stat refers to I1; the later name-bound operation affects I2. No observation binds the object recursively removed to the earlier object. | **NOT DEMONSTRATED** |
| R-NAME: continuity of the approved name/namespace | The source checks owner state by a child pathname and later removes the lock pathname. | The lock name can be renamed/replaced between the last check and rm. A final stat after the operation cannot rule out transient displacement. | **NOT DEMONSTRATED** |
| FS-OWNER distinct from APP-OWNER | The ratified policy explicitly separates UID/GID/mode/ACL from application attribution. | Matching filesystem ownership or running under the same UID does not prove APP-OWNER; a valid app token does not prove filesystem ownership or namespace continuity. | **POLICY DEFINED; RUNTIME EVIDENCE ABSENT** |
| COVERED serialization | P07 defines COVERED only when the participant's actual route is demonstrably under P03/P04 admission before the first protected read. | B enters through a direct/path-based query, Chronicle pre-read, child entrypoint, or another route not proven to acquire the same admission first; both actors may not share one serialization domain. | **NOT DEMONSTRATED** |
| RAW boundary | P07 requires a separate RAW characterization and forbids post-hoc reclassification. | A test child that ignores the lock is not automatically in-scope or out-of-scope under R1; same UID, repository membership, or process name alone cannot settle the class. | **UNCLASSIFIED PER PARTICIPANT** |
| P07-05/06/19 real interleaving | An injected `fsModule.rm` dependency exists; existing tests cover error dispositions and one Chronicle release gap. | A wrapper-only barrier may be before Node's API, not the actual destructive syscall. Without proving the product sequence, actor class, actual forwarding, fd/name/nlink baseline and post-state, a favorable result can be a harness artifact. | **SEAM CANDIDATE ONLY; ORACLE ABSENT** |

**B2 conclusion:** the current implementation and evidence do not prove replacement-safe cleanup. The ratified retention policy remains the safe response when attribution or identity is uncertain. Do not add a second path-based cleanup attempt or classify detection/STOP/retention as `PASS_GATE`.

## 5. B3/O1/O2/O5/O6/O9 sufficiency matrix

| Required property | Evidence currently present | Residual adversarial counterexample | Sufficiency |
|---|---|---|---|
| O1: BLOCKED survives owner-process death | Current coordination uses lock directories; Continuity also has process-local `lockReleaseFailures`. No durable BLOCKED record is implemented. | A holds the live lock and is terminated. The kernel/process releases live resources; a new process sees no durable unavailable state and may acquire/create a lock. | **NOT DEMONSTRATED** |
| O2: no autonomous recovery | P05-C and O6/G5 are ratified; stale-lock paths fail closed and require explicit recovery. | A new invocation observes missing/expired/absent coordination state. Without a durable incident record, it cannot distinguish normal completion from interrupted/uncertain work; PID/age/ENOENT cannot authorize recovery. | **POLICY RATIFIED; ENFORCEMENT OPEN** |
| O5: absence/corruption/substitution never becomes AVAILABLE | Owner-read errors are typed; non-ENOENT read/parse errors become UNKNOWN. | The owner-read contract protects the interpretation of an existing lock owner record; it does not provide an anti-reinitialization record for the whole instance. If the coordination/state pathname is absent or replaced, a fresh object can be opened/created without proof of prior completion. | **NOT DEMONSTRATED** |
| O6/G5: manual incident reclassification | Owner-only, per-incident decision and evidence requirements are ratified. | No implemented durable incident workflow or verified manual reclassification evidence is present; a process-local branch cannot stand in for the owner's explicit decision. | **POLICY DECIDED; OPERATIONAL EVIDENCE ABSENT** |
| O9: business result vs release/readmission | Current tests and integrated CI exercise several result/recovery contracts; O9 remains PARTIAL in the status record. | A business commit may succeed while release is uncertain; collapsing this into one success/failure or retrying the business operation can duplicate effects. The present CI PASS does not prove a durable independent release/readmission state machine. | **PARTIAL; NOT GATE-CLOSING** |
| O8/E2-E3: target and environment | CI run records Node `v22.23.5` on Ubuntu 26.04.1. R1 profile separately records Termux Node 26.4; no current target fingerprint/run is in this evidence. | Different Node/libuv/filesystem/mount semantics may change recursive rm and durability behavior. CI success cannot be extrapolated to POCO/Termux. | **UNKNOWN / PARTIAL** |

**B3 conclusion:** no durable, process-independent BLOCKED state or anti-reinitialization behavior has been demonstrated. A kernel lock alone is ephemeral; a transaction store alone does not prove namespace stability, sidecar behavior, or durability. No DB, marker, tombstone, epoch, journal, daemon, or lock composition is selected.

## 6. Composition candidate — why it is not yet sufficient

The only retained composition candidate combines:

1. anchored path resolution (e.g. dirfd/openat2, subject to actual availability);
2. live kernel admission (flock/fcntl/OFD, subject to same-object and actor-coverage proof);
3. a separate persistent transactional availability/ownership record;
4. APP-OWNER tied to operation, exact object, role and lifecycle;
5. a product-internal destructive-operation seam and an oracle for R-OBJ/R-NAME;
6. explicit manual O6/G5 reclassification, with indefinite residue retention.

The candidate is a list of required responsibilities, not a selected architecture. It still has unresolved counterexamples:

- **Namespace split:** A locks inode I1 through an open descriptor; B replaces the pathname with inode I2; C opens/locks I2. A and C can both believe they hold the same logical lock while coordinating different objects. dirfd helps only if every relevant operation remains anchored to the approved object and the name claim is independently satisfied.
- **Destructive-name race:** even with dirfd and a live lock, `unlinkat(dirfd,name)` or Node `fs.rm(path)` resolves a name at operation time; dirfd alone is not compare-and-unlink. A RAW actor within the accepted claim boundary can replace the entry between check and removal unless the design proves that actor cannot perform the interleaving or the product refuses cleanup.
- **Durable-state replacement:** a transactional DB may serialize its own records, but the DB path, parent namespace, WAL/journal/shared-memory sidecars and VFS behavior remain filesystem-dependent. Replacing the database pathname can make a new invocation observe a fresh AVAILABLE object unless the design anchors and detects the full namespace.
- **Crash before durable block:** if the process dies after acquiring only an ephemeral lock but before the durable non-available state is committed, the lock disappears and the next invocation may enter. Therefore the ordering and linearization point must be specified and tested.
- **Crash during finalization:** if the business operation commits but the release/finalization record is not durable, a new invocation must remain blocked and must not repeat the business operation. No current design demonstrates this end-to-end.
- **Power-loss overclaim:** process-crash tests and a successful GitHub workflow do not prove directory-entry or sidecar durability under power loss. File fsync, directory fsync, VFS, mount and target filesystem evidence are distinct.

**Result:** the composition remains a research candidate. It is not sufficient on the evidence available and cannot be promoted to implementation architecture by inference.

## 7. What the Chronicle CI PASS does and does not change

The integrated run `46324636724` validates exact SHA `74452d987bda950c5e442d8014458571e6bc37c8` and confirms the Chronicle store/runtime/entrypoint tests plus the other included workflow steps passed on Node 22.23.5.

It closes the prior CI failure for the Chronicle release-gap regression at that SHA. It does **not**:
- change the path-based nature of R1–R5;
- prove R-OBJ/R-NAME at the destructive removal point;
- classify a specific actor as COVERED or RAW;
- demonstrate a durable B3 BLOCKED record;
- prove R1 Node 26.4, Termux, POCO filesystem or power-loss behavior;
- close P05, P07-C, P09, O7, O8, O9, E2/E3 or M0.

The post-CI commits `6139b473` and `50725042` are documentation-only. The workflow did not test those later documentation commits; the tested code/test SHA remains `74452d98...`.

## 8. Disposition and next work

- B2/P07-C: **UNKNOWN / BLOCKING**.
- B3/P05: **GAP / UNKNOWN / OPEN**.
- P09 pre-read admission: **OPEN / NOT ENFORCED**; external/dynamic participants remain UNKNOWN.
- O7: **UNKNOWN / OPEN**; O8: **UNKNOWN**; O9: **PARTIAL**; E2/E3: **PARTIAL**.
- Mechanism selected: **NONE**.
- `authorization: NOT_EVALUATED`; commissioning/protected effects: **STOP**.
- **NCS M0: INCOMPLETE.**

### Next executable action

The B2/B3 design-sufficiency step is complete and preserved. Do not repeat the source inventory, candidate-family comparison or crash-cut analysis. The next independent M0 work item that can advance without R1 or protected effects is the **independent, bounded review of the ratified P01-G test/guard changes and its declared-universe claim**, using the existing checkpoint `NCS_M0_P01G_TEST_REVIEW_CHECKPOINT_2026-11-29.md` and exact CI-tested code SHA `68bb9469cac6f186c637f84a0d4a5417655d1446`. The owner already approved those test modifications; the review must not self-approve or widen the claim. After that, revisit P09 only at the next documented dependency boundary; do not implement pre-read admission while P05/P07/P08 prerequisites remain unresolved.

No runtime, tests, CI, workflows, R1/Termux/POCO, real stores, cleanup, readmission, commissioning or protected effects were performed by this document.
