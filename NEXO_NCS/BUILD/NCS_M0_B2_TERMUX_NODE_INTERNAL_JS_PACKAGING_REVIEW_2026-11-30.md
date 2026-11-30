# NCS M0 — Termux Node.js internal JavaScript packaging review

Date: 2026-11-30
Branch: ncs-m0-b2-chronicle-lock-release-race-2026-11-29
Scope: documentary source review only. No device-side execution or package mutation.

## Target package receipt (owner-supplied)

```text
nodejs 26.4.0-1 aarch64
nodejs: /data/data/com.termux/files/usr/bin/node
```

The owner's filtered `dpkg-query -L nodejs` output listed the executable, headers, and docs, but no matching standalone `rimraf.js` path. This is not evidence of absence from the device.

## Exact Termux package recipe inspected

Repository: `termux/termux-packages`
Recipe path: `packages/nodejs/build.sh`
Recipe commit: `200adbe31e986ec1fac2448512a07c308b42f0f3`

The exact recipe declares:
- `TERMUX_PKG_VERSION=26.4.0`
- upstream source URL `https://nodejs.org/dist/v26.4.0/node-v26.4.0.tar.xz`
- upstream source archive SHA-256 `9eceb3621024069d91035b5471d2ebe86aa04d22dbeba72a782eaf36ff9183ac`
- Android target via `--dest-os=android`
- `aarch64` mapped to `arm64`
- installation via Node's `python tools/install.py install` step.

This exact recipe is strongly consistent with the local dpkg receipt `nodejs 26.4.0-1 aarch64`, but the recipe alone does not prove the installed .deb was built from this exact commit or that the installed executable bytes match a particular build artifact.

## Internal JavaScript packaging

The official Node.js v26.4.0 Modules documentation states that Node.js has several modules compiled into the binary and that built-in modules are defined in Node source under `lib/`. Therefore, the absence of a standalone `lib/internal/fs/rimraf.js` from the filtered dpkg file listing is expected to be compatible with a normal Node build: internal JS may be compiled/embedded into the executable rather than installed as a separate runtime file.

This supports the explanation for the missing standalone path, but it is not direct inspection of the installed executable and does not by itself prove the exact `rimraf.js` bytes present in this Termux build.

## Conclusions

1. Local package identity is confirmed: `nodejs 26.4.0-1 aarch64`.
2. The exact Termux recipe for Node 26.4.0 is located and matches version/target architecture.
3. The filtered package file list not showing `rimraf.js` does not imply the internal module is absent; Node documents that built-ins are compiled into the binary.
4. Exact .deb archive identity, installed executable hash, build reproducibility, and effective embedded `rimraf.js` contents remain unverified.

## Safety / execution boundary

No Node process was executed. No .deb archive was downloaded. No package or device files were modified. No hashes were computed on the device. No tracing, tests, CI, R1 experiment, cleanup, readmission, or protected effects were performed.

## Status impact

No gate changes. B2/P07-C UNKNOWN/BLOCKING; B3/P05 GAP/UNKNOWN/OPEN; P09 OPEN/NOT ENFORCED; O7 UNKNOWN/OPEN; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL; mechanism NONE; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; NCS M0 INCOMPLETE.

## References

- Termux recipe at exact commit: https://github.com/termux/termux-packages/blob/200adbe31e986ec1fac2448512a07c308b42f0f3/packages/nodejs/build.sh
- Node.js v26.4.0 Modules documentation: https://nodejs.org/download/release/v26.4.0/docs/api/modules.html
- Node.js v26.4.0 release: https://nodejs.org/en/blog/release/v26.4.0
