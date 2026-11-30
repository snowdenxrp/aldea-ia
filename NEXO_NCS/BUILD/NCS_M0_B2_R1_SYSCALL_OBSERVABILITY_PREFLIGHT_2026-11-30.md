# B2/P07-C — R1 preflight de observabilidad de syscalls (2026-11-30)

**Estado:** PREPARADO; pendiente de captura del propietario.  
**Rama:** `ncs-m0-b2-chronicle-lock-release-race-2026-11-29`  
**Autorización:** `DECISIONS/NCS_M0_OWNER_AUTHORIZATION_R1_READ_ONLY_OBSERVABILITY_2026-11-30.md`, commit `8108e6cc0816409c26ff589e0aed676863df76fb`.

## Propósito acotado

Determinar, sin ejecutar Node/Nexo ni intervenir sobre objetos protegidos, qué herramientas de observación ya están presentes y qué restricciones de kernel/Android/Termux son visibles desde la sesión. Esta preflight no ejecuta tracing ni intenta adjuntarse a procesos.

## Captura solicitada — bloque 1/1

Ejecutar desde Termux, en cualquier directorio. El bloque consulta únicamente rutas, identidad, propiedades del sistema y metadatos de capacidades. No instala ni modifica nada.

```sh
echo "===== R1 SYSCALL OBSERVABILITY PREFLIGHT 1/1 ====="
echo "-- TIME / SESSION --"
date -Iseconds
printf 'PWD=%s\nHOME=%s\nPREFIX=%s\n' "$PWD" "$HOME" "$PREFIX"

echo "-- DEVICE / KERNEL --"
uname -a
getprop ro.build.version.release
getprop ro.build.version.sdk
getprop ro.build.type
getprop ro.debuggable
getprop ro.secure

echo "-- SESSION IDENTITY --"
id
if [ -r /proc/self/status ]; then
  grep -E '^(Name|Uid|Gid|Groups|CapInh|CapPrm|CapEff|CapBnd|NoNewPrivs|Seccomp|Seccomp_filters):' /proc/self/status
fi

echo "-- OBSERVATION TOOLS ALREADY ON PATH --"
for t in strace perf bpftrace simpleperf gdb ltrace; do
  p="$(command -v "$t" 2>/dev/null || true)"
  [ -n "$p" ] && printf '%s=%s\n' "$t" "$p" || printf '%s=NOT_FOUND\n' "$t"
done

echo "-- KERNEL POLICY READS --"
for f in /proc/sys/kernel/yama/ptrace_scope /proc/sys/kernel/perf_event_paranoid /sys/fs/selinux/enforce; do
  if [ -r "$f" ]; then
    printf '%s=' "$f"
    cat "$f"
  else
    printf '%s=UNAVAILABLE\n' "$f"
  fi
done

echo "-- SELINUX COMMAND --"
if command -v getenforce >/dev/null 2>&1; then getenforce; else echo "getenforce=NOT_FOUND"; fi

echo "===== END PREFLIGHT ====="
```

## Restricciones

- No ejecutar `strace`, `perf`, `bpftrace`, `simpleperf`, `gdb` ni `ltrace`; solo comprobar presencia en PATH.
- No adjuntar ni trazar procesos; no invocar Node/Nexo.
- No instalar paquetes, no usar root/su, no cambiar sysctls, SELinux, permisos ni configuración.
- No leer archivos de estado/credenciales del usuario ni contenido de stores.
- No se solicita un test de ptrace/perf ni una syscall destructiva.

## Interpretación prevista

La salida solo permite clasificar disponibilidad nominal de herramientas y restricciones visibles. La presencia de una herramienta no prueba que Android permita adjuntarla a un proceso Termux ni que observe la syscall interna efectiva de Node/libuv. La ausencia de un control en `/proc` tampoco prueba que no exista otra política del kernel/SELinux. No se hará claim R-OBJ/R-NAME hasta diseñar y autorizar una prueba segura del seam real.

## Resultado pendiente

El propietario debe pegar la salida completa. Después se decidirá si existe una ruta de observación no privilegiada y qué evidencia mínima falta. Si la única vía exige root, depuración privilegiada, instalación o intervención sobre el producto/objeto protegido, se detendrá y se conservará UNKNOWN/STOP.

**Gates sin cambio:** B2/P07-C UNKNOWN/BLOCKING; B3/P05 OPEN; P09 OPEN/UNKNOWN; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; NCS M0 INCOMPLETE.
