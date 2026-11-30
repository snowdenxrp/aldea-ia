# NCS M0 — B2/B3: prueba de suficiencia de la composición candidata

**Fecha:** 2026-11-29  
**Rama:** `ncs-m0-b2-b3-composition-sufficiency-2026-11-29`  
**Base:** `c2e00f0a163ff14a205aebc4dfc7d9c43752b566`  
**Tipo:** análisis documental adversarial de suficiencia; no selecciona ni implementa mecanismo.  
**Pregunta:** si la composición candidata (admisión viva + registro persistente + resolución anclada) satisface por sí misma las propiedades B2/B3 y sus dependencias ratificadas.

## 1. Fuentes exactas y alcance

Este análisis aplica, sin reabrir ni repetirlos:

- Cruce normativo/evidencial B2/B3: `NCS_M0_B2_B3_RATIFIED_DECISIONS_TO_EVIDENCE_CROSSWALK_2026-11-29.md`, blob `4eff5909770e88fd3457ad9b2003f32c1bbbd442`.
- Comparación de familias: `NCS_M0_B2_B3_CANDIDATE_SUFFICIENCY_REVIEW_2026-11-28.md`, blob `e5e828c92132eac56f21cd5d2d73277a36175a3b`.
- Cortes y contraejemplos ya establecidos: `NCS_M0_COMPOSED_ADMISSION_CRASH_CUT_ANALYSIS_2026-11-28.md`, blob `1c700c023061239819e52c8a6a48a5d11a37747c`.
- Contratos/decisiones ratificados referidos por el crosswalk: P07 V2.2+V2.3; P07-A; P05-C; O6/G5; APP-OWNER; FS-OWNER; retención indefinida de residuos.

No se repite el inventario de callers, la auditoría estática del snapshot `d8b5ca8`, ni los crash cuts C1–C9. Los uso solo como evidencia previa y añado el juicio de suficiencia por propiedad.

## 2. Definición mínima de la candidata evaluada

La hipótesis compuesta contiene cuatro piezas funcionales, ninguna seleccionada:

1. **Admisión viva:** lock de kernel asociado a un objeto de coordinación estable para serializar participantes COVERED.
2. **Estado persistente:** registro transaccional que conserva estado no disponible entre procesos y terminaciones.
3. **Resolución anclada:** dirfd/openat2 u otro mecanismo que restrinja resolución de rutas y evite escapes/re-resolución no controlada.
4. **Contrato de producto y oráculos:** APP-OWNER, FS-OWNER, seam destructivo real y evidencia R-OBJ/R-NAME.

La cuarta pieza no se deriva de las tres primitivas. Tampoco se presume que una DB, lock, inode o descriptor autentique al propietario de la operación.

## 3. Matriz de suficiencia por propiedad

| Propiedad requerida | Aporte posible de la composición | Contraejemplo / modo de fallo residual | Evidencia necesaria | Veredicto |
|---|---|---|---|---|
| Exclusión entre procesos COVERED | Lock vivo sobre el mismo objeto de coordinación podría serializar participantes cooperativos | Lock name reemplazado: A bloquea inode I1 y C abre I2; o participante omite el protocolo | Objeto estable, punto de linealización, misma identidad para todos los participantes y cobertura P09 demostrada | **NO DEMOSTRADA** |
| Estado no disponible tras muerte del dueño (O1) | Registro persistente podría conservar OWNED/BLOCKED tras liberar el lock vivo | El lock desaparece con SIGKILL y, sin registro durable, B entra; o la escritura del registro no alcanzó el nivel de persistencia reclamado | Orden de persistencia previo a store I/O; proceso independiente después de SIGKILL; target y semántica de persistencia identificados | **NO DEMOSTRADA** |
| Lectura independiente del estado | Un registro compartido podría ser consultado por una invocación nueva | Nueva invocación lee otro objeto/namespace/DB o un sidecar no consistente | Identidad del objeto de estado, VFS/sidecars, apertura y lectura desde proceso independiente en el mismo namespace | **NO DEMOSTRADA** |
| Anti-reinitialization ante ausencia/ENOENT (O5) | Ningún componente descrito lo aporta automáticamente | Estado desaparece o su ruta se sustituye; bootstrap crea un registro nuevo AVAILABLE | Regla implementada y probada: ausencia, corrupción, sustitución, permisos o lectura ambigua => STOP/UNKNOWN; jamás recrear AVAILABLE | **NO DEMOSTRADA** |
| Integridad de namespace / resolución (P07-A, O3) | dirfd/openat2 podría restringir componentes y anclar operaciones a un directorio | Dirfd no impide sustituir el nombre final; no garantiza que DB/VFS/sidecars permanezcan anclados al mismo namespace | Syscall/binding real, descriptor mantenido a través de todas las operaciones, tratamiento de mount/symlink/rename y fingerprint R1 | **PARCIAL EN CONCEPTO; NO DEMOSTRADA EN TARGET** |
| Atribución APP-OWNER | El producto podría mantener relación explícita objeto ↔ operación ↔ rol ↔ lifecycle | PID, token, hash, nombre o inode no prueban por sí mismos que el objeto afectado pertenece a la operación admitida | Contrato de propietario emitido por el seam protegido y transportado hasta el efecto; lifecycle y operación exactos | **NO DEMOSTRADA** |
| Identidad R-OBJ del objeto realmente afectado | Descriptor/fingerprint puede identificar un objeto observado | Check de I1 seguido de unlinkat(name) puede eliminar I2 tras sustitución; observar inode antes/después no atribuye el syscall | Seam interno real, syscall efectiva, fd/nlink/centinelas y oráculo que vincule precondición con el objeto afectado | **NO DEMOSTRADA** |
| Continuidad R-NAME / namespace | dirfd limita la base de resolución | No equivale a compare-and-unlink; el nombre puede apuntar a un sustituto al llegar a la syscall | Oráculo del nombre y namespace inmediatamente antes/después de la syscall, bajo el modelo COVERED/RAW ratificado | **NO DEMOSTRADA** |
| Separación APP-OWNER / FS-OWNER | Metadatos filesystem pueden describir UID/GID/mode | Ser propietario Unix o tener mode 0600 no demuestra atribución de aplicación; APP-OWNER no sustituye permisos filesystem | Evidencia independiente de ambos contratos y su relación con el mismo objeto/operación | **NO DEMOSTRADA** |
| RAW / escritores no participantes (O7/P09) | La composición protege solo a quienes participan | RAW-1 puede escribir por ruta configurable sin adquirir el lock ni consultar el registro | Exclusión positiva del activo para la ventana/claim o enforcement que cubra al actor; clasificación de RAW sin llamarlo COVERED | **NO RESUELTA POR LA COMPOSICIÓN** |
| UNCLASSIFIABLE / actor ambiguo | Política ratificada exige STOP | La composición no puede asumir que todo actor es COVERED por compartir UID, proceso o filesystem | Clasificador de actor basado en evidencia y resultado fail-closed | **NO DEMOSTRADA** |
| O2: no recuperación autónoma | Estado persistente puede impedir readmisión | Código de recuperación puede reinterpretar PID muerto, lock libre, timeout, ausencia o corrupción como AVAILABLE | Pruebas negativas de cada señal y guard de no-readmission; O6 manual antes de cualquier transición | **POLICY RATIFIED / ENFORCEMENT NOT DEMONSTRATED** |
| O6/G5: reclasificación manual por incidente | Puede existir un procedimiento externo de decisión | La existencia de un campo/flag o API no prueba que la decisión humana anteceda a cleanup/readmisión | Expediente por incidente, identidad/decisión del propietario, secuencia y bloqueo de toda ruta autónoma | **POLICY RATIFIED / OPERATIONAL EVIDENCE PENDING** |
| D4: retención indefinida de residuos | El estado persistente podría conservar referencias a residuos | TTL, cuota, purge o cleanup secundario puede eliminar evidencia o afectar objeto ambiguo | Ausencia demostrada de auto-purge en el universo P09; pruebas de retención y bloqueo | **POLICY RATIFIED / ENFORCEMENT NOT DEMONSTRATED** |
| O9: negocio vs release | Registro podría separar resultado de negocio y resultado de release | Una única marca final puede convertir resultado desconocido en éxito o permitir retry duplicado | Estados/campos y transiciones separados, oráculos para cada resultado y proceso independiente | **PARTIAL / NOT DEMONSTRATED** |
| Durabilidad filesystem (O8/B3) | DB/registro puede ofrecer transacciones bajo un VFS/configuración concreta | WAL/journal/sidecars/directorio y mount pueden tener semánticas distintas; fsync(file) no prueba fsync(directory) ni power-loss | Filesystem, mount/options, Node/libuv/binding, syscall y pruebas separadas de process crash, restart, FS recovery y power-loss | **UNKNOWN — NO TARGET EVIDENCE** |

## 4. Resultado de la prueba de suficiencia

La composición **no es suficiente como diseño implementable ni como evidencia de cierre B2/B3**. Sus piezas potenciales resuelven dominios distintos y dejan sin dueño demostrado los puntos críticos:

- El lock vivo puede coordinar solo a participantes COVERED; no es cuarentena durable ni fencing de RAW.
- El registro persistente puede representar estado no disponible, pero no prueba su propio namespace, anti-reinitialization, atomicidad entre procesos ni durabilidad física.
- dirfd/openat2 puede restringir resolución, pero no proporciona compare-and-unlink ni atribución APP-OWNER.
- APP-OWNER y el seam destructivo real son obligaciones de producto, no propiedades emergentes de combinar primitivas.
- O6/D4 son políticas ratificadas, pero la composición no demuestra enforcement operativo.
- Sin target R1 fingerprint y evidencia de disponibilidad/binding/syscall, no se puede seleccionar honestamente la implementación concreta ni trasladar semánticas de Linux genérico a Android/Termux.

**Conclusión permitida:** composición candidata **INSUFICIENTE / NO SELECCIONABLE** con la evidencia actual. No se ha demostrado que sea imposible cerrar B2/B3 en R1; se ha demostrado que esta descripción compuesta todavía no prueba las propiedades necesarias. Se conserva UNKNOWN/STOP, sin convertir la falta de evidencia en imposibilidad universal.

## 5. Condiciones mínimas para reabrir selección

La selección solo puede reconsiderarse cuando se presenten, en este orden:

1. Un claim operativo acotado: actores COVERED, RAW y UNCLASSIFIABLE explícitos; namespace/target y efectos incluidos.
2. Un mecanismo candidato concreto para estado no disponible y exclusión, con objeto de coordinación y punto de linealización identificados.
3. Contrato APP-OWNER y seam de producto que vinculen operación/rol/lifecycle con el objeto realmente afectado.
4. Oráculo B2 que demuestre R-OBJ y R-NAME en la syscall destructiva real; si la atribución no se prueba, no hay cleanup.
5. Política anti-reinitialization: cualquier estado ausente, corrupto, ilegible o sustituido produce STOP/UNKNOWN, nunca AVAILABLE.
6. Oráculo B3 con proceso independiente, cortes SIGKILL/restart/FS recovery separados y claim de power-loss solo si el target lo permite demostrar.
7. Fingerprint R1 expresamente autorizado para inspeccionar disponibilidad de syscalls/bindings/filesystem y persistencia. La autorización previa RAW-1 solo cubre el preflight/env y metadatos comparativos descritos en su checkpoint; **no** autoriza esta investigación de syscalls, mount, VFS, crash injection ni pruebas de stores.
8. Revisión adversarial independiente y CI exact-SHA de cualquier implementación/test aprobado.

Si alguna condición no puede probarse en R1, el diseño debe reducir el claim o mantener BLOCKED/UNKNOWN; no sustituir evidencia con supuestos de portabilidad.

## 6. Decisión y estado

- Composición dirfd + lock de kernel + estado transaccional: **HIPÓTESIS DOCUMENTAL; INSUFICIENTE / NO SELECCIONABLE**.
- B2/O4/P07-C: **UNKNOWN / BLOCKING**.
- B3/O1/O2/O5/P05: **GAP / UNKNOWN; P05 OPEN**.
- O6/G5 y APP-OWNER/FS-OWNER/residuos: **POLICY RATIFIED; enforcement/evidencia pendientes**.
- P09 pre-read: **OPEN / NOT ENFORCED**; externos/dinámicos: **UNKNOWN**.
- O7: **UNKNOWN / OPEN**; O8: **UNKNOWN**; O9: **PARTIAL**; E2/E3: **PARTIAL**.
- `authorization: NOT_EVALUATED`; commissioning/protected effects: **STOP**.
- NCS M0: **INCOMPLETE**.

## 7. No ejecución

Este artefacto es documental. No modifica runtime, tests, workflows, configuración, PR #110/#111, Termux/POCO ni stores. No ejecuta tests, CI, syscalls, crash injection, filesystem experiments, bootstrap, cleanup, readmission ni efectos protegidos. No selecciona DB, VFS, syscall, lock, marker, journal, daemon ni formato de estado. No declara PASS, TESTED, CI-VERIFIED ni cierre de gate.
