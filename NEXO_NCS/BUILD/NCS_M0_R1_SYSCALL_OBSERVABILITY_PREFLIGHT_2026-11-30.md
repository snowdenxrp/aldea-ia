# NCS M0 — R1 syscall observability preflight (2026-11-30)

## Scope and provenance

Owner-authorized, read-only Termux/POCO environment preflight. No Node execution, package installation, file/product/store/configuration changes, process attachment, cleanup, bootstrap, readmission, commissioning, or protected effects.

Device/session capture supplied by the owner in ChatGPT:
- Local timestamp: 2026-11-30T13:07:35-06:00
- PWD/HOME: /data/data/com.termux/files/home
- PREFIX: /data/data/com.termux/files/usr

## Raw observations

- Kernel: Linux 6.6.118-android15-8-ge56cf6b09cca-ab15511674-4k, aarch64, Android.
- Android release/API: 16 / 36.
- Build type: user.
- getprop ro.debuggable and ro.secure returned empty output; this is recorded as empty, not interpreted as a boolean.
- id: uid=10378(u0_a378), gid=10378(u0_a378), groups=1077,3003,9997,20378,50378; SELinux context u:r:untrusted_app_27:s0:c122,c257,c512,c768.
- The /proc/self/status pipeline printed Name: grep; UID/GID 10378; zero CapInh/CapPrm/CapEff/CapBnd; NoNewPrivs=0; Seccomp=2; Seccomp_filters=1.
- Tools absent from PATH: strace, perf, bpftrace, simpleperf, gdb, ltrace.
- /proc/sys/kernel/yama/ptrace_scope: unavailable at queried path.
- /proc/sys/kernel/perf_event_paranoid: -1.
- /sys/fs/selinux/enforce: unavailable at queried path.
- getenforce: not found.

## Interpretation and limits

1. This capture establishes that the queried PATH contains none of the six observation tools. It does not establish that no alternative observation interface exists anywhere on the device.
2. The identity output establishes an ordinary app UID and an untrusted_app_27 SELinux context for the Termux shell session.
3. The /proc/self/status command used grep to read the file. Consequently, Name: grep identifies the process whose /proc/self/status was read; do not silently attribute those fields to the interactive shell. The grep process has the same reported UID/GID and is a child process, but shell-bound attribution has not been independently captured.
4. Seccomp=2 and one filter establish filtered seccomp mode for the process represented by that status read. They do not enumerate the filter rules or identify which syscalls are blocked.
5. Zero capability sets are observed for the process represented by that status read; no capability-based tracing authority is demonstrated.
6. perf_event_paranoid=-1 alone does not prove that perf tooling or perf_event_open is usable by this app. No perf invocation was attempted.
7. Missing Yama/SELinux interfaces and missing getenforce are unavailable observations, not proof that Yama or SELinux is disabled.
8. Empty ro.debuggable/ro.secure outputs are not normalized to true/false.
9. No ptrace, perf, eBPF, strace, or syscall-observation attempt was made. No process was attached and no target process was launched.

## Result

R1 syscall-observability preflight: **PARTIAL ENVIRONMENT EVIDENCE ONLY**.

No syscall observation mechanism is demonstrated as available or usable. This is not proof that observation is impossible. No PASS is assigned. B2/P07-C remains UNKNOWN/BLOCKING; no M0 gate is closed by this capture.

## Next bounded evidence step

Before any tool installation or syscall-observation attempt, perform a second read-only capture using shell built-ins to read the shell's own /proc/self/status, and inspect only already-exposed procfs interfaces relevant to tracing (for example /proc/self/status and /proc/self/attr/current, plus visibility/readability of /proc/sys/kernel/yama and perf_event interfaces). Do not probe by attaching to another process, invoking Node, changing sysctls, or installing tools. Any unavailable interface remains UNKNOWN rather than inferred disabled.

## Evidence provenance

The raw terminal output was pasted by the owner into the conversation; this document is a transcription and bounded interpretation, not a device-signed artifact and not a cryptographic attestation of the terminal session. The Git commit records this report, not the truth of the underlying device output.
