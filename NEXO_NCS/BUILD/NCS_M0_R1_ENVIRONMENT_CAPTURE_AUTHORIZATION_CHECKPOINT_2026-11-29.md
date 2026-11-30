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
