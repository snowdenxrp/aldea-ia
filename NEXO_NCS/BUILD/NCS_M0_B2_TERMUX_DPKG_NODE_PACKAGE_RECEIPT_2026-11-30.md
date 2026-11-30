# NCS M0 — Termux Node.js dpkg package receipt

Date: 2026-11-30
Branch: ncs-m0-b2-chronicle-lock-release-race-2026-11-29
Scope: read-only package metadata query; no runtime execution, package mutation, tracing, tests, or CI.

## Device observations supplied by the owner

Command 1:
```sh
dpkg-query -S "$(command -v node)"
```
Output:
```text
nodejs: /data/data/com.termux/files/usr/bin/node
```

Command 2:
```sh
dpkg-query -W -f='${Package} ${Version} ${Architecture}\n' nodejs
```
Output:
```text
nodejs 26.4.0-1 aarch64
```

## Findings

- The executable selected by `command -v node` is owned by the locally registered dpkg package `nodejs`.
- The installed package receipt reports version/revision `26.4.0-1` and architecture `aarch64`.
- This matches the previously located Termux Node.js 26.4.0 package recipe and the R1 environment's Node v26.4.0 / Android arm64 observation.
- This closes the prior gap about the local dpkg package name, package version/revision, and architecture.

## Evidentiary limits

- dpkg ownership and package metadata do not independently prove that the installed executable bytes are identical to the package archive or build output.
- They do not prove the exact effective contents of the installed Node internal source (including `internal/fs/rimraf.js`), nor that upstream Node v26.4.0 source behavior maps byte-for-byte to the Termux binary.
- No package archive was downloaded; no checksums, package file hashes, build manifest, or installed source files were inspected.
- No Node.js process was executed for this capture.
- No package install/update/removal, filesystem tracing, tests, CI, R1 experiment, or protected effect was performed.

## Status impact

This is provenance metadata corroboration only. It does not resolve B2/P07-C or establish R-OBJ/R-NAME, syscall observability, actor classification, or target runtime behavior. Gates remain unchanged: B2/P07-C UNKNOWN/BLOCKING; B3/P05 GAP/UNKNOWN/OPEN; P09 OPEN/NOT ENFORCED; O7 UNKNOWN/OPEN; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL; mechanism NONE; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; NCS M0 INCOMPLETE.

## Next bounded step

Compare the installed package receipt against the exact Termux package archive/build metadata and, if justified, verify the installed executable/source artifacts without executing Node or modifying the device. Any additional device inspection must remain read-only unless a separate, explicit change plan is approved.
