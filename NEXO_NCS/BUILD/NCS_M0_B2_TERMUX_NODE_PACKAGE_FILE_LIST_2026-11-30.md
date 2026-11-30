# NCS M0 — Termux Node.js package file-list observation

Date: 2026-11-30
Branch: ncs-m0-b2-chronicle-lock-release-race-2026-11-29
Scope: read-only dpkg package file-list query supplied by the owner.

## Owner-supplied command and output

Command:
```sh
dpkg-query -L nodejs | grep -E '(^|/)(node|libnode[^/]*)$|/rimraf\.js$' || true
```

Output:
```text
/data/data/com.termux/files/usr/bin/node
/data/data/com.termux/files/usr/include/node
/data/data/com.termux/files/usr/share/doc/node
```

Previously confirmed receipt:
```text
nodejs 26.4.0-1 aarch64
```
The package ownership query identified `nodejs` as owner of `/data/data/com.termux/files/usr/bin/node`.

## Interpretation

The filtered package file list reports the Node executable, development headers, and documentation paths. It did not report a path ending in `rimraf.js` or a standalone `libnode*` file matching the filter.

This is only a filtered-list observation. It does **not** establish that `rimraf.js` is absent from the device, nor does it establish how the Node build embeds or exposes internal JavaScript sources. No conclusion is drawn about the effective internal implementation.

## Evidentiary limits and safety

No Node process was executed. No package files were changed, installed, removed, downloaded, or hashed. No tracing, tests, CI, R1 experiment, or protected effect was performed.

The dpkg receipt and filtered file list establish package metadata and selected installed paths, not byte-for-byte correspondence with the package archive or the exact internal source compiled into the executable.

## Status impact

No gate changes. B2/P07-C remains UNKNOWN/BLOCKING; B3/P05 GAP/UNKNOWN/OPEN; P09 OPEN/NOT ENFORCED; O7 UNKNOWN/OPEN; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL; mechanism NONE; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; NCS M0 INCOMPLETE.

## Next bounded investigation

Use the exact Termux package archive metadata/build recipe for `nodejs 26.4.0-1 aarch64` to establish the package's installed file manifest and build inputs. Separately determine whether the Termux build embeds internal Node JavaScript sources into the executable. Do not infer absence of `rimraf.js` from this grep output. Any device-side inspection should remain read-only unless a separate, explicit change plan is approved.
