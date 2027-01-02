# M0 — objeto de fuentes append declarado y control funcional ordinario

Fecha local: 2027-01-01. Base: `24a77e0f30c74bfa8a1606fb2659cb12cae35ad3`.
Rama aislada: `ncs-m0-external-review-continuity-2026-12-30`.

## Continuidad y no duplicación

Se cotejó HEAD y las misiones pertinentes; no se encontró un artefacto integral de despliegue ya declarado. Se verificó el ZIP de Dot M0-V0-COMPOSITION-DECLARATION-01 (16,277 bytes, SHA-256 `15e3459db72e987b39149ce01e4d1c7e386a2e19cb5ffd676e19af947675b73f`, manifiesto 5/5), y sus 19 fuentes F01–F19 en la base exacta, con bytes, SHA-256 y Git blob coincidentes. Sus 20 campos (4 documentados para contexto, 16 UNKNOWN) se preservan; el suplemento no sustituye los UNKNOWN del despliegue. No se repitieron las campañas previas ni los 240 recibos de V1.

## Objeto acotado

Se extrajeron 41 archivos originales del árbol final del laboratorio de concurrencia (archivo NEXO_M0_D14_OWNER_CONCURRENCIA_20270101.zip; SHA-256 `a325170567ee027108ed4e7ba0627251f3f0f7d5b902a3fe215d3743f4e61d26`). Se creó un objeto de fuentes sin vinculación de ejecución, no un producto ni un despliegue seleccionado.

- M0-APPEND-LAB-REFERENCE-01.sources.zip: 92,931 bytes.
- SHA-256: `bfcdb61b0af1bcc373456eb1fdaad5c28abac9f89b3ce8f8f35158566ea88534`.
- Manifiesto interior: `93d86f4c1a0f03313b0a419a8f164b2827974781e28b2fd039009d042b20e3f6`.
- 40/40 módulos JS parseados y enlazados estáticamente, resolución estática sin errores; 31 módulos locales y nueve módulos nativos en la unión API/CLI directa/lanzador padre de append. Node v24.24.0 Linux x64, mecanismo VM experimental; sin extrapolación a Android.
- Nueve configuraciones históricas vinculadas; 40/41 archivos iguales por configuración, una configuración temporal distinta y un instrumento adicional. 31 recibos históricos y una terminación sin recibo; no se transfieren garantías.

## Nuevo control funcional acotado

Tres invocaciones ordinarias y separadas sobre copias desechables con datos ficticios. Misma entrada lógica y seed, fuentes idénticas salvo dos archivos exclusivamente de configuración temporal. API, CLI directa y CLI padre observaron exit 0, completed, misma proyección de hechos C13, revisiones finales C=5 y J=1, una misión y una entrada por invocación, autorización NOT_EVALUATED. Se aplicaron nueve comprobaciones de control por caso (27/27). Las tres proyecciones coinciden. Se preservaron las salidas, comandos, configuración, entorno, estados inicial/final y códigos de salida.
 
El resultado sólo acredita el control normal de append en estas identidades y entorno. No acredita fallos de limpieza, concurrencia integrada, recuperación, presupuesto agregado, autoridad, cobertura P09, ni equivalencia con el despliegue completo. No se evaluaron otros scripts ni funciones de consulta, resolución dinámica exhaustiva, Android 17 o telemetría O0. Los casos pendientes no se consideran regresiones demostradas. Ninguna ejecución de producto real, Codex, D16 ni efecto protegido.

## Custodia

Paquete `NEXO_M0_V0_OBJETO_EXPERIMENTAL_C13_20270101.zip`, 161,059 bytes.
SHA-256 `58721bb93468bad3143a07a37b769f9cde13dfdb97502f68469c086df62e4204`.
Manifiesto SHA-256 `ad6bdbfa046046b72991305c8b8513d138642e773b73b23f89c102f8b14911f7`.
Library: `libfile_c2b553ed95a081918dbe3c0388abea21`, backing file `file_000000009610922fb9d40256cd6e38d3`, versión 0. Relectura idéntica y manifiesto 92/92; objeto interior 41/41, referencias 19/19, nueve grupos históricos y tres controles verificados sin repetir ejecución.

La próxima obligación es acreditar un artefacto y despliegue integral auténticos, o ampliar explícitamente el objeto acotado con procedencia verificable; sólo validar deltas pendientes una vez establecida la identidad. Conservar P05 y R3/O0 como frentes independientes. No modificar producto, gates, contratos, decisiones ni STATUS.

**M0 INCOMPLETE · V0 deployment UNKNOWN / NO FREEZE · V1 PARTIAL · Authorization NOT_EVALUATED · D16 NOT-RUN · Protected effects STOP.**
