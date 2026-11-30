# NCS M0 — R1 environment capture authorization checkpoint

**Date:** 2026-11-29  
**Branch:** `ncs-m0-raw1-r1-environment-capture-2026-11-29`  
**Base:** `89a44cb4957f9c734d7d04ed0de6a08b91deb827`  
**Scope:** owner-authorized, strictly read-only R1 environment fingerprint capture.

## 1. Owner authorization

In this conversation on 2026-11-29, the owner explicitly authorized opening a limited R1 window to collect an environment fingerprint. The owner subsequently reiterated: continue toward M0 and preserve work in Git.

This authorization is limited to environmental metadata capture. It is not authorization to execute RAW-1, `npm run assistants`, `node scripts/assistants.mjs`, any writer/launcher, tests, bootstrap, cleanup, readmission, commissioning, or protected effects.

## 2. Hard boundaries

- Read-only environmental queries only.
- Do not read, open, hash, stat, modify, rename, move, create, or delete the protected Continuity/Chronicle objects, locks, temporaries, publication files, or protected namespace.
- Do not dump the complete process environment; inspect only the explicitly relevant variable if later separately authorized.
- Do not execute the RAW-1 entrypoint or any path that can reach its write operation.
- No code, tests, workflows, product runtime, or device configuration changes.
- Stop if a command would cross these boundaries or if the observed environment is ambiguous.

## 3. Evidence provenance and distinction

The existing specification `NCS_M0_RAW1_R1_EFFECTIVE_PATH_EVIDENCE_CRITERIA_2026-11-26.md` (blob `39e72919864f273f9ba60fd2e088ea4588675a2f`) defines a separate invocation-bounded RAW-1 effective-path question. This environment fingerprint does **not** satisfy that question because it does not launch the entrypoint or inspect the protected target.

Previously documented R1 context: Android 16/API 36, POCO X7 Pro, Termux F-Droid 0.119.0-beta.3, Node 26.4, Git 2.55. These are historical reported values and must be re-observed before being treated as current.

## 4. Capture status

- Owner authorization: **GRANTED IN CONVERSATION** (2026-11-29).
- Device capture: **NOT YET PERFORMED**.
- Evidence artifact/hash: **NOT YET AVAILABLE**.
- RAW-1 effective path for a concrete invocation: **UNKNOWN / NOT ESTABLISHED**.
- RAW-1 runtime write to protected Continuity: **NOT OBSERVED**.
- O7: **UNKNOWN / OPEN**.
- P07-C: **UNKNOWN / BLOCKING**.
- P05: **OPEN**.
- E2/E3: **PARTIAL / NOT CLOSED**.
- `authorization: NOT_EVALUATED`; commissioning/protected effects remain **STOP**.
- NCS M0 remains **INCOMPLETE**.

## 5. Next permitted action

Provide the owner with a short, split Termux command block that gathers only non-sensitive environment metadata (Android release/API, kernel, Termux package version, UID, HOME path string, current directory, Node/Git versions, and whether `NEXO_LUMINA_MEMORY_PATH` is set without printing unrelated environment variables). Do not inspect protected target metadata or execute the RAW-1 launcher under this authorization.

After the owner returns the raw output, review it for secrets, classify the capture as environment-only, compute an evidence hash from the sanitized artifact, and append the result to this checkpoint in a subsequent commit. No PASS or gate closure may be inferred.


## 6. Completed environment fingerprint — 2026-11-29

The owner returned both read-only Termux capture blocks. The initial paste interleaved some labels, but all requested values were separately returned and legible.

### Sanitized evidence artifact

```text
NCS M0 — R1 environment fingerprint capture
Capture window: 2026-11-29 19:56:36 -06:00 (Android local time)
Source: owner-provided raw Termux output; two blocks in the same capture session.
Scope: read-only environment metadata only. No RAW-1 launcher, Nexo runtime, tests, or protected-target access.

Android release/API: 16 / 36
Build fingerprint: POCO/rodin_global/rodin:16/BP2A.250605.031.A3/OS3.0.304.0.WOJMIXM:user/release-keys
Kernel: Linux localhost 6.6.118-android15-8-ge56cf6b09cca-ab15511674-4k #1 SMP PREEMPT Thu May 28 07:48:46 UTC 2026 aarch64 Android
Identity: uid=10378(u0_a378) gid=10378(u0_a378); SELinux=u:r:untrusted_app_27:s0:c122,c257,c512,c768
HOME: /data/data/com.termux/files/home
PWD: /data/data/com.termux/files/home
termux-tools: 1.46.0+really1.45.0-1
Node.js: v26.4.0
Git: 2.55.0
NEXO_LUMINA_MEMORY_PATH: UNSET

Classification:
ENVIRONMENT FINGERPRINT CAPTURED.
This does not establish the effective variable in a concrete RAW-1 process, resolve a filesystem target, or establish alias/non-alias to Continuity or another protected object.
RAW-1 effective path: UNKNOWN / NOT ESTABLISHED.
RAW-1 runtime write: NOT OBSERVED.
O7: UNKNOWN / OPEN. No PASS or gate closure is inferred.
```

**SHA-256 (sanitized artifact):** `e4c4923a82c6f9dcb2b6b605cc653311eb01a59fdfa15f16fb626ea91d611431`

### Updated evidence classification

- Environment fingerprint: **CAPTURED**.
- `NEXO_LUMINA_MEMORY_PATH` in the captured interactive shell: **UNSET**.
- Effective value in a concrete RAW-1 invocation: **UNKNOWN / NOT OBSERVED**.
- Effective filesystem target and protected-object comparison: **NOT PERFORMED**.
- RAW-1 effective path: **UNKNOWN / NOT ESTABLISHED**; runtime write: **NOT OBSERVED**.
- O7: **UNKNOWN / OPEN**; P07-C: **UNKNOWN / BLOCKING**; P05: **OPEN**; E2/E3: **PARTIAL**.
- `authorization: NOT_EVALUATED`; commissioning/protected effects remain **STOP**; NCS M0 remains **INCOMPLETE**.

The criteria document is an evidence specification, not an execution authorization. Its §7 requires specific authorization for later device observation beyond this environment fingerprint. This checkpoint's §2 prohibits reading, opening, hashing, statting, or otherwise inspecting protected Continuity/Chronicle objects. No launcher execution, protected-target resolution, tests, or protected effects are authorized or performed by this record.


## 7. Read-only RAW-1 source-path trace — product snapshot

**Reviewed snapshot:** `d8b5ca8720908d926acc18130614cce132a43b5d`  
**Method:** read-only Git object inspection. No device access, process execution, tests, launcher, or filesystem target access.

### Exact source blobs

| Source | Blob SHA |
|---|---|
| `scripts/assistants.mjs` | `5d773332acf1f762ea9e2eb48dfcf5a5267470d6` |
| `package.json` | `a42af401a51fde4d38488d136420506b3ed80b38` |
| `src/nexo/core/continuity-service.mjs` | `53fd7043266635b30a1e01b69bb00d28feda300c` |
| `src/nexo/core/continuity-store.mjs` | `c1eb81bf74d2df576079b3269ac4db22d87fe7b6` |

### Static findings

1. `package.json` defines `assistants` as `node scripts/assistants.mjs`.
2. `scripts/assistants.mjs` sets `MEMORY_PATH` to `pathToFileURL(resolve(process.env.NEXO_LUMINA_MEMORY_PATH))` when that process variable is truthy; otherwise it defaults to `new URL("../.lumina-assistant-memory.json", import.meta.url)`.
3. The entrypoint reads `MEMORY_PATH` and later calls `fs.writeFile(MEMORY_PATH, ...)`. The static conditional-writer finding remains **CONFIRMED**.
4. `resolve()` produces an absolute lexical path; relative configured values are resolved against the process working directory. This code does not call `realpath`/`lstat` on `MEMORY_PATH` and does not establish the final filesystem object through symlinks or mounts.
5. `continuity-service.mjs` constructs the Nexo Continuity store from an explicit caller-supplied `filePath`; `continuity-store.mjs` accepts that path as trusted configuration. The reviewed source does not establish the concrete Continuity path configured for the R1 device/session.
6. The shell capture's `NEXO_LUMINA_MEMORY_PATH=UNSET` describes only the captured interactive shell. It is not process-bound evidence for a specific RAW-1 invocation.

### Permitted conclusion

RAW-1 static conditional writer: **CONFIRMED**. The path-selection algorithm is identified for this product snapshot. The effective path and filesystem object for a concrete R1 invocation remain **UNKNOWN / NOT ESTABLISHED**. No alias/non-alias to protected Continuity is established. Runtime write: **NOT OBSERVED**. O7 remains **UNKNOWN / OPEN**.

**SHA-256 (static review artifact):** `9883d4f61597618e23f1f96bb9b40f7b961eca3c90529340bcf5bb0de82dafe2`

### Safety boundary and next authorization

No invocation was made. No protected Continuity/Chronicle object, lock, temporary, publication file, or protected namespace was read, opened, hashed, statted, or changed. The criteria document is not itself execution or device-observation authorization. A further invocation-bound device capture requires specific authorization; if its target resolves into the protected perimeter, stop before invoking the writer. No launcher execution, tests, protected effects, PASS, or gate closure is authorized or inferred by this static review.


## 8. Static-trace precision correction — separate STATE_PATH writer

A line-by-line reread of the exact `scripts/assistants.mjs` blob (`5d773332acf1f762ea9e2eb48dfcf5a5267470d6`) shows that the same entrypoint also defines a separate `STATE_PATH` from `NEXO_STATE_PATH` (or defaults to `../world-state.json`), reads that state, and calls `persistState(STATE_PATH, ...)` at line 108.

This is a distinct state-persistence path from RAW-1's `MEMORY_PATH` / `NEXO_LUMINA_MEMORY_PATH` writer at line 106. It must not be conflated with the RAW-1 question. It is also not evidence that `NEXO_STATE_PATH` aliases Continuity: the M0 RAW-1 criteria explicitly preserve RAW-2's separate precondition and prohibit asserting an overwrite of existing Continuity without a counterexample.

The current R1 shell capture did **not** record `NEXO_STATE_PATH`; no value is inferred. Neither path has been executed in this work.

### Evidence-integrity note

The prior static review hash string `9883d4f61597618e23f1f96bb9b40f7b961eca3c90529340bcf5bb0de82dafe2` was recorded in the preceding checkpoint, but the complete canonical static-review artifact bytes were not independently reproduced and hashed during this review. Treat that hash as **UNVERIFIED**, not as a verified integrity assertion. The source blob SHAs and commit snapshot remain the reproducible source anchors.

No runtime, device, or protected-object conclusion changes as a result of this correction. RAW-1 effective path remains UNKNOWN / NOT ESTABLISHED; O7 remains UNKNOWN / OPEN.


## 9. Owner-authorized RAW-1 candidate and protected-object metadata comparison — 2026-11-29

### Specific authorization

After reviewing the scope and limits of the proposed operation, the owner explicitly authorized a strictly read-only observation to: (a) identify the effective environment value for the current manual foreground R1 context; (b) compute the RAW-1 candidate path without invoking the writer; (c) inspect only filesystem metadata needed to compare that candidate with the known protected Continuity path; and (d) stop before any writer execution if the candidate resolves to the protected object.

This specific authorization supersedes the earlier narrower prohibition in §2 only for the metadata comparison recorded in this section. It does not authorize reading file contents, executing the entrypoint, tests, changing files, or any protected effect.

### Preflight context returned by owner

- Repository: `/data/data/com.termux/files/home/aldea-ia`
- Branch: `main`
- HEAD: `1834182a2eaf4b1bfe59f9802ce3e49fc89b2ca7`
- Product snapshot previously reviewed: `d8b5ca8720908d926acc18130614cce132a43b5d`
- Worktree: **DIRTY**; multiple modified tracked files and untracked artifacts were reported. They were not modified, staged, committed, or cleaned by this investigation.
- Intended manual entrypoint displayed: `node scripts/assistants.mjs`; it was **NOT EXECUTED**.
- `NEXO_LUMINA_MEMORY_PATH`: **UNSET** in the separate Node preflight process.
- Entry point path computed: `/data/data/com.termux/files/home/aldea-ia/scripts/assistants.mjs`
- RAW-1 candidate path computed using the reviewed default rule: `/data/data/com.termux/files/home/aldea-ia/.lumina-assistant-memory.json`
- Probe PID/PPID: `569 / 24834` (preflight process only; not the RAW-1 process).

### Read-only filesystem metadata returned by owner

No file contents were read. No file was opened for content access, written, created, renamed, moved, or deleted.

| Attribute | RAW-1 candidate | Known Continuity path |
|---|---|---|
| Path | `/data/data/com.termux/files/home/aldea-ia/.lumina-assistant-memory.json` | `/data/data/com.termux/files/home/.nexo-continuity.json` |
| lstat type | regular file | regular file |
| `st_dev` | `65109` | `65109` |
| `st_ino` | `546133` | `626506` |
| `st_nlink` | `1` | `1` |
| UID/GID | `10378/10378` | `10378/10378` |
| Mode | `0600` | `0600` |
| Final path component symlink | no | no |
| realpath | same as candidate path | same as Continuity path |

All reported parent path components were directories; no symlink was reported in either inspected path chain. Both final objects resolved successfully with lstat, realpath, and stat.

### Bounded conclusion

- At the time of this metadata observation, the RAW-1 candidate and the known Continuity path were **different filesystem objects**: same device, different inode, and each reported `nlink=1`.
- No direct path alias, symlink alias, or hard-link identity between these two observed objects was found.
- The candidate is a regular file owned by the Termux UID with mode `0600`.
- This is a **candidate-path / metadata preflight result**, not proof from the actual RAW-1 process. The Node process that printed the environment and computed the path was a separate probe; `node scripts/assistants.mjs` was not launched. Therefore this evidence is **NOT INVOCATION-BOUND**.
- The comparison covers only the candidate and the known Continuity path. It does not prove absence of aliases to every other protected object, alternate runtime configuration, mount namespace, or other process context.
- No RAW-1 writer execution or runtime write was observed.

**Classification:** `PRE-FLIGHT: DISTINCT FROM THE KNOWN CONTINUITY OBJECT — INVOCATION-BOUNDED STATUS NOT ESTABLISHED`. Do **not** promote this to `NO ALIAS OBSERVED — INVOCATION-BOUNDED`. For the formal invocation-bounded RAW-1 criterion, retain **UNKNOWN / NOT ESTABLISHED** pending evidence that can be obtained without executing the writer or crossing the protected boundary.

### Gate and mission status

No status changes: O7 **UNKNOWN / OPEN**; P07-C **UNKNOWN / BLOCKING**; P05 **OPEN**; E2/E3 **PARTIAL**; `authorization: NOT_EVALUATED`; commissioning and protected effects **STOP**; NCS M0 **INCOMPLETE**. No PASS, CI-VERIFIED, or gate closure is inferred.
