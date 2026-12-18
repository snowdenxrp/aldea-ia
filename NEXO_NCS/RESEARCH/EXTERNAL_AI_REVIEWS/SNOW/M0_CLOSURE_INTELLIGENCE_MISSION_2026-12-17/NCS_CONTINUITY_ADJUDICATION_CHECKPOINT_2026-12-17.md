# NCS — Continuity adjudication checkpoint after Snow M0 Closure Intelligence (2026-12-17)

**Purpose:** preserve the reviewed findings and exact continuation point in GitHub. This is a documentary checkpoint only. It does not alter implementation, tests, workflows, CI, branches other than this document commit, device state, stores, authority, or M0 gate status.

## 1. Verified repository anchors

### Evidence archive branch

- Repository: `snowdenxrp/aldea-ia`
- Branch: `ncs-m0-closure-intelligence-mission-2026-12-17`
- Branch HEAD before this checkpoint: `9bd421f4ef409129fe9f13da3f550817db1f7933`
- Latest prior commit: `9bd421f4ef409129fe9f13da3f550817db1f7933` — `Add files via upload`
- Commit timestamp: `2026-12-18T04:26:57Z` (2026-12-17 22:26 CST).
- The mission folder contains **20 Markdown files**, not 17. A previous conversational count of 17 was incorrect; this checkpoint records the corrected count and complete inventory below.
- The mission branch is treated as an evidence/archive branch, not automatically as the canonical product-state branch.

### Canonical product branch inspected

- Branch: `ncs-m0-p01g-template-interpolation-fix-2026-12-05`
- Current branch HEAD verified through GitHub: `e91212f4705ceac9842ed0580af80da4542146c6`
- `NEXO_NCS/STATUS.md` blob: `b1134e18f3a2e27069381d67641964934538e83c`
- `NEXO_NCS/OPERATIONS/NON_REPETITION_PROTOCOL.md` blob: `0b96b8402b9db092b31841d6000723dac047e450`
- `NEXO_NCS/MASTER/README.md` blob: `97fbfc63004432de3d2e99e66f534d4e0d8ed774`
- `NEXO_NCS/CORE/README.md` blob: `82db0ac21edcb9a9bdcbb2760da8f48c7ad3ca36`
- The source branch tree contains the NON_REPETITION protocol. The archive branch must not be assumed to contain the same canonical tree or current STATUS merely because it stores this mission's reports.
- The protocol itself says it is a proposal associated with PR #111 and is operationally canonical only after integration into the canonical branch. Do not claim PR #111 was merged or the protocol integrated without fresh remote evidence.

## 2. Reviewed mission inventory — 20 files

All 20 files in the mission folder were retrieved/reviewed as documentary evidence. Blob SHAs are recorded so future sessions can reuse this exact review and reopen only on a concrete delta.

| # | File | Blob SHA |
|---:|---|---|
| 1 | `Ataques adversariales.md` | `4b4331c79fb6dfd7f102c24e6da89f009e2e3034` |
| 2 | `Autoauditoría (1).md` | `9892b6a1cd9b4e1129a998ee1259fccf4b1a7ef8` |
| 3 | `Autoauditoría.md` | `3e14386dabc7e905ed7b3c0d6ec5267aef8b6d5d` |
| 4 | `Clasificación de conclusiones.md` | `4fabb917a3ebf242be8b1dc2b756cffd1cf374d0` |
| 5 | `Completamiento y clasificación final.md` | `951fd2fb662bda5d43d22436f3389ee69ea8e07b` |
| 6 | `Decisiones del propietario (1).md` | `2bbc9e82e7e3557e4b4bfcffcb2c3b23f56fe3a` |
| 7 | `Estado canónico vigente.md` | `45b827e1b4eb6d154eba740181c8a312430f1541` |
| 8 | `Grafo de dependencias.md` | `8c0203af54f2dc8ffb5b0270cc94ac8a4169263a` |
| 9 | `M0_CLOSURE_EVIDENCE_BLOCKER_RESOLUTION_2026-12-17.md` | `b88d6f69af2b713102893e3dac77af54ce77ba88` |
| 10 | `Matriz de discrepancias.md` | `d3948437943ca8b8de1cf25b6c2c418bdd93183a` |
| 11 | `Matriz de evidencia y bloqueos.md` | `b04b49883367c28b38fbe17b600f2a08357a79d7` |
| 12 | `Matriz final de requisitos.md` | `035eba8514432fb04d4f0d894ef2d8fbc0451f4c` |
| 13 | `No repetir y evidencia faltante.md` | `65258953f0faa912a25ba4fab650e0a258310f00` |
| 14 | `Procedencia y continuidad.md` | `bad96c9f4468298169a5087d8ebf7347357abc44` |
| 15 | `Propuestas técnicas.md` | `ca9bb635f95c2a952f8c81dc764280fe884f06fa` |
| 16 | `README.md` | `e8b26db2d266341858465da890f95d0ef7d69cea` |
| 17 | `Ruta mínima de cierre.md` | `4705b443829bd743ba09ce7bba663c0a244b0899` |
| 18 | `Snapshot evaluado y comparación.md` | `b3ce43ef475728389b8350c401b2a407d11d8caf` |
| 19 | `Índice y handoff (1).md` | `d1820edc1d20cf84608a8304fe4e8d0258adebd1` |
| 20 | `Índice y handoff.md` | `ca5e735b5953d7477ace1b04ad57890d45418617` |

**Inventory note:** the original README and first index describe a nine-document delivery, while subsequent reconciliation and completion uploads added further files. The current GitHub directory inventory is the 20-file list above; use it rather than the stale nine-document description. The two similarly named index/auto-audit files are distinct historical artifacts; do not overwrite or silently merge them.

## 3. New high-priority B2 finding — release retry can remove a successor lock

**Classification: static code-path finding; not dynamically reproduced.**

Current source branch evidence:
- File: `src/nexo/core/continuity-store-internal.mjs`
- Blob: `129ece5a2cd3d7cbe05e6cdac1dc7be653eb46d7`
- Relevant release closure: approximately lines 67–92.
- The closure reads the owner record once, compares the token, then calls `rm(lockPath, { recursive: true, force: true })`.
- If that first removal throws, the retry calls `rm(lockPath, ...)` again **without re-reading the owner record and without re-establishing object identity/APP-OWNER immediately before the second destructive operation**.

### Race and preconditions

1. Invocation A validates its token against the lock currently at `lockPath`.
2. A's first recursive removal fails.
3. Before A's retry, the old lock path is removed/replaced and a legitimate successor invocation B acquires a new lock at the same path.
4. A retries the path-based recursive removal. It can now remove B's successor lock even though B is the current owner.

This requires the first removal to fail and a successor to acquire the same path before the retry. It does **not** require a malicious same-UID attacker; an ordinary cleanup/reacquisition interleaving is sufficient if those preconditions occur. The report identifies this as the strongest new B2/B3-adjacent finding.

**Impact:** loss of the successor's coordination lock; potential violation of O4/R-OBJ and APP-OWNER. The existing token check protects only the first attempt, not the second attempt. A path string is not stable object identity.

**Scope distinction:** the inspected Chronicle release path in `src/nexo/core/chronicle-store.mjs`, blob `59d2fdebbcd6ddfb3bbe9524d8da7f52397b4e3a`, performs one token check and one path-based `rm`; the specific retry-without-revalidation finding is established for the Continuity release closure. Do not generalize this exact retry sequence to Chronicle without new evidence.

**Not yet demonstrated:** no race was executed; no test or CI result proves the successor-lock deletion in practice. Keep the finding as statically demonstrated control-flow risk with runtime manifestation UNKNOWN. Do not call it a reproduced exploit or PASS/FAIL test result.

**Do not implement a quick fix yet.** Any eventual correction must be evaluated against ratified P07 V2.2+V2.3, APP-OWNER, R-OBJ/R-NAME, C3/G2 and O1–O9. Rechecking token alone may still leave a TOCTOU window; comparing a path stat immediately before unlink is not automatically an atomic compare-and-unlink.

## 4. Existing B2/B3 blockers retained

### B2 / O4 — object identity and replacement-safe cleanup

- The current implementation validates a token through a path and performs recursive cleanup by path.
- It does not prove that the object affected by the destructive syscall is the exact object attributed to the admitted operation.
- Missing evidence includes the real internal product seam, syscall/object actually affected, APP-OWNER linkage, R-OBJ and R-NAME continuity, namespace/nlink oracles, and protected/successor sentinels.
- The new retry finding adds a second destructive attempt that lacks owner revalidation; it does not replace the earlier token-check/TOCTOU gap.

### B3 / O1, O2, O5, O6 and O9

- `lockReleaseFailures` is process-local in Continuity; it cannot be the durable admission record after owner death.
- PID and age are not authoritative durable state predicates.
- The code path can treat ENOENT/disappearance as removal of the previous failure marker and permit readmission; absence must not mean AVAILABLE.
- Existing tests for malformed owners, stale locks, contenders, cleanup retry and business persistence/release separation remain useful partial evidence. They do not prove a real owner crash, confirmed reaping, durable BLOCKED state, or independent-process discovery.
- O9a has partial separation of business persistence from release outcome; O9b/O9c remain gaps.

No mechanism is selected. Do not infer SQLite, WAL, flock, fcntl/OFD, dirfd/openat2, marker, tombstone, epoch, daemon, journal or native addon as the answer. The design package explicitly requires claim and oracles before mechanism selection.

## 5. P01-G new finding — static scanner false-negative mechanism

**Classification: static analyzer soundness defect demonstrated by source inspection; production bypass not demonstrated.**

The latest Snow report identifies a concrete false-negative path in `canStartRegex()`:
- It uses the preceding token rather than a balanced grammatical/lexical state.
- Certain preceding tokens such as `)`, `}` or `.` can cause a regex literal to be treated as not starting a regex.
- A regex containing a raw `//` can then be tokenized as a line comment and consume following source, including an `import()` expression.
- Because `specifiers()` and `hasComputedLoader()` share the tokenizer, the false negative can hide literal, computed, static and require/createRequire loader evidence from the scanner.
- Snow defines regression cases R1–R8 and negative/non-regression cases N1–N12, and describes a minimal parser correction as a proposal.

**Limits:** this demonstrates a scanner soundness flaw in the inspected source; it does not demonstrate an actual unauthorized runtime import or a real production bypass. The latest report states bypass in the current product is not demonstrated. Preserve that distinction.

**Next P01-G step:** review the precise patch proposal and its R1–R8/N1–N12 oracle coverage as a separate documentary adjudication. No edit, test, `node --check`, `npm test`, CI dispatch or approval is authorized by this checkpoint. Any future validation must first verify the separately authorized archive/manifest for `bfb08abdb3e6c8428a4b38e7e6bb68ecfd9980c8`, expected tree `8478f6443e97b0104c0bd013df39b0f7887fcf07`, and expected guard blob `9deb79f49ba9cb6950c7a544406342b530cb9fd3`; do not substitute the historical guard blob `aca865e7...`.

## 6. P05, P08, P09, O7, RAW-2 and transversal status

- **P05:** P05-C policy is ratified; P05 remains OPEN. Four acceptance layers remain without one consolidated owner-approved checklist. Enforcement must be durable/interprocess and consistent with P07; do not treat policy ratification as implementation or closure.
- **P08:** root-to-store mapping is ratified: one canonical root derives Continuity `.nexo-continuity.json` and Chronicle `.nexo-chronicle.json`; normal operation does not accept independent store paths or environmental fallback; Chronicle initialization is separate and append must never initialize. Resolver/enforcement implementation remains pending. No production physical root/path is ratified.
- **P09:** declared universe is ratified (repository/package, entrypoints, child processes, workflows and declared launchers); effective coverage remains OPEN/UNKNOWN. Dynamic loaders and unidentified external consumers remain UNKNOWN. The report identifies pre-read enforcement gaps, including direct `loadCurrent()` routes; do not repeat the historical caller census absent a concrete changed blob or new surface.
- **O7:** UNKNOWN/OPEN; it is a conjunction, not a single RAW-1/RAW-2 result. Gaps include P09/pre-read coverage, RAW-2(b), aliases/physical separation, main/Actions perimeter depending on the owner's scope decision, and dependent P08/P07 evidence.
- **RAW-2(a):** code/policy work and a documented run exist in the latest STATUS/report history, but the report explicitly limits the evidence to its exact SHA and run. It does not close O7 or any other gate. Do not transfer CI between SHAs or scopes.
- **RAW-2(b):** fail-open/revision-zero behavior remains unadjudicated. Owner decision required; do not silently fold it into RAW-2(a).
- **E2/E3:** canonical definitions and closure criteria exist in STATUS (lines around 640–660 in blob `b1134e18...`). The gap is evidence of sustained control during a specific R1 window, not absence of a definition. E2/E3 remain PARTIAL / NOT CLOSED.
- **O8:** UNKNOWN; a historical partial fingerprint is not a complete invocation-bound target fingerprint and does not prove fsync/power-loss durability.
- **O9:** PARTIAL; O9b/O9c remain gaps.

## 7. Ratified decisions not to reopen

Unless the owner issues a new explicit decision, preserve the recorded decisions:
- P07 V2.2 base plus V2.3 delta ratified; V2.1 is historical.
- P07-A explicit approved root; ambiguous aliases/symlink/bind-mount or unresolved namespace conditions STOP/UNKNOWN; hardlinks remain a separate class.
- APP-OWNER strict object ↔ admitted operation ↔ role ↔ lifecycle attribution; token/name/PID/age/hash alone are insufficient.
- O6/G5 manual, incident-specific owner reclassification only; no automatic stale recovery or readmission.
- M0 residue retention is indefinite; no TTL/quota/automatic purge.
- C3/G2: any temporary displacement of a protected name or change to protected inode nlink is an impact even if later restored.
- P05-C policy ratified; P05 itself remains OPEN.
- P08 mapping and init/append separation ratified; implementation pending.
- P09 declared universe ratified; effective coverage open.
- RAW-2 policy decision is separate from P08 and does not prove physical separation or authorize runtime changes.
- P01-A=L and existing P03/P04 D1–D6 decisions remain as documented.

## 8. Owner decisions / unresolved UNKNOWN-STOP

The following remain owner-reserved or UNKNOWN unless a later authoritative source has already resolved them:
1. U2: which branch is authoritative for the 34-commit `ncs-m0-active-closure-2026-11-28` line and how its B2/B3/O8/E2-E3 deltas are reconciled with the current source branch.
2. B2/B3 claim boundary: cooperative writers only vs same-UID active writer and/or stronger crash/power-loss claims; the claim must define actors, namespace, lifecycle and durability.
3. P05 single acceptance checklist, including layers, actor scope and meaning of durable.
4. P08 implementation package details: exception handling and physical root selection, without reopening the already-ratified logical mapping.
5. RAW-2(b) fail-open adjudication.
6. O7 perimeter (including main/Actions) and P09 claim boundary within the ratified universe.
7. P01-G next-step authorization after verified archive/manifest and documentary review of R1–R8/N1–N12.
8. R1 window authorization for the exact missing E2/E3/O8 evidence.
9. PR #111 / NON_REPETITION integration decision and L415 independent-review sufficiency decision, unless updated by a later authoritative owner record.
10. Any mechanism selection for B2/B3, only after claim, oracles and permitted target capabilities are established.

## 9. Non-repetition register and next sequence

### Do not repeat without a concrete delta

- Do not repeat the lock implementation inventory, O1–O9 matrix, owner-malformed/stale/contender/retry test inventory, CI #4641 review, P08 logical mapping ratification, P09 historical caller census, E2/E3 definition search, historical Termux inventory, or P01-G E1–E8 historical review on unchanged blobs.
- Reopen only for a changed code/document blob, new caller/loader/actor/surface, contradictory test/CI/target evidence tied to SHA/environment, or a new explicit owner decision.
- The retry-without-revalidation path is a new documented sub-finding within B2; preserve it and do not rerun broad audits to rediscover it.

### Recommended order

1. **B2/B3 adjudication first:** define claim/actor boundary; write exact R-OBJ/R-NAME and O1/O2/O5/O6/O9 oracles; explicitly include the release-retry interleaving above. No mechanism selection yet.
2. **P01-G separately:** assess the proposed tokenizer correction and all R1–R8/N1–N12 cases as a document-only review. Do not run checks until separately authorized and archive integrity is verified.
3. **Documentary adjudications:** settle the P05 checklist, P08 exception/implementation package, RAW-2(b), O7 perimeter and P09 residual coverage without code.
4. **Dependencies:** reconcile U2; then identify exactly which R1 evidence is still missing. Do not request a new broad device inventory.
5. **Implementation/testing/CI/R1:** only after explicit authorization for each scope, exact SHA and environment; independent review and exact-SHA evidence required.

## 10. State and hard boundaries

- NCS M0 remains **INCOMPLETE**.
- P07-C remains **UNKNOWN/BLOCKING**.
- B2/O4 remains **UNKNOWN/BLOCKING**; B3/O1/O2/O5 remains **GAP/UNKNOWN**.
- P05 OPEN; P09 OPEN/UNKNOWN; O7 UNKNOWN/OPEN; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL/NOT CLOSED; P08 DECIDED/RATIFIED — IMPLEMENTATION PENDING; P01-G OPEN.
- `authorization: NOT_EVALUATED`; protected effects STOP; UNKNOWN-STOP preserved.
- No code/tests/workflows/CI execution, no R1/Termux/POCO operation, no stores, no bootstrap, no cleanup/readmission, no PR #110/#111 changes, no merge, no commissioning, no M1/STEP 7.
- This checkpoint records evidence and next steps only. It does not authorize any implementation or gate transition.

## 11. Sources of record

Primary Snow mission documents are the 20 files inventoried in §2. Canonical product-state anchors are the source branch and blobs in §1. The static retry finding was independently checked against the source-branch code excerpt in `src/nexo/core/continuity-store-internal.mjs` blob `129ece5a2cd3d7cbe05e6cdac1dc7be653eb46d7`; Chronicle comparison blob `59d2fdebbcd6ddfb3bbe9524d8da7f52397b4e3a`. No source file was modified.
