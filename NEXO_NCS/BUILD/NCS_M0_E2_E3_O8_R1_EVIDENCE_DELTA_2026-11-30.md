# NCS M0 — E2/E3/O8 R1 evidence delta (2026-11-30)

Date: 2026-11-30  
Branch: `ncs-m0-b2-chronicle-lock-release-race-2026-11-29`  
Base HEAD before this documentation unit: `015e06b058b4a5fdcc24ffb14bb716cb147d7c1f`  
Type: reconciliation of already captured R1 evidence against current acceptance gaps. No new device capture and no runtime execution.

## 1. Purpose and non-repetition boundary

Reconcile the latest owner-provided Termux evidence from 2026-11-27 and the 2026-11-30 syscall-observability preflight with the existing E2/E3/O8 blockers. Do not repeat the historical caller census, launcher source inventory, generic process search, previous environment capture, or syscall preflight.

## 2. Evidence reused

### 2.1 R1 environment/launcher preflight — 2026-11-27

Source: `PROOF/NCS_M0_R1_TERMUX_ENVIRONMENT_LAUNCHER_PREFLIGHT_2026-11-27.md`, blob `d75a049c647ae3e72ec5b5ad42d85997126613dd`.

Observed in the owner's Termux shell:
- POCO X7 Pro / Android; repository checkout at `~/aldea-ia`, branch `main`, local HEAD `1834182a2eaf4b1bfe59f9802ce3e49fc89b2ca7`.
- `NEXO_STATE_PATH=UNSET` and `NEXO_LUMINA_MEMORY_PATH=UNSET` at the capture time.
- Package script `assistants` resolves to `node scripts/assistants.mjs`.

Limit: `npm run assistants` was not executed. The capture is not invocation-bound and does not establish the child process's effective environment, launcher universe, RAW-1 exclusion, or runtime use.

### 2.2 Syscall observability preflight — 2026-11-30 13:07:35 -06:00

Source: `BUILD/NCS_M0_B2_R1_SYSCALL_OBSERVABILITY_PREFLIGHT_RESULT_2026-11-30.md`, blob `1270b78bedbfd49fd5902a75fe229d211ce3208a`.

Observed:
- Android 16/API 36, kernel `6.6.118-android15-8-ge56cf6b09cca-ab15511674-4k`, Termux app UID 10378, SELinux context `u:r:untrusted_app_27:s0:c122,c257,c512,c768`.
- Linux capability sets all zero; seccomp mode 2 with one filter.
- `strace`, `perf`, `bpftrace`, `simpleperf`, `gdb`, `ltrace` not found in PATH.
- `perf_event_paranoid=-1` observed, but not proof that perf is usable in this sandbox.
- ptrace_scope and SELinux enforcement interfaces were unavailable in this capture.

Limit: this does not prove syscall observability, R-OBJ/R-NAME continuity, or absolute impossibility of all tracing. No ptrace/attach, tracing, Node/Nexo, or protected-store operation was attempted.

### 2.3 Existing O7 perimeter and RAW-1 classification

The owner-ratified perimeter includes primary Continuity, its locks/coordination objects, temporaries/publication files, and relevant root namespace. Nexo/Lúmina remain separate, but any Lúmina capability to affect the protected Continuity namespace remains within O7 analysis.

The current preserved O7 evaluation establishes RAW-1 as a static conditional writer through `NEXO_LUMINA_MEMORY_PATH`; the 2026-11-27 shell capture only establishes that the variable was unset in that shell at that instant. It does not prove all launchers sanitize the environment or that a future invocation cannot inherit/receive an override.

## 3. Gate-by-gate disposition

| Criterion | Latest supported evidence | Remaining gap | Status |
|---|---|---|---|
| E1 — target environment identified | POCO X7 Pro / Android 16 / Termux owner-provided captures | None for identification only; this does not imply readiness | IDENTIFIED |
| E2 — writer exclusion / non-resumption | R1 sandbox and point-in-time environment captures; static writer capabilities classified | No sustained exclusion proof across all relevant writers, same-UID actors, alternate launchers, or relaunch paths | UNKNOWN / NOT CLOSED |
| E3 — actual launcher and writer inventory | Package entrypoint declaration; manual Termux session observed; shell variables unset at one instant | No selected and verified invocation mechanism, invocation-bound child environment, or exhaustive observable launcher/writer coverage | UNKNOWN / NOT CLOSED |
| E4 — storage readiness | No invocation-bound effective Continuity path or target filesystem/mount fingerprint in these captures | Cannot evaluate target storage, namespace, object identity, or filesystem properties before E2/E3 and actual path are established | NOT READY |
| O8 — target fingerprint/permissions | Basic Android/Termux process identity and sandbox facts | No target object + mount/filesystem + ownership/mode + namespace fingerprint bound to an exact product execution SHA | UNKNOWN |

The syscall preflight is a capability/observability limit record, not evidence that O7 actors are absent. The environment preflight is a point-in-time shell observation, not proof of E2 or E3.

## 4. What must not be inferred

- Do not infer that `UNSET` in the interactive shell means `UNSET` in every child process, wrapper, scheduler, service, or alternate launcher.
- Do not infer no writer/relauncher from a filtered process listing or a single capture window.
- Do not infer that seccomp/no capabilities means every form of observation is impossible.
- Do not infer filesystem identity or readiness from the Android build, package identity, or `perf_event_paranoid`.
- Do not treat static CI/import-graph results as evidence of target-device E2/E3/O8.
- Do not repeat the 2026-11-27 environment capture or the 2026-11-30 syscall preflight unchanged.

## 5. Authorization and safe boundary

The current R1 authorization is read-only observability, with explicit prohibitions on executing Node/Nexo, installing tools, changing configuration/permissions, privilege escalation, tracing/attaching processes, touching protected stores, cleanup, bootstrap, readmission, commissioning, and protected effects.

Consequently, this evidence delta does not authorize `npm run assistants`, any Nexo entrypoint, or an operation that may open/read/write the protected store. It also does not authorize installing tracing tools or changing Android/Termux policy. A future invocation-bound proof would require a separately scoped and explicit authorization for the exact observation; no such execution is performed or presumed here.

## 6. Result and next useful unit

E1 remains IDENTIFIED. E2/E3 remain UNKNOWN/NOT CLOSED. E4 remains NOT READY. O8 remains UNKNOWN. No criterion is promoted by this reconciliation.

The next useful unit is not another shell-variable or syscall preflight. It is an authorization-bound, invocation-specific observation design that first proves it can remain outside protected-store access and does not execute Nexo/Lúmina writers. If no such non-mutating observation can establish the required launcher/environment facts under the current sandbox, preserve the limitation as UNKNOWN/STOP rather than weakening the acceptance criteria.

No code, tests, workflows, CI, package, configuration, permissions, Termux state, device state, stores, bootstrap, cleanup, readmission, commissioning, or protected effects were changed or executed.
