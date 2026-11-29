# NCS M0 — B2 removed-operation inventory and Claude delta reconciliation — 2026-11-29

## Scope and evidence boundary

Read-only source inventory on branch `ncs-m0-b2-claude-delta-reconciliation-2026-11-29`.

- `src/nexo/core/continuity-store-internal.mjs` blob: `129ece5a2cd3d7cbe05e6cdac1dc7be653eb46d7`.
- `src/nexo/core/chronicle-store.mjs` blob: `59d2fdebbcd6ddfb3bbe9524d8da7f52397b4e3a`.

This reconciles the Claude report pasted on 2026-11-29. It does not claim runtime reachability, exploitability, R1 evidence, or B2 closure. No tests, runtime, device, lock mutation, cleanup, readmission, or commissioning were performed.

## Complete lexical inventory in the two inspected files

The search covered calls matching `rm(`, `unlink(`, `rmdir(`, and `rename(` in both complete fetched source files.

### Continuity store

| Line | Operation | Containing path / purpose | Lock remover? |
|---:|---|---|---|
| 64 | `fsModule.rm(lockPath, { recursive: true, force: true })` | `acquireLock`: cleanup after owner.json write failure | Yes — R5 |
| 71 | `fsModule.rm(lockPath, { recursive: true, force: true })` | `release`: first cleanup after token check | Yes — R1 |
| 78 | `fsModule.rm(lockPath, { recursive: true, force: true })` | `release`: retry after first cleanup error | Yes — R2 |
| 199 | `fsModule.rm(temporaryPath, { force: true })` | `removeStaleTemporaryFiles`: stale document-temp cleanup | No |
| 214 | `fsModule.rename(tempPath, filePath)` | `writeEnvelope`: publish document temp | No |
| 216 | `fsModule.rm(tempPath, { force: true })` | `writeEnvelope`: temp cleanup after write/rename error | No |
| 268 | `fsModule.unlink(tempPath)` | `writeInitialEnvelope`: remove own unique temp | No |
| 310 | `fsModule.unlink(tempPath)` | `writeInitialEnvelope`: error cleanup of own temp | No |

### Chronicle store

| Line | Operation | Containing path / purpose | Lock remover? |
|---:|---|---|---|
| 71 | `fsModule.rm(lock, { recursive: true, force: true })` | `acquireLock`: cleanup after owner.json write failure | Yes — R4 |
| 78 | `fsModule.rm(lock, { recursive: true, force: true })` | `release`: cleanup after token check | Yes — R3 |
| 178 | `fsModule.rm(temporaryPath, { force: true })` | `removeStaleTemporaryFiles`: stale document-temp cleanup | No |
| 193 | `fsModule.rename(temp, filePath)` | `writeDocument`: publish document temp | No |
| 195 | `fsModule.rm(temp, { force: true })` | `writeDocument`: temp cleanup after write/rename error | No |

No `unlink(` or `rmdir(` calls were found in Chronicle. No `unlink(` or `rmdir(` calls were found in Continuity beyond the two listed temp-file `unlink` calls. This is a lexical inventory of these two exact blobs, not of all repository callers or dependencies.

## Reconciliation of Claude's R1–R5

- R1: confirmed as a path-based recursive lock removal in Continuity release, preceded by owner-token comparison; no object-identity revalidation is visible between comparison and removal.
- R2: confirmed as a second path-based recursive removal after the first `rm` throws; no second owner-token read is visible. Whether the described delete-then-error-and-reacquire interleaving is reachable under the target Node/filesystem semantics remains UNKNOWN.
- R3: confirmed as a path-based recursive lock removal in Chronicle release, preceded by owner-token comparison; no object-identity revalidation is visible between comparison and removal.
- R4: confirmed as path-based recursive cleanup in Chronicle acquire after owner-record write failure. The code's comment says this actor created the directory, but no identity check binds the cleanup to the originally created directory if the pathname is replaced.
- R5: confirmed as the analogous Continuity acquire cleanup after owner-record write failure, with the same pathname/identity limitation.

The acquire cleanup operations R4/R5 are distinct call sites from release R1/R3 and retry R2. Their existence does not prove that another actor can replace the directory in the relevant interval. Reachability remains UNKNOWN.

## Important distinctions

1. The stale-lock branch in both `acquireLock` implementations fails closed with `*_LOCK_STALE_RECOVERY_REQUIRED`; it does not automatically reclaim the stale lock with `rm`.
2. Document temporary-file cleanup and document `rename` are not lock removers. They remain relevant to P07 document-publication analysis but must not be mixed into the lock-remover inventory.
3. Both lock implementations use path-based `rm`; the inspected code does not bind the object being removed to an opened directory descriptor / `fstat` identity at the removal point.
4. `owner.json` token comparison is APP-OWNER evidence at read time; it does not alone establish R-OBJ or R-NAME continuity through the later path-based removal.
5. The report's Chronicle observation is accurate with a qualification: `readLockOwner` catches read/parse errors and returns `null`; in the release closure this becomes `{status: "not_owned"}`. In the acquire collision path, a second bounded read distinguishes ENOENT (retry) from other read errors, which become `NEXO_CHRONICLE_LOCK_STATE_UNKNOWN`. Thus the UNKNOWN code is swallowed by the helper used for release, not universally discarded by all Chronicle acquire paths. Whether release must expose UNKNOWN rather than not_owned is a contract/owner decision, not silently changed here.

## Status and next safe step

B2 remains **UNKNOWN/BLOCKING**. This source inventory does not prove exploitability, a successful adversarial rename seam, or sufficient COVERED/RAW classification.

Next safe step: reconcile this complete two-file call-site inventory with the ratified P07 V2.2/V2.3 crosswalk and Claude's separate seam-design review. Keep the seam review distinct: it must evaluate the proposed `fsModule.rename` interposition, forwarding exactly once to real `fs.rename`, and its ability to capture the required R-OBJ/R-NAME/APP-OWNER evidence. No runtime or R1 execution is authorized by this static inventory.
