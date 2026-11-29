# NCS M0 — Consolidación de inspección P01-G

Fecha de registro: 2026-11-29  
Rama de trabajo: `ncs-m0-p01g-no-bypass-implementation-2026-11-28`  
Baseline de inspección declarado: `2d92afa00ba552e8603d041da87171d89956b5a1`

## 1. Propósito y límites

Consolidar la evidencia reunida durante la inspección de P01-G para orientar la implementación mínima de enforcement contra bypass de la admisión de continuidad.

El alcance es exclusivamente P01-G dentro del cierre de NCS M0. No se abre M1, STEP 7, Lúmina, P07-C, P05 ni un rediseño general.

Este documento registra hallazgos y trabajo pendiente. No acredita correcciones, pruebas aprobadas, CI ni cierre de P01-G/M0.

## 2. Hallazgos consolidados

La inspección identificó las siguientes superficies que requieren enforcement y pruebas explícitas:

1. **Apertura del owner y opciones legacy.**  
   `openNexoContinuityOwner()` acepta opciones relacionadas con `legacyMemory` y `allowEmptyInitialization`. Debe demostrarse que ninguna combinación permite crear, inicializar o abrir estado fuera de la frontera de admisión autorizada.

2. **Bootstrap exportado como API directa.**  
   `bootstrapNexoContinuityStore()` está exportado y puede invocarse sin pasar por el launcher. Un launcher protegido no constituye enforcement si la función subyacente permanece invocable directamente.

3. **Inicialización pública del store.**  
   `createNexoContinuityStore()` expone `initialize()` y `initializeExclusive()`. Debe determinarse y hacer cumplir si esas operaciones pueden ejecutarse antes de la admisión. Las pruebas deben cubrir llamadas directas, no solo el camino nominal.

4. **Wrapper/reexport.**  
   El wrapper `nexo-continuity.mjs` reexporta la API de bootstrap. Un reexport no crea una frontera de seguridad y debe quedar cubierto por el mismo contrato de admisión.

5. **Guard existente insuficiente como prueba única.**  
   El guard P09 identificado no demuestra por sí solo que todas las superficies anteriores estén cerradas. No se debe usar su existencia como evidencia de ausencia de bypass.

6. **Compatibilidad legacy y semántica de inicialización.**  
   La ruta `legacyMemory` puede tener efectos de inicialización incluso cuando `allowEmptyInitialization: false`. Debe bloquearse la inicialización legacy implícita fuera de una migración explícita y autorizada, preservando la semántica de datos ya definida.

7. **Locks y lectura.**  
   Se deben preservar los locks por-store existentes. La presencia de locks locales no demuestra admisión global: las lecturas/snapshots y la inicialización deben quedar detrás de la frontera correspondiente antes del primer acceso con efectos relevantes.

## 3. Calidad y límites de la evidencia

Parte de los documentos consultados describe snapshots históricos distintos:

- En un snapshot anterior, `assistants.mjs` aparecía como caller del owner.
- En otro snapshot, `assistants.mjs` ya no importaba directamente `openNexoContinuityOwner()`.
- `simulate.mjs` y otras rutas legacy aparecen en inventarios históricos, pero no deben considerarse callers actuales sin contrastarlos con el HEAD objetivo.
- `chronicle-append` aparece como ruta que usa el owner y puede permitir inicialización vacía mediante opciones/CLI.

Por tanto, los documentos históricos sirven para formular hipótesis y casos de prueba; no prueban el call graph actual ni la exhaustividad de los entrypoints en el HEAD de implementación.

No se debe repetir una búsqueda general de callers. La siguiente verificación debe ser dirigida a las superficies enumeradas y al inventario de entrypoints ya disponible, contrastando únicamente los archivos relevantes del HEAD de la rama.

## 4. Contrato mínimo que debe demostrar el enforcement

La implementación y sus pruebas deben demostrar, como mínimo:

- Ninguna API pública de owner, store, bootstrap o wrapper puede inicializar, migrar, crear o mutar continuidad sin admisión válida.
- Los caminos legacy no pueden activar inicialización implícita ni eludir el contrato mediante opciones equivalentes.
- Los launchers y entrypoints productivos pasan por la misma frontera antes del primer snapshot/lectura/efecto que requiera autorización.
- Las APIs internas necesarias para la composición autorizada no quedan accesibles como bypass desde entrypoints no admitidos.
- Se preservan los locks por-store y las garantías de exclusión existentes.
- Se preservan las reglas de migración explícita: fuente/destino identificados, precedencia definida y sin merge ni dual-write implícitos.
- Los rechazos son fail-closed y mantienen los códigos/errores observables que el contrato exige.

## 5. Secuencia de trabajo, sin repetir auditorías

1. Fijar el HEAD exacto de la rama aislada y comprobar que el árbol de trabajo no contiene cambios ajenos que deban preservarse.
2. Inspeccionar solo las implementaciones actuales de:
   - `openNexoContinuityOwner()`;
   - `bootstrapNexoContinuityStore()`;
   - `createNexoContinuityStore()`, `initialize()` e `initializeExclusive()`;
   - wrapper/reexports de continuidad;
   - entrypoints productivos que alcanzan esas superficies.
3. Definir una única frontera de admisión y aplicar el cambio mínimo autorizado para impedir invocaciones directas no admitidas.
4. Añadir pruebas adversariales específicas para cada superficie, incluyendo opciones legacy, llamadas directas y wrapper/reexport.
5. Ejecutar primero las pruebas específicas de enforcement y las pruebas de regresión directamente afectadas; después, ampliar según resultados.
6. Revisar diff, errores observables, locks, inicialización y semántica de migración.
7. Registrar cada resultado con SHA exacto. Solo declarar PASS con ejecución reproducible; solo declarar CI-VERIFIED con CI asociado al SHA exacto y verificable remotamente.

## 6. Estado al consolidar

| Área | Estado |
|---|---|
| Inspección de superficies de bypass | COMPLETADA como inventario de riesgos |
| Call graph actual exhaustivo | NO DEMOSTRADO |
| Enforcement de P01-G | PENDIENTE |
| Pruebas específicas de enforcement | PENDIENTES |
| Regresión y locks | PENDIENTES |
| CI del SHA exacto | PENDIENTE |
| PASS / cierre P01-G | NO DECLARADO |
| Cierre NCS M0 | NO DECLARADO |

## 7. Guardrails

- Mantener el trabajo en la rama aislada P01-G; no alterar `main`.
- No mezclar P07-C, P05 ni otros frentes.
- No ejecutar operaciones protegidas ni commissioning.
- Mantener UNKNOWN-STOP y protected effects STOP.
- No convertir documentación histórica en prueba del comportamiento actual.
- No declarar PASS por la mera presencia de tests, guards o documentación.
- No declarar CI-VERIFIED sin resultado de CI para el SHA exacto.
- Registrar y verificar remotamente cada commit de avance.
