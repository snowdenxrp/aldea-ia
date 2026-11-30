# NCS M0 — dpkg -V nodejs verification (2026-11-30)

## Owner-provided command and raw result

Command executed in Termux:

```sh
dpkg -V nodejs
```

Output: no output (empty; shell prompt returned).

## Interpretation

The local dpkg verification command reported no detected discrepancies for package files covered by the local dpkg verification metadata. This is consistent with the previously recorded local package receipt:

- executable owner: `nodejs`
- package version/revision: `26.4.0-1`
- architecture: `aarch64`
- executable path: `/data/data/com.termux/files/usr/bin/node`

This is a local consistency check only. It does **not** establish repository provenance/authenticity of the installed package, prove byte-for-byte identity with a specific official .deb archive, or prove the exact embedded `internal/fs/rimraf.js` source in the installed executable. The result is not evidence of R-OBJ/R-NAME or destructive-operation observability.

## Scope and safety

The command was read-only. No Node process was executed; no package was downloaded, installed, upgraded, or modified; no hashes, tracing, filesystem experiment, tests, or CI were run. No protected effect or commissioning occurred.

## Gate disposition

No gate changes. B2/P07-C remain UNKNOWN/BLOCKING; B3/P05 GAP/UNKNOWN/OPEN; P09 OPEN/NOT ENFORCED; O7 UNKNOWN/OPEN; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL; mechanism NONE; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; NCS M0 INCOMPLETE.

## Next bounded step

If exact artifact identity is still necessary, first define a separate, reversible plan to obtain and compare the exact Termux `nodejs 26.4.0-1 aarch64` package payload against the installed executable. Do not infer authenticity from this dpkg verification result and do not execute Node or alter packages as part of this checkpoint.
