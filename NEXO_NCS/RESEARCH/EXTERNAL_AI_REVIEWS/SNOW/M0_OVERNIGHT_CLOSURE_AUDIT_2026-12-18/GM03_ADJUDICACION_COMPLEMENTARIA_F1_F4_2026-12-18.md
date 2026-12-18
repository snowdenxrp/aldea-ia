# GRAND MISSION 03 — Adjudicación complementaria F1–F4
**Fecha:** 2026-12-18  
**Rama:** `ncs-m0-overnight-closure-audit-2026-12-18`  
**Tipo:** actualización aditiva de investigación; READ-ONLY sobre producto/código.  
**No sustituye:** `GM03_ADJUDICACION_PRINCIPAL_2026-12-18.md`, STATUS, MASTER, CORE ni handoffs canónicos.

## 1. Anclas de recepción y preservación

HEAD remoto verificado antes de esta actualización: `9c3a7dfd1137d45fda67c5b2c63fac4f7aeebaf1`, padre `0c14491e8853caec7f73642548638c371b570ce0`, árbol `78d53280c657deb2104e1dc2a053b0457d302c49`. La firma del commit de subida F1–F4 aparece verificada por GitHub.

Los cuatro archivos se recuperaron desde GitHub en esta rama; sus blobs completos coinciden con los SHA reportados:

| Archivo remoto | Git blob | Resultado de lectura |
|---|---|---|
| `Fragmento F1.md` | `29f9fe776586e33da1c6df02051ab5dfa2d8b96c` | recuperado; 10.613 caracteres |
| `Fragmento F2.md` | `fc89896c8abd371c4011658c1a2b02e348a71b96` | recuperado; 26.674 caracteres |
| `Fragmento F3.md` | `c436f82f6f7698c69dd22731454424303b23a611` | recuperado; 25.950 caracteres |
| `Fragmento F4.md` | `c7fc62506a075be218b7d37f44ff3d4b76cf0643` | recuperado; 42.231 caracteres |

Ruta real de los cuatro:  
`NEXO_NCS/RESEARCH/EXTERNAL_AI_REVIEWS/SNOW/M0_OVERNIGHT_CLOSURE_AUDIT_2026-12-18/`

**Discrepancia estructural:** están en la raíz de esa carpeta como `Fragmento F1.md`…`Fragmento F4.md`; no en `fragments/` ni con los nombres locales `F1_INTEGRIDAD.md`, `F2_ADVERSARIAL_ABC.md`, `F3_ADVERSARIAL_DEF.md`, `F4_GATES_UNKNOWNS_PLAN.md`. Se preservan intactos; no se renombraron ni movieron.

No confundir estos cuatro entregables F1–F4 de GRAND MISSION 03 con los fragmentos A–D de la Overnight Closure Audit enumerados dentro de F1. El informe F1 se produjo antes del read-back remoto actual: su estado «UNKNOWN independiente» describe su método en ese momento y queda superado para estos cuatro archivos por la lectura remota directa aquí registrada. No se recalcularon aquí los SHA-256 de los archivos locales ni se hizo read-back individual de los 14 documentos enumerados por F1; no afirmar esas verificaciones.

## 2. Verificación primaria de código efectuada en esta adjudicación

Se leyó desde la rama de código `ncs-m0-p01g-template-interpolation-fix-2026-12-05`; se cotejaron los blobs con los citados en F2/F3/F4. Esto fue lectura estática remota; no se ejecutó código, tests, CI ni operaciones R1.

| Fuente | Blob remoto verificado |
|---|---|
| `src/nexo/core/continuity-store-internal.mjs` | `129ece5a2cd3d7cbe05e6cdac1dc7be653eb46d7` |
| `tests/nexo/p01g-continuity-no-bypass-guard.test.mjs` | `aca865e7fdc13f2375fb46cc1c9db775e7e22dca` |
| `src/nexo/core/chronicle-store.mjs` | `59d2fdebbcd6ddfb3bbe9524d8da7f52397b4e3a` |
| `src/nexo/application/chronicle-append.mjs` | `898c5af1e93734666e2924a675503739ed17e9bf` |
| `src/nexo/application/continuity-queries.mjs` | `e1915e94e53e71d37a37952fead37ba62bdae79a` |
| `scripts/simulate.mjs` | `ec322cdff76392d7c99a4f45bf35f76a8b91b667` |

### 2.1 Continuity / B2 y B3

El blob de Continuity confirma estáticamente:
- `lockReleaseFailures` es un `Set` en memoria y la clave es la cadena `lockPath` (L13, L21–23, L41–50); no es registro durable ni clave canónica de objeto.
- El token se construye con PID, tiempo y `Math.random` (L53–54). Al liberar, se compara el token leído en `owner.json` (L67–69), pero el primer borrado sigue siendo por nombre (L71). Si falla, el segundo `rm` vuelve a usar el nombre sin releer owner/identidad (L74–83). El código no liga la identidad del objeto validado con el objeto alcanzado por la syscall.
- Si falla la escritura de `owner.json`, se elimina recursivamente el lock por nombre (L58–65). La limpieza de temporales recoge rutas por nombre/prefijo y después borra por nombre (L173–200); el temporal estable también se borra por nombre en el catch (L208–216).
- El owner ausente/ENOENT en la ruta de contención hace `continue` (L102–115), sin llegar a la clasificación stale por PID/edad (L125–139). La clasificación stale sí usa `mtime` y PID (L133–139), pero falla cerrada con `STALE_RECOVERY_REQUIRED`; no hace auto-reclaim en este store.
- El módulo declara explícitamente que no reclama fsync/power-loss durability ni resistencia a ataques de symlink/path (comentario de módulo, alrededor de L319–327; la ausencia de fsync en las escrituras se confirma en L203–216).

**Adjudicación:** el defecto estático de retry y la ventana de sustitución por nombre anterior al primer borrado se mantienen. El alcance ampliado de F2 sobre lock incompleto, temporales y clave por grafía de ruta está corroborado por el texto fuente. La doble invocación concurrente de `release()` sigue siendo un defecto latente reportado; no se demostró que un caller actual la invoque dos veces. No se ha demostrado exploit, destrucción de sucesor en runtime ni manifestación en R1. **B2 NO DEMOSTRADO / BLOCKING.**

Para B3, el término correcto no es «ausencia total de residuo»: hay lock/owner y sobre persistentes en algunos escenarios. Eso no constituye un registro durable BLOCKED con fase, descubrimiento independiente y salida controlada. Persisten la inferencia PID/edad, readmisión tras ausencia y marca volátil. La ausencia de fsync impide afirmar durabilidad ante pérdida de energía; el claim de durabilidad (crash de proceso vs power-loss) sigue sin fijarse. **B3 GAP/UNKNOWN; garantía BLOCKED durable NO DEMOSTRADA.**

### 2.2 P01-G / guard

El blob del guard confirma que `canStartRegex` decide según el token anterior, con una lista cerrada de keywords y signos (L23–44); el tokenizador descarta comentarios y analiza templates/interpolaciones recursivamente (L45–186). Esto corrobora el mecanismo de falso negativo regex/división ya registrado en STATUS y la insuficiencia de una corrección limitada a añadir delimitadores sin modelar el contexto gramatical.

F2 agrega trazas estáticas para spread, operadores unarios, keywords ausentes, alias de `require`, `require.call`, `createRequire` y canales como Worker/proceso hijo. Las trazas son hallazgos de análisis estático de Snow; no se ejecutaron como fixtures en esta revisión. F2 reconoce que N5 (bypass efectivo) no está demostrado y que el canal proceso hijo genérico existente apunta hoy a un módulo escaneado. No convertir posibilidad sintáctica/ocultación del scanner en importador no autorizado presente en el árbol.

**Adjudicación:** P01-G sigue **OPEN / HIGH**. No se aprueba ni se implementa corrección. No se leyó la candidata remota `6dd7638ed410c06435bc3721f5d51cafa24edb4d`; no duplicar trabajo hasta su read-back autorizado. No se transfiere a este blob la revisión histórica E1–E8 ni CI de otro SHA.

### 2.3 P05, P09, O7, RAW-2 y persistencia de estado

- F3 distingue correctamente política, checklist y enforcement: P05-C ratificada no cierra P05. El código confirma `lockReleaseFailures` en memoria; O4/O5 y el uso PID+edad son contradicciones de implementación respecto de los oráculos citados. El carácter normativo de O2 (si prohíbe el predicado o solo la readmisión basada en él) sigue sin adjudicación.
- F3 identifica que la marca por ruta puede eludirse usando otra grafía del mismo destino; el código confirma la clave de cadena. Que callers reales usen alias de ruta es UNKNOWN.
- El lock sin `owner.json` queda en reintento hasta deadline: confirmado por L102–115. Es fail-closed, pero no un estado BLOCKED clasificado con salida documentada.
- En `continuity-queries.mjs`, las rutas de lectura reciben un path y llaman `loadCurrent()` directamente (p. ej. L5–10, L99–109, L263–273). `assertNexoMissionAdmission` valida el objeto draft en `previewNexoMissionDraft` (L205–215); no es una admisión común del store/path antes de las lecturas de estado. El hallazgo «pre-read no enforced en esas superficies» queda corroborado en el alcance estático citado. No inferir por ello ejecución no autorizada ni cerrar el alcance completo de P09.
- `scripts/simulate.mjs`: `loadState()` cae a estado fresco en error/corrupción (L158–180); `loadStateStrict()` valida y falla cerrado (L103–138); `main()` usa strict si el archivo existe (L262–265). Sin embargo, la API exportada `persistState` tiene defaults `expectedRevision=null`, `stateRevision=null`, `loadCurrentState=loadState` (L215); por omisión no ejecuta el chequeo de revisión (L219–227) y puede escribir revisión cero (L228–229). Por tanto F3 acierta al localizar el seam de riesgo en los defaults de API, no en el camino principal del launcher. La exposición real depende de callers y del perímetro: no se afirma vulnerabilidad desplegada.
- El mismo archivo usa PID+edad para reclamar lock stale y hace `rm` recursivo (L53–78). Que ese path pueda aliasar un store protegido es UNKNOWN; no afirmar que ya lo hace.

**Adjudicación:** P05 OPEN; P09 OPEN/UNKNOWN; O7 UNKNOWN/OPEN como conjunción; RAW-2 sigue limitado al alcance documental de #4642, sin reverificación de Actions en esta pasada. El hallazgo de defaults de `persistState` queda **confirmado estáticamente en el blob**, con alcance de callers y exposición real UNKNOWN.

### 2.4 P08, Chronicle, O8/O9 y E2/E3

- `chronicle-store.mjs` confirma que `loadCurrent()` lee el documento sin adquirir lock (L234–237), mientras `initialize()` adquiere lock (L239–244). Su escritura es `writeFile` + `rename` sin fsync (L182–197); el comentario declara que no reclama fsync/power-loss durability ni resistencia symlink/path (L200–206).
- `chronicle-append.mjs` hace preflight de ambos stores (L317–330), abre Continuity Owner (L332–342) y solo después inicializa Chronicle si faltaba (L343–351). También expone `initializeChronicle` como opción (L29–40). La divergencia frente al mapping P08 descrito en STATUS queda corroborada en el blob citado.
- F3 describe una asimetría adicional: pre-read de Chronicle no serializado por lock y orden owner-before-Chronicle-init. Son capacidades estáticas; impacto de concurrencia en despliegue sigue UNKNOWN.
- O8: no asumir que fsync/power-loss ya sea criterio ratificado; la matriz y STATUS se interpretan de forma no unívoca (fingerprint vs durabilidad B5). O9: conservar O9a PARTIAL, O9b/O9c GAP según la matriz; «registro durable» no se añade como requisito singular sin decisión.
- E2/E3 sí tienen criterios canónicos citados en STATUS; falta la ventana R1 autorizada, que puede terminar en UNKNOWN-STOP, no necesariamente en PASS.

**Adjudicación:** P08 diseño RATIFICADO según STATUS / IMPLEMENTATION PENDING, con divergencia de código confirmada. O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL. Sin ventana R1 ni validación dinámica.

## 3. F1: integridad documental y discrepancias de procedencia

F1 calcula localmente hashes SHA-256 y Git blob de 14 documentos de la Overnight Closure Audit. Su método distingue correctamente ambos hashes y reconoce que no hizo read-back remoto independiente. Los datos de tamaño/hash locales no se recalcularon en esta adjudicación.

La tabla revela discrepancia de nombres/rutas: varios archivos fueron renombrados y los fragmentos A–D aplanados en la raíz; el manifiesto conserva rutas locales que no resuelven como rutas repo. El manifiesto que quedó en el repositorio declara subida pendiente, estado ya superado por commits posteriores. Es un problema de trazabilidad/documentación, no evidencia de bytes corruptos.

Read-back actual: sí se recuperaron los cuatro archivos F1–F4 nuevos, con blobs exactos indicados en §1. Esto no equivale a recalcular los SHA-256 locales de F1 ni a verificar los 14 archivos de su tabla uno por uno.

## 4. F4: inventario, incertidumbres y plan

F4 entrega un inventario de 55 filas y un resumen de 28 incertidumbres (12 resueltas, 4 parciales, 12 abiertas), más un plan por clases. Se conserva como **inventario de investigación**, no como STATUS canónico. En particular:
- Las capas B/A/G se describen como propuestas/no ratificadas en conjunto, con excepciones expresas; no elevarlas automáticamente a gates canónicos.
- No confundir la propuesta de taxonomía B/G/A con los blockers B2/B3 ya presentes en la reconciliación M0.
- Los conteos 55/28 y sus buckets son una clasificación derivada de F4, no un cambio de estado de producto.
- U2 (rama active-closure divergente), estado actual de PR #110/#111, Actions actual, contenido de `6ba490e7…` y candidata `6dd7638e…` siguen UNKNOWN hasta consultas/read-back autorizados.
- El docket contiene decisiones de propietario. No se contestan por inferencia ni se consideran autorización implícita de implementación/sonda/ventana R1.

## 5. Reconciliación final de esta actualización

| Área | Estado conservado |
|---|---|
| M0 | **INCOMPLETE** |
| authorization | **NOT_EVALUATED** |
| protected effects / commissioning | **STOP** |
| UNKNOWN-STOP | Preservado |
| P07-C | UNKNOWN / BLOCKING |
| B2 | NO DEMOSTRADO / BLOCKING |
| B3 | GAP / UNKNOWN; BLOCKED durable no demostrado |
| P01-G | OPEN / HIGH |
| P05 | OPEN; P05-C ratificada no cierra enforcement |
| P09 | OPEN / UNKNOWN |
| O7 | UNKNOWN / OPEN |
| P08 | Mapping ratificado según STATUS; implementación pendiente |
| O8 | UNKNOWN |
| O9 | PARTIAL |
| E2/E3 | PARTIAL |

No hay PASS/CLOSED nuevo. No se seleccionó mecanismo, no se modificó código, no se ejecutaron tests/CI, no se consultó Actions, no se accedió a R1, no se tocó `main` ni efectos protegidos. No se modificó STATUS, MASTER, CORE, BUILD ni handoffs canónicos.

## 6. Registro no-repetir para el siguiente chat

1. GM01 y GM02 no se rehacen. Mantener sus adjudicaciones previas.
2. Los siete entregables GM03 y la adjudicación principal `fbde373d…` permanecen como evidencia previa; no volver a leerlos desde cero salvo contradicción concreta.
3. F1–F4 fueron recuperados desde GitHub y adjudicados en este documento. Sus blobs están en §1.
4. Los blobs primarios de seis fuentes de código están verificados en §2; reutilizar esas anclas, no repetir lectura completa.
5. No volver a investigar desde cero retry race, PID/edad/ENOENT, HIGH del guard, pre-read, defaults de persistState ni divergencia Chronicle. Reabrir solo por cambio de blob, nueva fuente primaria, candidata de corrección, decisión de propietario o evidencia R1 autorizada.
6. Próxima acción documental que evita repetición: read-back solo-lectura de las refs remotas `6dd7638ed410c06435bc3721f5d51cafa24edb4d` (candidata P01-G) y `6ba490e726b971e3ed157c12eae87ef3701426de` (Closure Intelligence movida). Aún no se han leído; no implementar ni seleccionar corrección antes de cotejarlas.
7. Después, resolver únicamente las decisiones de propietario que bloqueen el oráculo B2/B3 y el alcance del claim. Cualquier implementación, sonda o ventana R1 requiere autorización separada.

**Veredicto:** F1–F4 recibidos y revisados; los hallazgos estáticos principales de F2/F3 fueron cotejados contra blobs primarios. La actualización es documental y aditiva. **M0 sigue INCOMPLETE; no se cierra ningún gate.**
