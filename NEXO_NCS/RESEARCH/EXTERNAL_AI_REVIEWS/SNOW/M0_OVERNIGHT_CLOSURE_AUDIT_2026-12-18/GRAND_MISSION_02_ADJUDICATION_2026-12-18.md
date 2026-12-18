# GRAND MISSION 02 — Adjudicación técnica consolidada
**Fecha de registro:** 2026-12-18  
**Estado:** adjudicación documental; no cierra M0 ni selecciona mecanismos.  
**Fuente inmediata:** adjudicación compartida por el propietario en conversación; debe mantenerse vinculada a los cuatro fragmentos, informe principal y checkpoint remoto originales.  
**Rama de registro:** `ncs-m0-overnight-closure-audit-2026-12-18`.

## 1. Veredicto general

GRAND MISSION 02 profundiza defectos y requisitos de evidencia de B2/B3. No propone una solución aprobada ni selecciona mecanismo. Los hallazgos se deben conservar como investigación y no convertir en autorización de implementación.

| Área | Adjudicación | Alcance |
|---|---|---|
| Retry race de Continuity | Defecto de diseño documentado | La ruta retry contiene una segunda eliminación recursiva por nombre sin volver a validar propietario/identidad. |
| Manifestación de retry race | UNKNOWN | No reproducida en R1; no llamarla exploit confirmado. |
| B2 — identidad y cleanup | NO DEMOSTRADO | La validación de token no demuestra que el objeto destruido sea el objeto atribuido a la operación. |
| B3 — estado durable | AUSENTE / NO DEMOSTRADO | No existe evidencia suficiente de BLOCKED durable e independiente del proceso. |
| Pruebas existentes | Cobertura parcial | Coordinación cooperativa y fallos parciales no cubren los oráculos decisivos B2/B3. |
| Alternativas | Investigación comparativa | Ningún mecanismo seleccionado ni aprobado. |

## 2. Retry race: precisión del alcance

El defecto de control de flujo consiste en que la segunda eliminación recursiva por nombre puede ejecutarse sin revalidar propietario ni identidad del objeto.

Deben mantenerse las precisiones del fragmento 01:

- Con `force:true`, la mera ausencia del lock no provoca por sí sola el error que activa el reintento con el `fs` real.
- Un primer `rm` que falla sin liberar el nombre no crea automáticamente una oportunidad para que un sucesor adquiera ese nombre.
- La destrucción de un sucesor requiere condiciones específicas descritas en el informe: liberación parcial seguida de error, intervención de removedor externo, intercalación durante esa ventana o sustitución previa.
- La manifestación con el `fs` real de R1 sigue sin verificarse.

**Adjudicación:** defecto de flujo de control documentado; manifestación y explotabilidad en R1 no demostradas. No minimizar el defecto ni exagerar su alcance. Una segunda lectura del token no elimina por sí sola TOCTOU entre comprobación y operación destructiva.

## 3. B3: estado durable y significado de AVAILABLE

AVAILABLE es una afirmación sobre la historia del sistema. La ausencia de un lock es solo una observación del estado presente.

El estado actual no distingue de forma fiable entre:
- instalación realmente nueva;
- propietario terminado inesperadamente;
- liberación cuyo resultado se perdió;
- lock eliminado por actor no autorizado;
- pérdida de estado tras fallo del sistema;
- sustitución del directorio o namespace.

Debilidades concretas reportadas:
- `lockReleaseFailures` es un `Set` local al proceso;
- recuperación stale depende de PID y `mtime`, no de registro durable de admisión;
- existen rutas donde ENOENT permite volver a adquirir;
- bootstrap puede reconstruir revisión cero sin demostrar que no existió historia previa.

No basta con prolongar la vida del lock. El sistema necesita demostrar por qué está disponible y conservar un estado no disponible cuando la historia sea incierta.

Muerte del proceso, reinicio, recuperación del filesystem y pérdida de energía son modelos distintos; no intercambiar sus garantías.

## 4. Decisiones normativas que deben reutilizarse

La adjudicación indica que se contrastaron documentos de la rama canónica `ncs-m0-p01g-template-interpolation-fix-2026-12-05`, con HEAD reportado `e91212f4705ceac9842ed0580af80da4542146c6`. Ese SHA debe verificarse contra la rama al momento de cualquier reutilización.

Decisiones reportadas como ratificadas y que no deben reabrirse sin evidencia contradictoria:
- P07 V2.2 + V2.3: contrato documental ratificado.
- APP-OWNER: liga el objeto exacto con la operación admitida y su rol/lifecycle.
- R-OBJ y R-NAME: propiedades separadas.
- C3/G2: desplazamiento temporal de nombre protegido o cambio de `nlink` de inode protegido cuenta como afectación, aunque después se restaure.
- O6/G5: salida de BLOCKED exige expediente y decisión manual expresa del propietario.
- D4: residuos ambiguos se retienen indefinidamente durante M0; no TTL ni purga automática.

**Pendiente distinto:** alcance exacto del claim de actores y durabilidad. La taxonomía COVERED/RAW/PRIVILEGED/UNCLASSIFIABLE está definida, pero la adjudicación señala que no se ha ratificado qué actores y niveles de durabilidad quedan dentro de la garantía B2/B3. Confirmar la vigencia de este pendiente en STATUS/handoff antes de elevarlo como decisión actual.

## 5. Alternativas y subproblemas

La investigación organiza el problema en:
- S1 — Identidad: saber qué objeto se está utilizando.
- S2 — Liberación: evitar destruir o desplazar un objeto ajeno o sucesor.
- S3 — Exclusión viva: impedir operaciones simultáneas entre participantes cubiertos.
- S4 — Estado durable: conservar y descubrir la condición de admisión después de fallos.

Observaciones:
- S2 depende especialmente de C3 y del modelo de actores.
- S4 requiere demostrar orden de escritura, sincronización y recuperación.
- S3 puede involucrar mecanismos del kernel o fencing, pero disponibilidad y comportamiento en R1 no están demostrados.
- S1 no debe prometer prevención total frente a actor activo con los mismos permisos de filesystem sin definir el perímetro.

No seleccionar SQLite, WAL, `flock`, OFD, `renameat2`, generaciones, tombstones ni combinaciones en esta fase.

## 6. Discrepancias y límites preservados

1. El handoff del informe principal decía que la subida estaba pendiente del propietario; esa frase quedó obsoleta tras la subida. No confundir la nota histórica con el estado remoto actual.
2. El checkpoint de investigación es un registro documental, no la rama canónica del producto. No copiar su `STATUS.md` como estado vigente.
3. El fragmento 03 reporta una limitación al verificar ciertos blobs contra el checkpoint archivado. Verificar documentos en rama canónica no prueba que todos esos blobs estuvieran en el snapshot archivado. La comparación del checkpoint permanece UNKNOWN.
4. La investigación de GRAND MISSION 02 profundiza una carrera y organiza oráculos; no justifica reiniciar inventario de locks, matriz O1–O9 ni auditoría general de pruebas si los SHAs/blobs relevantes no cambiaron.

## 7. Siguiente trabajo recomendado

Antes de seleccionar mecanismo, completar una adjudicación documental del claim B2/B3 con dos dimensiones:

| Dimensión | Decisión pendiente |
|---|---|
| Actores | Participantes cubiertos y clasificación de RAW, privilegiados y no clasificables. |
| Durabilidad | Garantía reclamada: muerte de proceso, reinicio, recuperación del filesystem o pérdida de energía. |

La recomendación conservadora reportada es no atribuir prevención frente a actores RAW mismo-UID ni prometer durabilidad ante pérdida de energía sin evidencia específica del entorno. Los límites deben declararse explícitamente.

Después, preparar la matriz definitiva de oráculos B2/B3: retry race, ausencia, sustitución, muerte del propietario, BLOCKED durable y lectura independiente.

## 8. Hallazgo de precedencia adicional que debe entrar en la auditoría integral

La lectura de `NEXO_NCS/STATUS.md` en la rama canónica contiene un hallazgo posterior de P01-G: posible falso negativo del guard léxico ante regex al inicio de sentencia tras encabezado de control, con riesgo de ocultar un `import()` dinámico. El hallazgo estático no demuestra un bypass en producción, pero bloquea una afirmación incondicional de no-bypass hasta corrección, regresiones, revisión independiente y CI exact-SHA.

Este hallazgo no forma parte de la adjudicación original de GRAND MISSION 02, pero sí debe incluirse en la misión integral de cierre M0 para evitar una revisión incompleta.

## 9. Estado final

- GRAND MISSION 02: investigación integrada en esta adjudicación documental.
- B2: UNKNOWN / BLOCKING / NO DEMOSTRADO.
- B3: GAP / UNKNOWN / NO DEMOSTRADO.
- Retry race: defecto de flujo de control documentado; manifestación en R1 UNKNOWN.
- Mecanismo: ninguno seleccionado.
- Implementación, pruebas, CI, R1 y efectos protegidos: no autorizados por este documento.
- NCS M0: INCOMPLETE; conservar `authorization: NOT_EVALUATED`, protected effects STOP y UNKNOWN-STOP salvo decisión/evidencia normativa posterior.

**Este documento registra una adjudicación, no una aprobación técnica de diseño ni un cierre de gate.**
