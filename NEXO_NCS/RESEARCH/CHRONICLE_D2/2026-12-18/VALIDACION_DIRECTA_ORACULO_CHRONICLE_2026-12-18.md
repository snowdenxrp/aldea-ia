# Validación directa del oráculo Chronicle — 2026-12-18

## Clasificación

**TEST EXECUTION PASS — ejecución directa del test aislado.**

Este resultado valida la ejecución del archivo de prueba exacto indicado abajo. No constituye CI exact-SHA, no equivale a `npm test`, no cierra P01-G, P07-C, Chronicle como gate global ni NCS M0.

## Anclas reportadas por Snow

- Repositorio: `snowdenxrp/aldea-ia`.
- Rama: `ncs-m0-p01g-regex-context-fix-candidate-2026-12-12`.
- HEAD remoto y checkout desechable: `53a145c8fac2771deb0358f71be83570c902940e` (coincidencia exacta reportada).
- Archivo: `tests/nexo/chronicle-store.test.mjs`.
- Blob objetivo: `cef642f262b4456f2a3c39626781ba359c611650` (coincidencia exacta reportada; blob recuperado de GitHub en la adjudicación).
- Entorno: clon desechable bajo `/tmp`; Node.js `v24.22.1`.
- No se instalaron dependencias ni se modificaron archivos.

## Ejecución

- Único comando ejecutado: `node tests/nexo/chronicle-store.test.mjs`.
- Número de ejecuciones: una.
- Duración aproximada: 3,1 segundos.
- Código de salida: `0`.
- Salida completa reportada:

```text
Nexo Chronicle store contract tests passed
```

## Límites y acciones expresamente no realizadas

No se ejecutó `npm test), D1, D2 ni ningún otro experimento o test. No hubo cambios de rama, commits, instalaciones, modificaciones de archivos, contacto con R1/Termux/dispositivo ni operaciones sobre stores reales. No se ejecutó CI.

La evidencia de ejecución procede del informe de Snow y queda atribuida a ese agente. La identidad del HEAD y del blob se reporta como verificada por Snow; la referencia del blob `cef642f262b4456f2a3c39626781ba359c611650` también fue recuperada desde GitHub en esta sesión. No se afirma que este registro sea una grabación independiente del proceso del sistema ni que otra persona haya reproducido la ejecución.

## Relación con la auditoría estática Qwen

Qwen emitió `SIN HALLAZGO` para el oráculo estático de las líneas 595–655 contra las cláusulas F.1–F.5 aportadas. Su revisión no ejecutó pruebas. P3 quedó condicionada a la lectura efectiva de `readDocument()`; R1–R8 y los puntos no verificables permanecen como límites de alcance de aquella auditoría. La ejecución exitosa del test no elimina automáticamente esos límites ni demuestra el mecanismo interno de lock.

## Adjudicación

- Test directo `tests/nexo/chronicle-store.test.mjs` en el SHA objetivo: **PASS reportado**, con código de salida 0.
- Test corregido: **EXECUTION VERIFIED para el SHA/blob y entorno indicados**.
- CI exact-SHA: **NOT RUN / NOT VERIFIED**.
- Suite `npm test`: **NOT RUN**.
- P01-G: **OPEN / CANDIDATE UNVERIFIED**.
- P07-C: **UNKNOWN / BLOCKING**.
- P05: **OPEN**.
- P09: **OPEN / UNKNOWN**.
- `authorization: NOT_EVALUATED`; protected effects STOP; UNKNOWN-STOP.
- **NCS M0: INCOMPLETE.**

## No repetición y reapertura

No repetir esta ejecución, D1 ni D2 mientras permanezcan iguales el blob del test y las condiciones relevantes. No duplicar la ejecución con otro agente. Reabrir solo ante un cambio verificable de blob/contrato/entorno, o una contradicción concreta ligada a SHA, comando y salida. La siguiente acción no es repetir el test: conservar esta evidencia y continuar únicamente con el siguiente gap M0 autorizado.

