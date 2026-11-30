# R1 — Resultado del preflight de observabilidad de syscalls (2026-11-30)

## Alcance y procedencia

Resultado transcrito de la captura ejecutada por el propietario en Termux el 2026-11-30 a las 13:07:35 -06:00, conforme al preflight previamente autorizado y preservado. Inspección de solo lectura; no se ejecutaron Node/Nexo, trazadores, attach/ptrace, operaciones destructivas ni cambios de configuración.

## Hechos observados

- Sesión: `PWD=HOME=/data/data/com.termux/files/home`; `PREFIX=/data/data/com.termux/files/usr`.
- Kernel: Linux Android `6.6.118-android15-8-ge56cf6b09cca-ab15511674-4k`, aarch64; Android 16, API 36; build type `user`.
- Identidad: UID/GID `10378`, contexto `u:r:untrusted_app_27:s0:c122,c257,c512,c768`.
- `CapInh`, `CapPrm`, `CapEff`, `CapBnd`: todos cero.
- `Seccomp: 2`; `Seccomp_filters: 1`.
- No encontrados en PATH: `strace`, `perf`, `bpftrace`, `simpleperf`, `gdb`, `ltrace`.
- `/proc/sys/kernel/yama/ptrace_scope`: no disponible.
- `/proc/sys/kernel/perf_event_paranoid`: valor observado `-1`.
- `/sys/fs/selinux/enforce`: no disponible; `getenforce` no encontrado.
- `ro.debuggable` y `ro.secure` devolvieron cadena vacía en esta captura; no inferir valores efectivos a partir de ello.

## Interpretación acotada

La sesión está en el sandbox de una aplicación Android no privilegiada, sin capacidades Linux concedidas y con seccomp en modo filtro. Ninguna herramienta de tracing examinada está actualmente disponible en PATH. Esto **no acredita una vía operativa para observar las syscalls efectivas de Node/libuv**, ni para verificar R-OBJ/R-NAME en el instante de las operaciones destructivas.

El valor `perf_event_paranoid=-1` no prueba que perf sea utilizable desde esta app/sandbox. La ausencia/no disponibilidad de las rutas consultadas tampoco permite concluir que toda forma de ptrace/tracing sea imposible. No se probó ptrace, perf, SELinux enforcement ni attach a procesos; no se hicieron intentos de elevar privilegios.

## Dictamen R1

**OBSERVABILIDAD DE SYSCALLS REALES: NO DEMOSTRADA / UNKNOWN.** El preflight solo caracteriza herramientas nominales y restricciones visibles. No constituye evidencia experimental de interceptación/observación de syscalls ni de continuidad de identidad R-OBJ/R-NAME.

No se justifica instalar herramientas, cambiar políticas, usar root ni realizar tracing privilegiado bajo esta autorización. Cualquier paso que requiera instalación, modificación de configuración, privilegios, attach/tracing o intervención sobre stores/objetos protegidos requiere autorización específica y revisión de alcance.

## Gates

Sin promoción: B2/P07-C **UNKNOWN/BLOCKING**; B3/P05 **OPEN**; P09 **OPEN/UNKNOWN**; O7 **UNKNOWN/OPEN**; O8 **UNKNOWN**; O9 **PARTIAL**; E2/E3 **PARTIAL**; `authorization: NOT_EVALUATED`; commissioning/protected effects **STOP**; NCS M0 **INCOMPLETE**.

No se declara PASS, CI-VERIFIED ni cierre M0.
