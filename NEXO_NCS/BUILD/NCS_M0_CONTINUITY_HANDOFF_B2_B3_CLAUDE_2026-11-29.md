# NCS M0 — CONTINUITY HANDOFF: B2/B3 + CLAUDE ADVERSARIAL REVIEW
**Date:** 2026-11-29  
**Repository:** `snowdenxrp/aldea-ia`  
**Working branch:** `ncs-m0-p09-pre-read-admission-implementation-2026-11-29`  
**Scope:** Preserve the current conversation, technical context, exact next task, Claude instructions, and safe continuation rules.

## 1. Mission and priority

The only active project mission is to close NCS M0 with verifiable evidence. Do not divert to M1, Lúmina, STEP 7 implementation, YubiKey, broad redesign, or unrelated work.

The user's instruction “continúa sin límites” means continue toward M0 closure; it does not authorize commissioning, protected effects, target-store operations, bootstrap, cleanup, readmission, or other restricted effects.

NCS M0 remains **INCOMPLETE**. No PASS may be inferred from documentation. CI-VERIFIED applies only to the exact code SHA and bounded CI scope that actually ran. Preserve UNKNOWN-STOP.

## 2. Repository and branch boundaries

- Repository: `snowdenxrp/aldea-ia`.
- Current isolated branch: `ncs-m0-p09-pre-read-admission-implementation-2026-11-29`.
- Do not modify `main`, PR #110, PR #111, or unrelated branches.
- Preserve work through commits and verify the remote result before proceeding.
- No code, tests, workflows, device, Termux, store, bootstrap, cleanup, readmission, commissioning, or protected-effect changes as part of the current Claude review.
- The latest checkpoint file was fetched successfully from the working branch immediately before this handoff. Its blob SHA was `d4cf2c8568465b656ff6b592e4ffedcb28b4647f`. This is a **file blob SHA**, not a branch HEAD.
- The latest known P09 checkpoint/documentation commits include:
  - `174947d127e0d22f9f9186ff1fed837d60c02816`: create B2/B3 ratified-decisions-to-evidence crosswalk.
  - `cc19b31604abf33a98b88cc1a04c470e2429f240`: STATUS update with crosswalk.
  - `577b6657e6f9b416f6ddfbb12d4df3c901417946`: append crosswalk execution to P09 checkpoint.
  - `876a4aadfa3d8d7b7c7b8dfba0d8490533401469`: correction to checkpoint/STATUS ratification precedence.
- Do not state any of these is the current branch HEAD without fetching the branch ref or latest commit first.
- Main was last recorded at `49495f8105e80ad5a98c63fe5cc0ed64ecfd7cb6`; do not assume its current head without fresh verification.

## 3. Source-of-truth and mandatory prior reading

Canonical project status:
- `NEXO_NCS/STATUS.md`

Read these files from the working branch before resuming technical work:
1. `NEXO_NCS/STATUS.md`
2. `NEXO_NCS/BUILD/NCS_M0_P09_PRE_READ_ADMISSION_DEPENDENCY_CHECKPOINT_2026-11-29.md`
3. `NEXO_NCS/BUILD/NCS_M0_B2_B3_RATIFIED_DECISIONS_TO_EVIDENCE_CROSSWALK_2026-11-29.md`
4. `NEXO_NCS/DECISIONS/NCS_M0_P07_V22_V23_OWNER_RATIFICATION_2026-11-27.md`
5. `NEXO_NCS/DECISIONS/NCS_M0_P07_A_P05_O6_OWNER_DECISIONS_2026-11-27.md`
6. `NEXO_NCS/BUILD/NCS_M0_D2_P05_POLICY_C_TECHNICAL_DEFINITION_2026-11-03.md`
7. `NEXO_NCS/BUILD/NCS_M0_D2_P03_P04_CONTRACT_RATIFICATION_PROPOSAL_2026-11-03.md`
8. `NEXO_NCS/BUILD/NCS_M0_B2_B3_CANDIDATE_SUFFICIENCY_REVIEW_2026-11-28.md`
9. `NEXO_NCS/BUILD/NCS_M0_COMPOSED_ADMISSION_CRASH_CUT_ANALYSIS_2026-11-28.md`
10. `NEXO_NCS/BUILD/NCS_M0_D2_P07C_CONTINUITY_WRITER_READER_INVENTORY_D8B5CA8_2026-11-26.md`
11. `NEXO_NCS/BUILD/NCS_M0_O7_P07C_P05_TRACEABILITY_EVALUATION_2026-11-27.md`

If any file is missing from this branch, locate its authoritative version and record the branch/ref and blob SHA. Do not fabricate or silently substitute content.

## 4. Ratified decisions — precedence correction

The owner ratified P07 V2.2 and V2.3 on 2026-11-27. V2.2 is the base; V2.3 is the normative delta/oracle/traceability correction and prevails only where it corrects V2.2.

Primary ratification record:
- `NEXO_NCS/DECISIONS/NCS_M0_P07_V22_V23_OWNER_RATIFICATION_2026-11-27.md`
- blob: `3bcdcc4e547ea4e59deb8a794e8eb48e158e1e94`

Primary reserved-decision record:
- `NEXO_NCS/DECISIONS/NCS_M0_P07_A_P05_O6_OWNER_DECISIONS_2026-11-27.md`
- blob: `6cc5b21448abc3d31e284aebda0d1b7be3e32514`

Ratified policy boundaries:
- P07-A: one explicit root; ambiguous aliases/paths/mounts => STOP/UNKNOWN; hardlinks classified separately. No constitutional root is selected by inference.
- P05 O6/G5: manual owner reclassification per incident with an evidence dossier. PID, lock, token, TTL, timestamp, or absence of a process/lock never authorizes reclassification.
- APP-OWNER: exact attribution by operation/object/role/lifecycle, separate from FS-OWNER. If not proven, retain residue and remain UNKNOWN/BLOCKED.
- Residues: indefinite retention during M0; no TTL, quota, or automatic purge. Storage pressure => STOP and owner review.
- P05-C policy is ratified, but P05 itself remains OPEN.
- These decisions establish policy/authority only. They do not implement enforcement, prove runtime behavior, select a filesystem primitive, or close a gate.

**Important correction:** an earlier sentence in the initial P09 checkpoint said P07 V2.3 was not ratified. That statement is superseded by the primary 2026-11-27 owner ratification and was corrected in later checkpoint/STATUS documentation. Do not revive the obsolete status.

## 5. Technical state and completed work — do not repeat

### P01-G
- Bounded repository guard implementation/test SHA: `68bb9469cac6f186c637f84a0d4a5417655d1446`.
- Nine GitHub Actions check runs were verified SUCCESS on that exact SHA.
- The guard covers declared repository roots and supported syntax, including literal `module.require()` and `process.mainModule.require()` patterns.
- This does not prove universal absence of dynamic loaders, external consumers, installed launchers, other processes, or Android runtime behavior.

### P09 current-source findings
Already reconciled in the P09 checkpoint; do not repeat the historical caller census absent a source change:
- `src/nexo/application/continuity-queries.mjs`: five exported query/preview APIs call `createNexoContinuityStore(...).loadCurrent()` directly; no admitted context is acquired and held through snapshot use.
- `src/nexo/application/chronicle-append.mjs`: `runNexoChronicleAppend` constructs stores and calls `loadCurrent()` before `openNexoContinuityOwner()`.
- `src/nexo/application/index.mjs`: publicly re-exports Chronicle append and query/preview APIs. Admission belongs at the public application API, not only in a CLI parent.
- `scripts/nexo-chronicle-session.mjs`: direct child entrypoint delegates to public `runNexoChronicleAppend`; direct callers must be covered.
- P09 pre-read admission is **OPEN / NOT ENFORCED**.
- External/dynamic/indirect consumers remain **UNKNOWN / OPEN**.
- The D1–D6 contract does not select the lock, identity, cleanup, or release mechanism.

### Other gates
- P05-C ratified; P05 OPEN because durable/interprocess BLOCKED enforcement, safe incident resolution, and readmission evidence are missing.
- P07-C UNKNOWN/BLOCKING. B2 and B3 are not demonstrated. Selected P07 mechanism: **NONE**.
- P08 mapping ratified; common resolver, CLI grammar, compatibility implementation/evidence remain pending.
- O7 UNKNOWN/OPEN; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL.
- `authorization: NOT_EVALUATED`; commissioning/protected effects STOP.
- C3/G2 were resolved by commit `87decf9e...`; do not reopen without new evidence.

## 6. B2/B3 crosswalk conclusions

Crosswalk:
`NEXO_NCS/BUILD/NCS_M0_B2_B3_RATIFIED_DECISIONS_TO_EVIDENCE_CROSSWALK_2026-11-29.md`
created in commit `174947d127e0d22f9f9186ff1fed837d60c02816`.

**B2 — replacement-safe cleanup**
- APP-OWNER/FS-OWNER, R-OBJ/R-NAME, and residue-retention policies are ratified.
- Cleanup must affect exactly the object that was validated and authorized.
- A path-based check followed by delete is insufficient.
- A stable dirfd does not automatically provide compare-and-unlink.
- No real destructive syscall seam or end-to-end oracle currently proves checked object = affected object.
- No cleanup is authorized; B2 remains UNKNOWN/BLOCKING.

**B3 — durable interprocess BLOCKED**
- P05-C/O6-G5 define UNKNOWN/BLOCKED and manual owner authority.
- No durable state observable by a new independent process, anti-reinitialization guarantee, or crash-consistency proof has been established.
- A process-local failure variable or lock disappearance cannot be treated as durable state.
- Missing/corrupt/absent state must never silently become AVAILABLE.
- No mechanism is selected; B3 remains UNKNOWN/BLOCKING.

**Candidate composition (hypothesis only):**
- dirfd/openat2 or equivalent path-resolution control;
- kernel-level exclusion;
- persistent state representing BLOCKED;
- admission/release protocol.

No component's isolated properties prove the composition. Potential weaknesses include replacement between check and unlink, kernel-lock disappearance after process death, replaceable/reinitializable persistent markers, incomplete participant coverage, filesystem-specific durability, and mismatch between host test harness and Android/Termux. This is not an approved design.

## 7. R1 environment and limits

Reference device:
- POCO X7 Pro, model 2412DPC0AG.
- Android 16 / API 36.
- HyperOS 3.0.302.0.WOJMIXM.C07.
- Termux F-Droid 0.119.0-beta.3, code 1022.
- Node.js 26.4; Git 2.55.
- Android sandbox, private Termux HOME, manual foreground, no root authority.
- Effective kernel/filesystem fingerprint remains pending.

Do not assume desktop Linux semantics equal Android. Do not assume openat2 is available or exposed to Node. Do not assume filesystem durability semantics. Do not run device/Termux/target tests without a specific authorized window. A harness test is not real target or power-loss evidence.

## 8. Current task: Claude independent adversarial review

The user asked whether Claude could help with B2 and B3, then requested full instructions because Claude tends to stop for lack of context. The assistant provided a comprehensive read-only prompt. The exact prompt is preserved in §9 below.

Claude's role:
- independent adversarial reviewer;
- read project documents and inspect exact source in read-only mode;
- evaluate B2/B3 properties, candidate mechanisms, failure sequences, test oracles, and R1 dependencies;
- return a full report only;
- no repo changes, commits, code/tests/workflows, mechanism selection, target operations, or gate closure.

When Claude returns:
1. Treat its report as untrusted input, not authority.
2. Compare every factual claim to primary repo files and exact source.
3. Identify novel deltas only; do not repeat the prior caller census or crash-cut analysis.
4. Challenge its proposed mechanisms with concrete counterexamples.
5. Separate DEMONSTRATED / HYPOTHESIS / UNKNOWN / BLOCKING.
6. Do not accept a design or implement anything merely because Claude recommends it.
7. If a genuinely new decision is needed, prepare a specific proposal for owner ratification before implementation.
8. Continue toward M0 closure, but if B2/B3 remain unprovable, preserve UNKNOWN/STOP and move only to another independent M0 obligation that can safely progress.

## 9. Exact Claude prompt to send

Copy and send the following complete instruction to Claude:

---

# NCS M0 — MISIÓN DE INVESTIGACIÓN ADVERSARIAL B2/B3
## Expediente técnico, contexto, restricciones y entregables

Claude:

Necesito que actúes como investigador y revisor técnico adversarial independiente de NCS M0. Tu misión es estudiar a fondo los problemas B2 y B3, determinar qué falta para resolverlos y establecer si existe una arquitectura técnicamente defendible.

No quiero una respuesta superficial ni una lista genérica de mecanismos de locking. Necesito que comprendas el estado real del proyecto, sus decisiones constitucionales, sus hallazgos previos y las limitaciones del entorno de ejecución.

**Tu primera obligación es recuperar y leer la información indicada antes de emitir conclusiones. No trabajes a ciegas.**

### 1. Identificación del proyecto

Repositorio: `https://github.com/snowdenxrp/aldea-ia`

Rama de trabajo: `ncs-m0-p09-pre-read-admission-implementation-2026-11-29`

Último checkpoint documental conocido: `577b6657e6f9b416f6ddfbb12d4df3c901417946`

Fuente canónica: `NEXO_NCS/STATUS.md`.

La misión global es cerrar NCS M0 con evidencia verificable. No trabajamos en M1, Lúmina, STEP 7 ni funcionalidades nuevas.

### 2. Documentación obligatoria

Recupera desde la rama indicada:

1. `NEXO_NCS/STATUS.md`
2. `NEXO_NCS/BUILD/NCS_M0_P09_PRE_READ_ADMISSION_DEPENDENCY_CHECKPOINT_2026-11-29.md`
3. `NEXO_NCS/BUILD/NCS_M0_B2_B3_RATIFIED_DECISIONS_TO_EVIDENCE_CROSSWALK_2026-11-29.md`
4. `NEXO_NCS/DECISIONS/NCS_M0_P07_V22_V23_OWNER_RATIFICATION_2026-11-27.md`
5. `NEXO_NCS/DECISIONS/NCS_M0_P07_A_P05_O6_OWNER_DECISIONS_2026-11-27.md`
6. `NEXO_NCS/BUILD/NCS_M0_D2_P05_POLICY_C_TECHNICAL_DEFINITION_2026-11-03.md`
7. `NEXO_NCS/BUILD/NCS_M0_D2_P03_P04_CONTRACT_RATIFICATION_PROPOSAL_2026-11-03.md`
8. `NEXO_NCS/BUILD/NCS_M0_B2_B3_CANDIDATE_SUFFICIENCY_REVIEW_2026-11-28.md`
9. `NEXO_NCS/BUILD/NCS_M0_COMPOSED_ADMISSION_CRASH_CUT_ANALYSIS_2026-11-28.md`
10. `NEXO_NCS/BUILD/NCS_M0_D2_P07C_CONTINUITY_WRITER_READER_INVENTORY_D8B5CA8_2026-11-26.md`
11. `NEXO_NCS/BUILD/NCS_M0_O7_P07C_P05_TRACEABILITY_EVALUATION_2026-11-27.md`

If a file is missing, locate its authoritative version and record its ref/blob. Never invent content.

### 3. Ratified owner decisions

P07 V2.2 and V2.3 were expressly ratified on 2026-11-27. V2.2 is the base; V2.3 is the normative delta/oracle/traceability correction and prevails only where it corrects V2.2.

P07-A:
- one explicit root;
- ambiguous aliases, paths or mounts => STOP/UNKNOWN;
- hardlinks are classified separately;
- do not infer the constitutional root.

P05 O6/G5:
- incident reclassification is manual and belongs to the owner;
- each incident needs an evidence dossier;
- PID, lock, token, TTL, timestamp, or process/lock absence never authorizes reclassification.

APP-OWNER:
- exact attribution by operation/object/role/lifecycle;
- distinct from FS-OWNER;
- if not proven, retain residue and remain UNKNOWN/BLOCKED.

Residues:
- indefinite retention during M0;
- no TTL, quota or automatic purge;
- storage pressure => STOP and owner review.

These are ratified policies, not proof of enforcement and not mechanism selection.

### 4. Existing technical state

P01-G:
- bounded repository guard CI-verified on code/test SHA `68bb9469cac6f186c637f84a0d4a5417655d1446`;
- nine checks succeeded on that exact SHA;
- coverage is limited to declared repository roots and supported syntax;
- this is not proof of all dynamic loaders, external consumers, Android runtime or other processes.

P09:
- five exported query/preview APIs in `src/nexo/application/continuity-queries.mjs` call `loadCurrent()` directly without common admission held through snapshot use;
- `src/nexo/application/chronicle-append.mjs` constructs stores and reads Chronicle/Continuity before `openNexoContinuityOwner()`;
- `src/nexo/application/index.mjs` publicly re-exports these APIs;
- `scripts/nexo-chronicle-session.mjs` is a direct child entrypoint delegating to public `runNexoChronicleAppend`;
- admission belongs in public application APIs, not only a CLI parent;
- P09 remains OPEN / NOT ENFORCED;
- external/dynamic/indirect consumers remain UNKNOWN/OPEN.

Do not repeat the historical caller census absent a source change.

P05-C policy ratified, P05 OPEN. P07-C UNKNOWN/BLOCKING. P08 mapping ratified but implementation/CLI compatibility pending. O7 UNKNOWN/OPEN; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL.

### 5. B2 — replacement-safe cleanup

Prove that a destructive operation affects exactly the object validated and authorized.

Investigate:
- R-OBJ and R-NAME;
- APP-OWNER versus FS-OWNER;
- symlinks, hardlinks, nlink;
- namespace and mount changes;
- TOCTOU races;
- actual destructive syscall;
- linearization seam.

Answer:
1. What mechanism guarantees the deleted object is exactly the authorized object?
2. Which filesystem operations provide or defeat that guarantee?
3. Does dirfd alone solve it?
4. What if the name changes after acquiring the descriptor?
5. What if nlink changes?
6. How is APP-OWNER proven for the actual operation?
7. Which counterexamples still break the candidate composition?

Do not confuse a stable descriptor with compare-and-unlink.

### 6. B3 — durable interprocess BLOCKED

Prove that UNKNOWN/BLOCKED still prevents normal operations after the original process disappears.

Investigate:
- SIGKILL, process crash, reboot, and power loss where claimed;
- corrupted, absent, replaced or reinitialized state;
- independent processes;
- mutual exclusion and atomicity;
- persistence ordering, fsync and directory durability;
- filesystem recovery and admission linearization.

Answer:
1. How does a new invocation discover a prior block?
2. How is absence/corruption prevented from becoming AVAILABLE?
3. What if a kernel lock disappears after process death?
4. What if persistent state is replaceable?
5. What can a transactional DB guarantee and not guarantee?
6. How can a separate process prove durable BLOCKED?
7. Who may authorize recovery?
8. How is automatic recovery prevented from violating O6/G5?

Process death must never automatically convert UNKNOWN/BLOCKED to AVAILABLE.

### 7. Candidate composition — hypothesis only

Evaluate:
- dirfd/openat2 or equivalent path-resolution control;
- kernel exclusion;
- persistent BLOCKED state;
- admission/release protocol.

Not approved or selected. Do not assume individually correct mechanisms compose correctly.

Compare relevant alternatives such as flock, fcntl/OFD locks, persistent records, tombstones, epochs/generations, journaling, transactional DBs, daemons and native bindings.

For each identify real guarantee, non-guarantee, crash behavior, replacement resistance, filesystem/kernel dependencies, Android/Termux availability, recovery risks and proof tests.

### 8. R1 environment

- POCO X7 Pro, model 2412DPC0AG;
- Android 16 / API 36;
- HyperOS 3.0.302.0.WOJMIXM.C07;
- Termux F-Droid 0.119.0-beta.3, code 1022;
- Node.js 26.4; Git 2.55;
- Android sandbox, private Termux HOME, manual foreground, no root authority;
- effective kernel/filesystem fingerprint pending.

Do not assume desktop Linux equals Android, openat2 availability, Node API exposure, ext4-like durability, or that a harness proves target/power-loss behavior. Do not execute device/Termux or destructive tests.

### 9. Intervention restrictions

- Read-only inspection only.
- No repo file, code, test, workflow or documentation changes.
- No implementation and no unilateral mechanism selection.
- No bootstrap, cleanup, readmission, target-store operations or protected effects.
- No gate closure or PASS from harness.
- Do not alter ratified decisions.
- If information is missing, name the exact artifact/symbol/syscall/version/evidence required and continue with what can be assessed.

### 10. Required report

A. Executive summary: can B2 and B3 be demonstrated with the candidate composition?

B. Property matrix with:
- property;
- candidate mechanism;
- existing evidence;
- counterexample;
- proof test;
- R1 dependency;
- verdict: DEMONSTRATED / HYPOTHESIS / UNKNOWN / BLOCKING.

C. B2 analysis.

D. B3 analysis.

E. Composition analysis: what it solves, what it does not, and inter-layer races.

F. Concrete adversarial sequences.

G. Progressive test plan: deterministic unit tests, concurrency, crash, filesystem, R1; identify what can be proved without the device.

H. Recommendation, separately for B2 and B3:
1. defensible architecture can be proposed for owner ratification;
2. design changes needed;
3. insufficient evidence to select a mechanism;
4. requested guarantees cannot be demonstrated within known R1 constraints.

Do not merely confirm prior hypotheses. Try to break them. For each challenged prior claim, identify document, section, claim, technical evidence and consequence.

**Priority is NCS M0 safety/integrity, not rapid implementation. Return the complete report; do not commit or modify the repository.**

---

## 10. Immediate continuation instructions for the next ChatGPT session

At the start of the next session:

1. Read this handoff file first.
2. Fetch the working branch and verify its current remote HEAD. Do not infer HEAD from the commit list above.
3. Read canonical STATUS and the checkpoint/crosswalk listed in §3. Confirm whether any later commits superseded this handoff.
4. Ask the user for Claude's report only if it has not yet been provided. Do not ask them to repeat already-preserved project context.
5. If Claude's report is available, cross-review it against primary repo sources and exact code. Do not repeat old inventories.
6. Save every new material finding, decision, and completed step in the working branch with a commit and remote verification before moving to the next unit.
7. Keep the mission on M0 closure. Preserve all gates and STOP boundaries.

### Non-negotiable continuity rules

- Do not claim a write succeeded until the GitHub tool reports a commit and the exact file/commit is fetched or otherwise verified remotely.
- Distinguish branch HEAD SHA, commit SHA, and file blob SHA.
- Never claim CI-VERIFIED without exact-SHA CI evidence.
- Never claim PASS from documentation alone.
- Never treat missing state, dead PID, expired TTL, missing lock, or process exit as authorization to readmit.
- No commissioning or protected effects; `authorization: NOT_EVALUATED`.
- Avoid repeating completed audits. Inspect deltas only.
- Termux instructions should be short and split into manageable commands if user execution becomes necessary.
