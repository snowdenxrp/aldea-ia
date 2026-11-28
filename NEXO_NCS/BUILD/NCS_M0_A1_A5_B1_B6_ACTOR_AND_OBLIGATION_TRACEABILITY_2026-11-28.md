# NCS M0 — Trazabilidad A1–A5 / B1–B6 de actores, paths y obligaciones O1–O9 (2026-11-28)

**Tipo:** reconciliación documental de trazabilidad.  
**Fuentes base:** contrato O7/P07-C/P05 blob `43f83749350705c1e1cfc698032652b27228acf4`; frontera writer/reader post-Termux blob `864296afb12a10642799a010ef7d7378f0d7c2cd`; caller graph P09 blob `a9bcd78d8ddf6f27ebfec427aed0750b57bed714`; delta adversarial Claude blob `fcb9d0e1c816a5a0e5574aae642d00eab9e9aab7`; matriz O1–O9 reconciliada blob `44559bd80a6872cdc0a6a4621953de0d7facba6b).  
**Límite:** no repite búsquedas ni el inventario Termux; correlaciona evidencias ya preservadas con criterios A1–A5/B1–B6. No es decisión propietaria, implementación ni prueba runtime.

## 1. A1 — Alcance que puede afirmarse hoy

- **Entorno R1:** Android sandbox + HOME privado Termux + invocación manual foreground única, según aceptación previa del propietario. R1 excluye root/OS comprometido y procesos hostiles con mismo UID; no equivale a evidencia de que no existan procesos auxiliares, scripts RAW o aliases configurables.
- **Activo:** Continuity y su perímetro de coordinación/temporales/publicación/reemplazo; Chronicle debe conservar separación de dominio y se incluye en el inventario de actores/paths donde pueda alcanzar el mismo namespace.
- **Ventana:** no hay evidencia de una sesión/ventana de despliegue continuamente exclusiva más allá de las capturas puntuales Termux preservadas.
- **Exclusiones:** R1 no exige una exclusión universal de todos los launchers, APIs o consumidores Android. Sí exige control de actores legítimos relevantes conocidos durante la ventana y STOP ante actor relevante no controlado/no clasificable. La evidencia disponible no demuestra una ventana operativa concreta ni excluye RAW-1 del perímetro O7.
- **Resultado A1:** R1 normativo está **ACCEPTED BY OWNER** como autorización/control operacional delimitado; evidencia E2/E3 de una ventana concreta permanece **PARTIAL / NOT CLOSED**. O7 se evalúa aparte contra el perímetro protegido y las capacidades concretas, no contra una exigencia inventada de aislamiento universal.

## 2. A2/A3 — Matriz de actores y capacidades conocidas

| Actor / entrypoint | Capacidad conocida y path | Relación con Continuity | Clase/evidencia | Estado A2/A3 |
|---|---|---|---|---|
| `scripts/nexo.mjs` | CLI Nexo; crea proceso hijo Chronicle | Caller conocido; root/pre-read admission no demostrada en el grafo histórico | COVERED solo si se demuestra que usa la frontera ratificada; no inferirlo del nombre Nexo | PARTIAL |
| `scripts/nexo-chronicle-session.mjs` | Entry point directo de Chronicle append | Caller distinto; debe pasar admisión por sí mismo antes de cualquier I/O persistente | Caller estático confirmado; pre-read/owner sequencing pendiente | PARTIAL / CONTRADICTED para pre-read |
| `scripts/nexo-continuity.mjs` | Reexporta owner/bootstrap | API de compatibilidad invocable; no es frontera de admisión | Exposición estática conocida | UNKNOWN para consumidores externos |
| `src/nexo/application/chronicle-append.mjs` | Construye stores por path; `loadCurrent()` antes de abrir owner | Lectura persistente anterior a admisión común | Brecha concreta de pre-read en snapshot citado | CONTRADICTED para claim pre-read |
| Factories/stores/owner de core | Exports ESM path-based; rutas suministradas por caller | APIs de bajo nivel importables fuera del grafo CLI conocido | No existe barrera de visibilidad ESM que cierre imports externos | UNKNOWN |
| `scripts/assistants.mjs` / RAW-1 | `NEXO_LUMINA_MEMORY_PATH` controla `MEMORY_PATH`; `fs.writeFile` puede escribir en un path configurado | Puede alcanzar Continuity por alias sin importar Nexo ni usar su lock/admisión | Capacidad estática CONFIRMADA; Claude reporta reproducción dinámica scratchpad; alias NO OBSERVADO en shell Termux capturado (variable UNSET) | **CONTRADICTED** para claim amplio que incluya esa capacidad sin exclusión; UNKNOWN para claim más estrecho hasta demostrar exclusión |
| `scripts/assistants.mjs` / RAW-2 | `NEXO_STATE_PATH` dirige persistencia world-state; `persistState()` usa lock independiente y rename | Path configurable puede colisionar con objeto protegido si alias se configura; no se demostró que lo hiciera en Termux | Capacidad estática CONFIRMADA; variable UNSET en captura | UNKNOWN/STOP para alcance que no excluya positivamente |
| `scripts/simulate.mjs` | `persistState(statePath,...)` acepta path de caller; CLI normal usa world-state predeterminado | Capacidad path-based; no usa necesariamente admisión Continuity | Función y entrypoint conocidos; alias real al objeto protegido no observado | UNKNOWN/STOP hasta delimitar/excluir |
| Chronicle stores/entrypoints | Paths configurables; `loadCurrent()` puede rechazar schema ajeno; actor y entrypoint conocidos | Lectura/rechazo de schema observado en informe externo; no prueba escritura inversa sobre Continuity | No afirmar overwrite sin evidencia; no omitir del inventario | PARTIAL / UNKNOWN |
| `lumina-simulation.yml` | Workflow externo con permiso de escritura en repositorio/estado Lúmina | Fuera de R1; no se demostró escritura directa al archivo Continuity del despliegue | Actor de repo confirmado; impacto indirecto en objeto desplegado UNKNOWN | OUTSIDE R1; no usar como prueba de escritor directo |
| Package scripts | Declara `assistants`, `simulate`, `nexo:continuity:bootstrap` | Entry points habilitables; el bootstrap Nexo es ruta de Continuity | Los comandos conocidos no fueron inventariados exhaustivamente en la captura Termux | PARTIAL |
| Launchers/shortcuts/bin, tareas, servicios, jobs, addons y consumidores externos | Pueden lanzar scripts o invocar APIs / modificar namespace | No hay universo completo ni exclusiones positivas | Captura Termux: sin coincidencias para patrones/targets concretos; no demuestra ausencia global | UNKNOWN |

**Regla de clasificación:** no promover a COVERED a un actor por compartir UID, estar bajo Termux o importar una API Nexo. COVERED requiere atravesar la admisión ratificada; RAW ignora esa frontera; UNCLASSIFIABLE permanece UNKNOWN-STOP. No cambiar la clase después de observar el resultado.

## 3. A4/A5 — Qué está incluido, excluido y qué bloquea

### Evidencia de inclusión
- Los entrypoints Nexo/Chronicle y los exports path-based están identificados estáticamente en el snapshot P09.
- RAW-1 ofrece una ruta concreta de escritura configurable hacia un path arbitrario; la evidencia dinámica recibida pertenece al scratchpad de Claude, mientras que el source path está confirmado en el artefacto.
- RAW-2 y `simulate.persistState(statePath)` ofrecen capacidades configurables/path-based; no hay evidencia de que apunten al objeto Continuity en el shell Termux capturado.
- La limpieza de temporales por nombre/prefijo está identificada en los blobs de stores; su impacto sobre un objeto ajeno requiere seam/oráculo y no debe describirse como explotación efectiva sin reproducción.

### Evidencia de exclusión insuficiente
- `NEXO_LUMINA_MEMORY_PATH=UNSET` y `NEXO_STATE_PATH=UNSET` solo describen el shell/instante capturado.
- La consulta de procesos sin coincidencias solo cubre los patrones/ventana observados.
- La ausencia de coincidencias en shortcuts/bin no inventaría package scripts, servicios habilitables, variables heredadas ni APIs importables.
- El workflow CI está fuera de R1, pero su existencia no excluye ni incluye automáticamente un escritor directo del objeto desplegado.
- No existe evidencia positiva de que todos los consumidores externos de las APIs inferiores sean inexistentes o incapaces de mutar el objeto.

### Salida A5
- P09: **OPEN/UNKNOWN** por imports no literales, exports/factories importables, pre-read y consumidores externos.
- O7: **UNKNOWN/OPEN**. El claim amplio que trata RAW-1 como escritor habilitado del activo sin enforcement queda contradicho por la capacidad estática; su uso runtime no está observado. El claim R1 aceptado es normativo/de control operacional, no aislamiento técnico; no excluye RAW-1 ni cierra O7. Para una ventana concreta falta evidencia invocation-bound de launcher, proceso/entorno hijo, destino y control de actores relevantes.
- No se declara O7 CLOSED ni se usa el grafo P09 como sustituto de inventario de escritores.

## 4. B1–B6 — Trazabilidad de las obligaciones técnicas

| Contrato | Evidencia vigente | Gap concreto | Estado |
|---|---|---|---|
| B1 — identidad coordinador/datos | Target histórico identificado: `$HOME/.nexo-continuity.json`; root canónica, archivo regular/no symlink, UID y modo 0600 verificados el 2026-11-02 | Fingerprint incompleto: sin `st_dev/st_ino` preservados, mount ID/namespace, filesystem/opciones, kernel/target runtime vinculados al mismo SHA/ventana; aliases y continuidad R-OBJ/R-NAME no demostrados | UNKNOWN |
| B2 — cleanup replacement-safe | Matriz O4 y V2.3 exigen seam interno real, syscall exacta, APP-OWNER y oráculo R-OBJ/R-NAME/fd/nlink/centinelas | Validación por token/path seguida de cleanup por nombre; seam de producto no demostrado; operación compare-and-unlink no disponible en API Node path-based documentada | CONTRADICTED-CODE / GAP |
| B3 — BLOCKED durable | O1/O2/O5 y crash-cut matrix definidos; hipótesis de estado persistente modelada documentalmente | Estado process-local; lock efímero; predicado PID/edad; ENOENT/readmission; sin prueba crash+reaping+proceso independiente | GAP / CONTRADICTED-CODE |
| B4 — recuperación/reclasificación | Propietario ratificó resolución manual por incidente, expediente y decisión expresa antes de cleanup/readmission; retención indefinida | No existe enforcement/procedimiento operativo implementado y verificable; ningún proceso/lock/TTL puede sustituir la autoridad | Política ratificada; enforcement GAP |
| B5 — crash consistency | Cortes teóricos documentados; separación process crash/restart/fsync/power-loss establecida | No hay secuencia persistente elegida ni crash tests ejecutados; target FS/kernel y fsync directory unknown | GAP / UNKNOWN |
| B6 — cierre conjunto | O1–O9, P09 y gates E2/E3 definidos | B1–B5 y O7/P09 no cerrados; ningún mecanismo seleccionado | UNKNOWN/BLOCKING |

## 5. Relación con O1–O9 (sin volver a auditar el código)

| Obligación | Trazabilidad actual | Estado |
|---|---|---|
| O1 | B3; no hay BLOCKED durable observado después de muerte del dueño | GAP |
| O2 | K3: PID+edad en rutas inspeccionadas; nueva invocación no debe inferir por esas señales | CONTRADICTED-CODE / GAP |
| O3 | B1; escenarios de sustitución definidos; target real unknown | DEFINED-NOT-EXECUTED / UNKNOWN |
| O4 | B2; K1: token + cleanup por nombre; seam exacto ausente | CONTRADICTED-CODE / GAP |
| O5 | B3; K2: ENOENT puede borrar marca/readmitir | CONTRADICTED-CODE / GAP |
| O6 | Decisión manual por incidente ratificada; requiere expediente y decisión expresa | POLICY RATIFIED; enforcement/procedure GAP |
| O7 | A1–A5; RAW-1 capacidad condicional confirmada, runtime no observado; ventana R1 no demostrada | UNKNOWN/OPEN |
| O8 | Hay fingerprint histórico parcial del destino y FS-OWNER básico (root, tipo, UID, modo, tamaño/hash); faltan filesystem/mount/namespace, identidad contextual R-OBJ/R-NAME, kernel/runtime y vínculo completo al SHA/ventana R1 | UNKNOWN |
| O9a | Commit de negocio separado en rutas observadas | PARTIAL |
| O9b | Release no puede autorizar readmisión | GAP |
| O9c | Readmisión requiere procedimiento O6 | GAP |

## 6. Próxima decisión técnica permitida

La pregunta de alcance R1/RAW-1/RAW-2 quedó resuelta documentalmente en §8 y ya no debe repetirse. R1 no exige exclusión universal: acepta riesgos residuales UNKNOWN, pero exige control operacional delimitado y STOP ante actores relevantes no controlados. La evidencia actual no demuestra una ventana concreta ni excluye RAW-1 del perímetro O7.

La siguiente dependencia verificable es completar —no redescubrir— el fingerprint histórico parcial del target R1: `$HOME/.nexo-continuity.json`, raíz canónica `/data/data/com.termux/files/home`, archivo regular/no symlink, UID Termux coincidente, modo `0600`, tamaño 283 bytes y SHA-256 preservados en el expediente de 2026-11-02. Ese expediente también registra Android 16/API 36, UID 10378 y contexto SELinux observado.

Lo que sigue sin evidencia admisible es el contexto filesystem/mount/namespace (incluido `st_dev/st_ino` y mount ID), filesystem y opciones de montaje, kernel/runtime exactos, y vínculo completo de esos datos al mismo SHA y ventana R1. Tampoco se demuestra continuidad simultánea de R-OBJ y R-NAME ni durabilidad fsync(file)/fsync(directory)/power-loss. No usar el scratch fixture o CI como sustituto del target Android/Termux. No volver a publicar, leer, modificar ni inspeccionar el objeto protegido. La acción siguiente requiere únicamente evidencia read-only ya preservada o una captura read-only futura del propietario, expresamente ligada a la ventana; no se autoriza iniciar una nueva ventana. Hasta entonces B1/O8 UNKNOWN y B5 GAP/UNKNOWN.

La composición B2/B3 sigue siendo hipótesis; sin target y contrato de durabilidad demostrables no se selecciona mecanismo. RAW-1 no se modifica ni se excluye por conveniencia; P09/O7 siguen gates separados. No repetir búsquedas Termux, comparación de los mismos blobs ni inventarios ya preservados.

## 7. Estado y no ejecución

- P09: OPEN/UNKNOWN.
- O7: UNKNOWN/OPEN; RAW-1 capacidad estática condicional confirmada, runtime no observado y exclusión no demostrada. R1 normativo aceptado no equivale a aislamiento técnico.
- B2/O4: UNKNOWN/BLOCKING con contradicción de implementación heredada.
- B3/O1/O2/O5: GAP/UNKNOWN con contradicciones de implementación heredadas.
- O8: UNKNOWN; O9: PARTIAL.
- P05 OPEN; P07 OPEN; P07-C UNKNOWN/BLOCKING; NCS M0 INCOMPLETO.
- `authorization: NOT_EVALUATED`; commissioning/protected effects STOP.

No se modificó código, tests, workflows, configuración, PR #110/#111, Termux/POCO ni stores. No se ejecutaron pruebas, CI, syscalls, crash injection, bootstrap, cleanup ni readmisión. Este documento no selecciona mecanismo ni modifica gates.


## 8. Resolución del alcance R1 frente a RAW-1 / RAW-2 (2026-11-28)

**Clasificación:** reconciliación documental de decisiones propietarias y evidencia existente. No es una nueva ratificación, una prueba de exclusión ni una modificación del modelo R1.

### 8.1 Decisiones existentes que gobiernan esta cuestión

1. **R1 fue aceptado por el propietario el 2026-11-02.** El único lanzador autorizado durante la ventana es el propietario desde una sesión interactiva Termux iniciada manualmente; ningún otro escritor está autorizado. La detección de un escritor/lanzador relevante no controlado activa STOP. Se aceptan riesgos residuales UNKNOWN y no se exige exclusión universal ni inventario exhaustivo de Android. El límite excluye OS comprometido/root y procesos maliciosos bajo el mismo UID/dominio Termux. Fuente: `PROOF/NCS_M0_TERMUX_R1_OWNER_ACCEPTANCE_AND_E2_E3_EVIDENCE_2026-11-02.md`, blob `3ba45d5fd9e9e3912047f198fc2838e46849ed6f`; decisión también registrada en STATUS, líneas 275–283.
2. **El perímetro O7/P07 fue ratificado el 2026-11-27.** Incluye Continuity principal, locks/objetos de coordinación, temporales/publicación/reemplazo, root/namespace y Chronicle separado protegido contra colisiones. Cualquier capacidad de Lúmina —alias, path, launcher o proceso— que pueda escribir o afectar ese perímetro permanece dentro del análisis O7. Capacidad no equivale a uso runtime. Fuente: `DECISIONS/NCS_M0_O7_P07_PROTECTED_ASSET_PERIMETER_OWNER_RATIFICATION_2026-11-27.md`, blob `ddb026275b64027f9fc95aab3861ed0614143c34`.

### 8.2 Claim R1 defendible — y límite exacto

El claim normativo defendible es **de autorización y control operacional delimitado**, no de aislamiento técnico:

> Durante una ventana R1 identificada, el propietario es el único lanzador autorizado de la operación NCS desde una sesión interactiva Termux iniciada manualmente. Ningún otro escritor está autorizado. Los actores legítimos relevantes conocidos deben estar controlados; si aparece un actor relevante no controlado o no clasificable, la operación se detiene. Se conservan explícitamente los riesgos residuales UNKNOWN aceptados por R1. No se afirma inexistencia universal de procesos, APIs, scripts o capacidades fuera del límite observable.

Este claim **no** significa que RAW-1/RAW-2 hayan sido técnicamente deshabilitados, que sus procesos sean incapaces de alcanzar el activo, ni que el perímetro O7 pueda excluirlos por pertenecer a Lúmina. La decisión de perímetro obliga a conservar toda capacidad concreta que pueda afectar el activo dentro del análisis O7.

### 8.3 Diferencia probatoria RAW-1 vs RAW-2

- **RAW-1:** en snapshot de producto `d8b5ca8720908d926acc18130614cce132a43b5d`, `scripts/assistants.mjs` lee `NEXO_LUMINA_MEMORY_PATH` y escribe directamente al path configurado; la capacidad condicional está CONFIRMADA. El package script `assistants` también está confirmado. No se observó alias efectivo ni escritura sobre Continuity. La captura Termux del 2026-11-27 registra ambas variables UNSET en shell, pero no ejecutó el launcher; su HEAD local `1834182a...` no es el snapshot `d8b5ca8`. Por tanto, no prueba el entorno efectivo del hijo, uso/no uso de RAW-1 ni exclusión del activo.
- **RAW-2:** `NEXO_STATE_PATH` alcanza `persistState()`, pero el caller revisado hace `loadStateStrict()` sobre el archivo existente y no se demostró compatibilidad del envelope Continuity con el schema de simulación. El overwrite del Continuity existente por RAW-2 permanece **NOT DEMONSTRATED**; no debe elevarse a la misma clasificación de RAW-1.
- La separación de stores Nexo/Lúmina no invalida estas capacidades ni las convierte en uso efectivo. P09 (callers/imports) y O7 (actores/capacidades que afectan el perímetro) siguen siendo universos distintos.

### 8.4 Evidencia que falta para cerrar la ventana — sin repetir inventarios

Para una ventana R1 concreta, la evidencia positiva aún ausente debe estar ligada al mismo snapshot/target y a la misma ventana: (a) destino canónico y objeto protegido exactos; (b) launcher NCS autorizado y proceso/árbol de invocación efectivo; (c) entorno efectivo del proceso hijo relevante, no solo el shell padre; (d) evidencia de que RAW-1 no se lanzó durante la ventana o de que su path efectivo no puede resolver al perímetro protegido; y (e) ausencia de actor relevante no controlado durante esa ventana, con STOP ante cualquier cambio o incertidumbre material. La captura UNSET existente no satisface (b)–(e). Esto es una lista de suficiencia probatoria, no una instrucción para ejecutar Termux ni autorización de una nueva ventana.

No se requiere volver a buscar procesos genéricamente, repetir el inventario Android, ni reauditar los blobs ya citados. La condición de reapertura es una nueva evidencia invocation-bound, una modificación exacta de source/launcher/config, o una decisión propietaria posterior.

### 8.5 Disposición

- R1 normativo: **ACCEPTED BY OWNER**; claim delimitado de autorización/control operacional definido.
- E2/E3: **PARTIAL / NOT CLOSED**; no existe evidencia sostenida de ventana que satisfaga el control.
- RAW-1: **STATIC CONDITIONAL WRITER CONFIRMED; runtime use NOT OBSERVED; exclusion NOT DEMONSTRATED**.
- RAW-2: **path capability CONFIRMED; overwrite of existing Continuity NOT DEMONSTRATED**.
- O7: **UNKNOWN / OPEN**; no se excluye RAW-1 del perímetro O7 ni se declara que se haya ejercido.
- P09: **OPEN / UNKNOWN**.
- P07-C: **UNKNOWN / BLOCKING**; P05: **OPEN**; B2/O4 y B3/O1/O2/O5 permanecen en sus estados previos.
- `authorization: NOT_EVALUATED`; commissioning/protected effects **STOP**; NCS M0 **INCOMPLETE**.

Sin cambios de runtime, tests, workflows, configuración, PR #110/#111, Termux/POCO o stores. Sin ejecución, bootstrap, cleanup, readmission, CI ni efectos protegidos.
