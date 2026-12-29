# B2 — titular desplazado, publicación y liberación

Base exacta: `008cba3552835a7be19ef85562884de6c7152c4d`; Continuity store interno blob `440870f546b2ce8e4c497b348945ca3b71253872`. Misma identidad de este módulo en RC4, experimental Chronicle, auditoría 28-dic y rama B2 22-dic. Enlaces a líneas se expresan respecto de la base, no respecto de main.

## 1. Reutilización (sin reejecución)

- B2-R1: el segundo rm tras error ambiguo podía borrar sucesor. Fix `aa7c81a1e660bcb773e7331a04f8f3a39e8d2ef4`; suite Continuity y probe de sucesor pasaron históricamente en ese checkout según BUILD §19.1 / HANDOFF §9. En blob actual, L74–83 añade fallo a memoria y **no reintenta** la operación destructiva. CONFIRMED (fuente actual); no trasladar el PASS histórico.
- B2-R2: probe pre-delete-swap ejecutado sobre `05b0d4ec7c0d0244fc4ebd125fa8f74622d65e3d`, Codespaces Node v24.22.2, falló al observar token sucesor ausente en línea 62 (HANDOFF de 19-dic, delta 25-dic, L68–85; STATUS histórico / BUILD §19.2). CONFIRMED con inyección histórica, no alcanzabilidad R1. En L67–71 sigue el check de token separado del primer rm. No repetir.
- B2-N1 ya fue clasificado CONDITIONAL por Claude/auditoría §8 (L465–470); no se lo presenta como descubrimiento original. La ausencia de token/identidad en writeEnvelope y la detección tardía ya estaban establecidas. Aquí se precisan las condiciones y el oráculo diferencial de pérdida de actualización.

## 2. Delta B2-DOT-01 — el control de revisión sólo sirve antes de la validación de A

Anclas en `src/nexo/core/continuity-store-internal.mjs`:
- L41–91: adquisición devuelve una clausura release; no entrega una capacidad de publicación al escritor.
- L479–509: valida candidato, adquiere lock.
- L514–524: lectura y comparación de revisión anterior; la revisión no se compara en una transacción con la publicación.
- L526–534: prepara siguiente revisión y llama writeEnvelope.
- L165–192, L195–209: temporal estable y limpieza por nombre, writeFile, rename por nombre, sin argumento de autoridad/epoch. L535–548: readback tras error; no impide publicación anterior.
- L552–565: release y resultado público posteriores a writeEnvelope. L309–319: el propio comentario limita storeRevision a coordinación cooperativa; no es fence, anti-rollback ni frontera de sandbox.

**CONFIRMED (estático):** una comprobación de propiedad ocurre en release, no en la transición efectiva del snapshot. El código no hace CAS de revisión y autoridad en el punto de publicación. No se confunde falta de fence con incidente observado.

**Secuencia mínima para un futuro fixture sintético:** A y B tienen candidatos distintos válidos de revisión r (sentinelas A/B distinguibles). A adquirió y superó la comparación L517. Si un actor apto retira/sustituye su lock mientras A sigue vivo, el sucesor B puede adquirir y leer todavía r, completar su publicación r+1 y mantenerse en el límite de release. Reanudar A **antes de iniciar su staging** (no después de que B pueda consumir el temporal estable de A). A puede construir desde su lectura r y publicar otro r+1. Esto pierde la actualización de B, no sólo incrementa incorrectamente un número. La detección posterior de not_owned/failed del release A no restaura el contenido original de B. El resultado puede incluir persistenceStatus=committed a la vez que status=failed (L558–563). Un test que sólo exija error/STOP a A produciría un falso positivo.

**Precondiciones C1–C6:** A sigue ejecutable y conserva su candidato/lectura; el actor capaz de cambiar el namespace existe y es materialmente relevante; B pasa la admisión de ese mismo objeto lógico; su revisión previa es r; la publicación de B ocurre antes de la publicación de A, sin temporales ajenos pendientes que cambien el escenario; ambos I/O completan en el seam. Si B comete antes de que A lea, L517 sí puede rechazarlo; si A ya dejó un .tmp, colisión/limpieza/error es otra intercalación y no prueba el caso puro. Si B no adquiere porque el lock no se puede reasignar, el escenario no se materializa. Si hay un fallo de fixture o no se establece el control B, UNKNOWN, no PASS.

**CONDITIONAL:** manifestación r+1 doble/contenido distinto bajo las seis condiciones, incluso si A informa fracaso. No hay ejecución nueva ni evidencia de actor productivo/real que lo reproduzca. **REFUTED** como afirmación general: storeRevision por sí solo es fencing; status=failed del llamador prueba ausencia de cambio.

### Separación temporal y actor

| Orden | Oráculo que interesa |
|---|---|
| B publica antes de readEnvelope de A | Si esperaba r, conflicto ordinario; no acredita B2-N1. |
| B publica tras validación A, antes de staging A | Caso aislado de pérdida de actualización; observador consulta bytes/revisión de B y después de A. |
| Sustitución en staging/release | Posibles colisiones de temporales o afectación/desplazamiento de objeto ajeno; medir separado; no usar como sustituto del caso anterior. |
| Actor sólo coopera y no puede retirar lock activo | B espera/rechaza; evidencia restringida, no prueba TH-01 B. |

C2 no queda probada por inyección: R1 histórico acepta control del propietario y excluye mismo UID hostil/root; O7/P09/E2/E3 no demuestran exclusión real (A1–A5, §8). TH-01 B (STATUS L13–23; auditoría 28-dic §13) exige evaluar a T-TERMUX hostil frente a autoridad separada. Probar explotación en dispositivo o contra estado real está fuera de esta misión. No atribuir la sustitución a un actor concreto sólo por posibilidad de permisos.

## 3. Delta B2-DOT-02 — rutas de afectación distintas del release normal

L58–65 (mkdir y publicación owner separadas; catch elimina por nombre). L165–192 (scan y rm de temporales; clasificación por prefijo y tipo, no vinculada aquí a APP-OWNER), L200–209 (nombre estable y cleanup en error); L258–303 (unlink del temporal inicial por nombre, aun con creación exclusiva previa). **CONFIRMED** que son seams separados del segundo rm previamente corregido; **CONDITIONAL** afectación de objeto sucesor/residuo ajeno si el nombre puede cambiar entre atribución y syscall. B2-N3/N5 preexistentes no se elevan. La política D3/D4 exige atribuir rol y lifecycle del objeto exacto y conservar residuos ambiguos indefinidamente. No hacer cleanup automático adicional ni extrapolar de un probe centrado en release.

## 4. Decisión de diseño requerida, no adoptada

Para B2 no basta una segunda lectura token/inode ni un lock efímero sobre nombre reemplazable. O bien se demuestra que la autoridad anterior jamás puede actuar una vez reasignado el objeto (fence en el **mismo commit**), o que el namespace y la vigencia pertenecen a un único mediador y no se reasignan mientras un titular o I/O anterior pueda actuar. Eliminar del camino vivo el borrado/reemplazo destructivo de objetos de coordinación reduce obligaciones pero no sustituye APP-OWNER en las restantes. La solución propuesta documentada más adelante no modifica la corrección R1 ni un store.

Fuentes normativas: P07 V2.2/2.3; DECISIONS P07_A_P05_O6 (D1–D4); BUILD B2_B3_VERIFIABLE_DESIGN §§2–5; O9a/b/c separados. **B2/O4 UNKNOWN/BLOCKING; P07-C UNKNOWN/BLOCKING**. M0 INCOMPLETE, authorization NOT_EVALUATED, protected effects STOP, UNKNOWN-STOP.