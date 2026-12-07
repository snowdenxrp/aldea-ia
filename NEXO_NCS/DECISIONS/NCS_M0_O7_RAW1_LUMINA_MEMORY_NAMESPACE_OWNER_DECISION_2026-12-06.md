## DELTA — RATIFICACIÓN DEL PROPIETARIO LP-1…LP-6 (2026-12-06)

**Decisión:** El propietario ratificó el paquete normativo LP-1…LP-6 como política para el entrypoint RAW-1 de Lúmina.

### Alcance ratificado
- LP-1: no aceptar `NEXO_LUMINA_MEMORY_PATH` como autoridad de escritura; su presencia debe provocar rechazo fail-closed antes de I/O.
- LP-2: destino productivo único dentro de namespace dedicado de propiedad Lúmina, separado del perímetro protegido Nexo. **La ratificación no selecciona un path físico ni autoriza persistencia hasta que exista anclaje explícito aprobado por entorno.**
- LP-3: identidad y separación del destino deben verificarse antes de cualquier I/O; ambigüedad, alias, symlink o traversal no resuelto implica STOP.
- LP-4: la política debe residir en el entrypoint real y cubrir invocación directa e indirecta; wrappers no son bypass aceptable.
- LP-5: mantener separación de stores y payload histórico Nexo opaco; sin sincronización ni fallback hacia Continuity/Chronicle.
- LP-6: fallar antes de efectos parciales ante configuración prohibida, destino no aprobado o identidad/permisos ambiguos.

### Límites que permanecen vigentes
- Opción C continúa como postura provisional: persistencia deshabilitada, fail-closed, sin fallback ni escrituras.
- Opción A permanece como arquitectura permanente objetivo; no se elige ruta literal.
- Opción B no se adopta.
- Entornos dentro del alcance: R1/Termux, GitHub Actions y desarrollo local. Actions conserva la decisión específica de no persistir memoria entre ejecuciones; no requiere un root durable para el contrato actual. R1/Termux y desarrollo local permanecen sin persistencia hasta que exista anclaje físico aprobado si se desea habilitarla.
- Esta ratificación **no autoriza** cambios de runtime, tests, package o workflow; operaciones R1/Termux; observación nueva del dispositivo; ni I/O de stores reales.
- La propuesta LP-T1…LP-T10 sigue siendo el conjunto de criterios de aceptación técnica. Un futuro cambio requiere autorización de implementación aplicable, pruebas y CI en SHA exacto antes de afirmar enforcement.
- No se declara O7 cerrado: RAW-1 enforcement NOT DEMONSTRATED; O7 UNKNOWN/OPEN. P08 OPEN/LAYOUT UNSELECTED; P09 OPEN/UNKNOWN; P07-C UNKNOWN/BLOCKING; P05 OPEN; NCS M0 INCOMPLETE; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; UNKNOWN-STOP.

### Próximo paso
Preparar el plan mínimo de implementación y pruebas LP-T1…LP-T10, sin modificar código ni ejecutar pruebas/CI/R1. Identificar por separado cualquier punto bloqueado por P08/anclaje y someter el plan a autorización de implementación antes de tocar runtime o workflow.



# NCS M0 — Decisión del propietario: namespace y destino de memoria Lúmina (RAW-1)

**Fecha:** 2026-12-06  
**Estado:** RATIFICACIÓN PARCIAL REGISTRADA — C/A Y TRES ENTORNOS; ANCLAJES FÍSICOS Y LP-1…LP-6 SIN RATIFICAR  
**Rama:** `ncs-m0-p01g-template-interpolation-fix-2026-12-05`  
**Gate relacionado:** O7 / RAW-1 / LP-2  
**Decisor requerido:** propietario de NCS  
**Efectos:** ninguno; este documento no implementa ni autoriza escrituras.

## 1. Decisión exacta solicitada

Determinar dónde puede persistir exclusivamente la memoria de aprendizaje de Lúmina, bajo un namespace de propiedad Lúmina, sin que su ruta pueda resolver, aliasar, reemplazar, colisionar o interferir con:

1. el archivo primario Nexo Continuity;
2. locks y objetos de coordinación;
3. temporales y archivos de publicación/reemplazo;
4. root/directorio y namespace relevante del perímetro protegido;
5. Chronicle, que permanece separado y protegido contra interferencia/colisiones.

La decisión debe fijar tanto el **namespace lógico** (quién es dueño del dato) como el **anclaje físico** (qué raíz aprobada lo contiene). Elegir solo un nombre de archivo no resuelve el anclaje físico.

## 2. Hechos documentales que limitan la decisión

- P08 permanece **OPEN / LAYOUT UNSELECTED / NO LAYOUT RATIFIED**.
- P08 estudia el mapping Nexo Continuity/Chronicle. La pareja `<root>/.nexo-continuity.json` y `<root>/.nexo-chronicle.json` es candidata no ratificada; no es un root Lúmina.
- El artefacto P08 no define ni ratifica la ubicación de `.lumina-assistant-memory.json`.
- La reconciliación de separación de stores confirma que la memoria de aprendizaje Lúmina no es el store operacional Nexo, pero no fija la ruta física de Lúmina.
- El snapshot de `scripts/assistants.mjs` previamente registrado acepta `NEXO_LUMINA_MEMORY_PATH` y escribe al destino seleccionado. La capacidad estática condicional RAW-1 está confirmada; uso en R1 no observado; enforcement no demostrado.
- El default de nombre `.lumina-assistant-memory.json` no demuestra por sí mismo un root estable ni una frontera de seguridad. No asumir que el CWD, HOME o directorio del repositorio sea canónico.
- La ratificación del perímetro protegido del 2026-11-27 sigue vigente. Esta decisión no puede reducirlo ni redefinirlo.

Fuentes ya reconciliadas — no repetir su lectura sin delta:
- `BUILD/NCS_M0_P08_ROOT_TO_STORE_MAPPING_AND_CHRONICLE_INIT_RECONCILIATION_2026-11-07.md`, blob `1ced1d0d9c435db9d224a5d347e16ea0d89af237`.
- `BUILD/NCS_M0_CONTINUITY_MIGRATION_AND_STORE_SEPARATION_2026-10-24.md`, blob `503fb64dedc999c0ac0f386de798dd3cce65b8f6`.
- `BUILD/NCS_M0_O7_RAW1_LUMINA_LAUNCH_POLICY_PROPOSAL_2026-12-06.md`, versión con delta P08 incluida en el checkpoint actual.

## 3. Alternativas para decisión

### Opción A — Raíz de datos Lúmina dedicada (preferida como destino permanente, sujeta a anclaje explícito)

Crear/usar una raíz de datos cuya propiedad sea exclusivamente Lúmina, separada de la raíz Nexo protegida. La memoria vive bajo esa raíz con un nombre interno fijo. La aplicación resuelve el destino desde una única fuente interna aprobada; no lo acepta desde variables de entorno, argumentos, workflow ni configuración mutable del caller.

**Ventajas**
- Separa ownership lógico y físico de Nexo.
- Evita que el directorio de trabajo o el repositorio determinen accidentalmente el destino.
- Permite una política uniforme para ejecución manual, npm y workflow, siempre que todos usen el mismo resolver interno.
- Facilita prohibir aliases, symlinks y rutas alternativas.

**Costos/precondiciones**
- El propietario debe nombrar la raíz física exacta para cada plataforma/entorno admitido, o aprobar un contrato de resolución que produzca una única raíz inequívoca.
- Debe probarse que la raíz no está dentro del perímetro Nexo/Chronicle ni puede alcanzarlo por symlink, traversal, mount/alias o sustitución de componentes.
- Debe definirse qué hacer si la raíz no existe: el proceso no debe crearla automáticamente sin una política de inicialización explícita.
- No se puede seleccionar esta opción usando un path supuesto. La ruta concreta queda pendiente de decisión.

**Estado:** arquitectura preferida para persistencia permanente; no ratificada y no implementable todavía.

### Opción B — Archivo fijo junto al proyecto/repo (no recomendada)

Conservar el nombre actual `.lumina-assistant-memory.json`, pero fijar su destino a una ubicación derivada del proyecto, en vez de permitir `NEXO_LUMINA_MEMORY_PATH`.

**Ventajas**
- Menor cambio inmediato en el comportamiento actual.
- Fácil de localizar durante desarrollo.

**Riesgos**
- El root del proyecto, el CWD y el despliegue no son necesariamente la misma identidad.
- El workflow, una copia de trabajo, Termux y futuras instalaciones pueden resolver distintos destinos.
- Un repositorio no constituye automáticamente un namespace persistente propiedad de Lúmina.
- Puede quedar dentro de un root compartido o de un perímetro protegido; no hay evidencia actual que descarte colisión.
- Fijar solo un nombre de archivo no satisface LP-2/LP-3.

**Estado:** no aprobar como destino canónico con la evidencia actual. Solo reconsiderar si se demuestra un root de proyecto estable, dedicado a Lúmina y fuera del perímetro protegido en todos los entornos admitidos.

### Opción C — Deshabilitar temporalmente la persistencia de memoria Lúmina (recomendada como postura provisional)

Mientras no exista una raíz aprobada, el entrypoint no escribe memoria persistente. Si una invocación requiere esa persistencia o detecta el override prohibido, se detiene de forma explícita antes de I/O de stores; no usa un fallback ni cambia silenciosamente a otra ubicación.

**Ventajas**
- No inventa un path ni crea un alias entre stores.
- Elimina temporalmente la escritura RAW-1 mientras se resuelve el ownership físico.
- Mantiene el comportamiento fail-closed y la separación Nexo/Lúmina.

**Costos**
- La memoria de aprendizaje no persiste durante el periodo provisional.
- Los callers/workflows que dependan de persistencia deberán permanecer bloqueados o adaptarse después de una decisión aprobada.
- No es cierre O7: se debe implementar y probar el enforcement antes de afirmar que RAW-1 está contenido.

**Estado:** recomendación provisional de seguridad; requiere ratificación si se va a convertir en política de producto. Este documento no la implementa.

## 4. Recomendación técnica

Separar la decisión en dos tiempos:

1. **Ahora:** adoptar Opción C como postura provisional, si el propietario acepta la pérdida temporal de persistencia de memoria Lúmina. Hasta que exista enforcement, O7 sigue UNKNOWN/OPEN y el código actual no debe describirse como si ya estuviera deshabilitado.
2. **Destino permanente:** preferir Opción A. El propietario debe especificar el anclaje físico exacto por entorno admitido y aprobar que ese root sea exclusivamente Lúmina. No se propone ni se presume una ruta literal.

No recomiendo Opción B con la evidencia actual porque un archivo relativo al proyecto/CWD no establece una frontera de ownership o una raíz persistente inequívoca.

## 5. Invariantes obligatorios para cualquier opción aprobada

- Nexo Continuity y Chronicle nunca son destinos alternativos ni fallback de memoria Lúmina.
- No compartir archivos, alias, symlinks, directorios de coordinación ni sidecars entre Lúmina y Nexo.
- No aceptar `NEXO_LUMINA_MEMORY_PATH` como override productivo; presencia de la variable debe fallar antes de I/O, si LP-1 se ratifica.
- Un único resolver productivo en el entrypoint; wrappers y workflows no pueden eludirlo.
- El payload histórico `nexo` se conserva opaco donde el contrato de compatibilidad lo exija; no se convierte en store operacional Nexo ni se sincroniza.
- Root ausente, path ambiguo, symlink inesperado, permisos insuficientes, colisión o identidad no demostrable => STOP sin crear, truncar, reparar, borrar ni redirigir.
- Ningún test debe apuntar a stores reales; usar fixtures temporales aislados por harness.
- No se elige ninguna primitiva P07-C ni se relaja P05/P07 por esta decisión.

## 6. Ratificación solicitada al propietario

Se requiere respuesta explícita a estos puntos:

1. **Postura provisional:** ¿ratificas Opción C (deshabilitar temporalmente la persistencia Lúmina hasta tener raíz aprobada), o prefieres mantener la política sin ratificar y conservar el bloqueo documental?
2. **Destino permanente:** ¿ratificas Opción A como arquitectura objetivo, pendiente de que se especifique el anclaje físico por entorno, o deseas reconsiderar Opción B?
3. **LP-1…LP-6:** ¿ratificas la política de lanzamiento de la propuesta RAW-1, con LP-2 condicionada a la decisión de root/path y sin autorizar todavía implementación?
4. **Entornos:** ¿qué entornos deben quedar dentro del contrato de destino: solo R1/Termux, o también workflow GitHub Actions y ejecución local de desarrollo? No inferir equivalencia entre ellos.

Una respuesta que apruebe la arquitectura pero no proporcione el anclaje físico no habilita la escritura. Una ratificación documental tampoco autoriza por sí sola observaciones R1, operaciones sobre stores reales, cambios fuera del alcance M0 ni efectos protegidos.

## 7. Estado hasta ratificación

- Opción A: preferida como arquitectura permanente; no ratificada.
- Opción B: no recomendada; no aprobada.
- Opción C: recomendación provisional; no ratificada ni implementada.
- LP-1…LP-6: propuesta pendiente de ratificación.
- LP-2: BLOCKED por ausencia de anclaje físico aprobado.
- RAW-1: STATIC CONDITIONAL WRITER CONFIRMED; R1 USE NOT OBSERVED; ENFORCEMENT NOT DEMONSTRATED.
- O7: UNKNOWN/OPEN; P08: OPEN/LAYOUT UNSELECTED; P09: OPEN/UNKNOWN.
- P07-C: UNKNOWN/BLOCKING; P05-C ratificada / P05 OPEN.
- NCS M0: INCOMPLETE; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; UNKNOWN-STOP.

**No se modificó ni ejecutó runtime, tests, package, workflow, Termux, stores ni filesystem operativo.** Este paquete es una propuesta de decisión, no una autorización de implementación.


## 8. Ratificación del propietario — 2026-12-06

El propietario ratificó explícitamente la recomendación técnica de este paquete:

- **Opción C RATIFICADA como postura provisional:** deshabilitar temporalmente la persistencia de memoria Lúmina y adoptar comportamiento fail-closed, sin fallback ni escrituras, mientras no exista una raíz física aprobada.
- **Opción A RATIFICADA como arquitectura permanente objetivo:** raíz de datos dedicada y de propiedad exclusiva de Lúmina, separada del perímetro protegido de Nexo.
- **Opción B NO ADOPTADA:** se mantiene como alternativa no recomendada.

**Alcance exacto de esta ratificación:** decisión documental/arquitectónica de C y A. No equivale a ratificación independiente de todos los requisitos LP-1…LP-6; no selecciona ruta física; no determina qué entornos quedan admitidos; no autoriza implementación, cambios de runtime/tests/package/workflow, operaciones en Termux/R1, observación del dispositivo ni I/O sobre stores reales.

**Condiciones pendientes:**
1. Seleccionar el anclaje físico exacto de la raíz Lúmina por cada entorno que se pretenda admitir.
2. Delimitar explícitamente los entornos incluidos (R1/Termux, GitHub Actions y/o desarrollo local); no asumir equivalencia.
3. Reconciliar la selección con P08 y demostrar que no existe colisión, alias, symlink, traversal ni acceso al perímetro Nexo/Chronicle.
4. Revisar por separado LP-1…LP-6 y confirmar el alcance de autorización aplicable antes de cualquier implementación.

Hasta cumplir esas condiciones, LP-2 permanece BLOCKED, el enforcement no está demostrado y O7 permanece UNKNOWN/OPEN. La ratificación no cambia authorization: NOT_EVALUATED, UNKNOWN-STOP, protected effects STOP ni el estado NCS M0 INCOMPLETE.


## 9. Delimitación de entornos ratificada — 2026-12-06

El propietario aceptó la recomendación de aplicar el contrato C/A a los tres entornos:

1. **R1 / Termux**.
2. **GitHub Actions**.
3. **Desarrollo local**.

La aceptación incorpora los tres entornos al alcance documental objetivo de la política. No afirma que sus mecanismos de lanzamiento, filesystem, permisos o aislamiento sean equivalentes; cada entorno requiere resolver su propio anclaje físico Lúmina y demostrar separación del perímetro Nexo/Chronicle.

En los tres entornos rigen las mismas invariantes: sin NEXO_LUMINA_MEMORY_PATH como override productivo; sin fallback hacia Continuity/Chronicle; sin rutas ambiguas ni aliases; y, mientras no exista raíz dedicada aprobada y enforcement verificado, la postura provisional C es no persistir y fallar de forma explícita antes de I/O de stores.

**Límite de autorización:** esta respuesta ratifica el alcance documental de los tres entornos, no autoriza cambios de runtime, tests, package, workflows, ejecución R1/Termux, observación del dispositivo ni operaciones sobre stores reales. LP-1…LP-6 aún requieren adjudicación explícita y revisión de autorización antes de implementación.

Pendientes: definir el anclaje físico exacto para cada entorno; verificar la frontera de ownership y los riesgos de symlink/traversal/alias; revisar LP-1…LP-6; y preservar O7 UNKNOWN/OPEN, LP-2 BLOCKED, P08 OPEN/LAYOUT UNSELECTED, authorization: NOT_EVALUATED y NCS M0 INCOMPLETE hasta evidencia de enforcement y CI aplicable.
