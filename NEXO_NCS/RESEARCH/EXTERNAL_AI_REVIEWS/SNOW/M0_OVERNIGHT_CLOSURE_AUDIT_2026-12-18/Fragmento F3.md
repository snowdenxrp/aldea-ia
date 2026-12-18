# F3 — GRAND MISSION 03, FASE II D–F: auditoría adversarial (P05/P05-C · P09/O7/RAW-1/RAW-2 · P08/O8/O9/E2/E3)

**READ-ONLY. Sin PASS nuevo. M0 INCOMPLETE; `authorization: NOT_EVALUATED`; UNKNOWN-STOP preservado.**

## 0. Método, anclas y limitación declarada

- Contexto dado por la tarea: rama auditoría @ `32fc79ac`; canónica `e91212f4`; snapshot `14419197` con código idéntico. Precedencia: STATUS, MASTER, CORE, NON_REPETITION_PROTOCOL, handoff, BUILD, GM01/GM02, auditoría, Snow. No se mezclan líneas de versiones de STATUS: las citas `STATUS L…` son del blob canónico `b1134e18f3a2e27069381d67641964934538e83c` @ `e91212f` según la Overnight Audit (fragmento C, anclas); el árbol local leído en plano es el snapshot `14419197` (STATUS blob `fc713a1a…`), cuyo delta al canónico es +76 líneas al final (L5313–5388) y cero código, por lo que las líneas STATUS <5313 y los blobs de código citados coinciden entre snapshot y canónico. Esa identidad de blobs la verificó la auditoría previa con plumbing; **esta pasada no la reverificó**.
- **Limitación de método (nueva, material):** una comprobación de riesgo de ejecución sobre el primer resultado de shell prohibió ejecutar git/código/tests dentro del clon. Por tanto esta pasada leyó texto en plano (`muse.read`) del árbol snapshot y de los previos locales (`nexo-ncs-overnight-audit-2026-12-18/` + fragmentos B/C, `nexo-ncs-grand-mission-02/`, `nexo-ncs-closure-intelligence/`, `~/memory/topics/nexo-ncs.md`). No se ejecutó CI ni tests (también prohibido por la tarea). Consecuencia: los blobs citados de código/STATUS se heredan de la auditoría previa cuando no pudieron recalcularse; las líneas de código sí se leyeron directamente en esta pasada. Todo hallazgo «nuevo» de abajo es traza estática sobre ese texto, no ejecución.
- Etiquetas: **CONFIRMADO** (sobrevive al intento de refutación en su alcance), **REFUTADO** (afirmación previa falsa o exagerada), **NUEVO** (no consta en B/C ni en Closure Intelligence según lo leído), **UNKNOWN** (no resuelto, nunca por inferencia).

---

## D. P05 / P05-C — política ratificada ≠ checklist ≠ enforcement

### Veredicto D
**P05 OPEN. P05-C ratificada como política; enforcement durable/interproceso NO DEMOSTRADO y contradicho en seams concretos (O4, O5, O2). Política ≠ PASS.** Ninguna O1–O9 en PASS (matriz blob `44559bd8…` L68: «Ninguna fila está en PASS. Ninguna fila tiene evidencia de ejecución»).

### D-1 CONFIRMADO — Tres capas que no se sustituyen
- Política: STATUS L4124–4138 (snapshot; = canónico en ese rango): P-05-C ratificada 2026-11-07, «conservar UNKNOWN/BLOCKED sin recuperación automática»; el propio texto dice que no selecciona primitiva, no crea cuarentena, no demuestra persistencia tras crash, no convierte E1–E9 en PASS; «P-05: OPEN — C RATIFICADA; MECANISMO/ENFORCEMENT/RESOLUCIÓN/EVIDENCIA PENDIENTES».
- Checklist: no hay conjunto único fijado. Coexisten O1–O9 (matriz `44559bd8…` L21–41), E1–E9 de aceptación P05 (STATUS L4140–4165) y B1–B6 (propuesta no ratificada; matriz §3 L43–55 para G1/G3/G4/G5; C-12). Sin fuente que declare cuál manda, «P05 cerrado» no tiene definición única: bloqueo normativo propio de P05, no consecuencia de P07-C (B-07, C-10).
- Enforcement: código snapshot `src/nexo/core/continuity-store-internal.mjs` blob `129ece5a…` (heredado de B-07): marca de fallo `lockReleaseFailures` = `Set` process-local (L13); muere con el proceso. O1 (BLOCKED sobrevive al dueño, matriz L25) = GAP por construcción, no por falta de test.

### D-2 CONFIRMADO — O5 contradicho: ausencia ⇒ readmisión
`acquireLock` L43–51: si la marca existe pero `access(lockPath)` da ENOENT, borra la marca y sigue a adquirir («Explicit external cleanup removed the previously failed lock»). Matriz O5 (L29): «Sin readmisión por pérdida, sustitución, ilegibilidad o desaparición»; oráculo: «Ausencia del path no habilita adquisición». El comentario del código presupone cleanup externo explícito/autorizado; nada en el seam distingue cleanup autorizado (O6) de desaparición/sustitución. **O5 CONTRADICTED-CODE confirmado por lectura directa.**

### D-3 CONFIRMADO — O4 contradicho: cleanup por nombre tras validar token, con reintento sin revalidar
Release L67–93: lee owner, compara token, `rm(lockPath,{recursive,force})` por nombre (L71); ante fallo, segundo `rm` idéntico sin releer token (L78). Matriz O4 (L28): «Release/cleanup solo afecta el objeto adquirido», CONTRADICTED-CODE (K1). La política de cleanup atribuible ratificada (STATUS, delta 2026-11-07 tras L552: «Nombre, token, PID o antigüedad, por sí solos, nunca justifican cleanup») es exactamente lo que el seam usa (token+nombre). Retry race: defecto estático demostrado; destrucción del lock sucesor condicionada, no exploit reproducido (GM02/auditoría; no se re-deriva aquí).

### D-4 CONFIRMADO — O2 contradicho: descubrimiento por PID+edad
L131–139 aprox.: `stale = age > LOCK_STALE_MS (60_000) && !processIsAlive(pid)`; si stale, fail-closed `…LOCK_STALE_RECOVERY_REQUIRED` (no reclama: eso es correcto frente a B2). Pero el predicado de descubrimiento sigue siendo PID+edad, contra O2 (matriz L26: descubrir «sin inferirlo por PID, edad ni ausencia», CONTRADICTED-CODE K3). Matiz adversarial a favor del código: aquí PID+edad solo decide *qué error* lanzar, no readmite; la contradicción es con la letra de O2, y su severidad depende de si O2 prohíbe el predicado o solo la readmisión basada en él — **UNKNOWN normativo** que el checklist único debe fijar.

### D-5 NUEVO — La marca de fallo es por *string* de ruta, no por objeto: alias dentro del mismo proceso la evade
`lockReleaseFailures` se indexa por `lockPath = ${filePath}.lock` sin canonicalizar (L13, L21–23, L43). El mismo lock físico alcanzado con otra grafía (`./x.json` vs `x.json`, ruta relativa vs absoluta, symlink de padre, `../` ) produce otra clave: `has()` falla y la adquisición procede sin consultar la marca, dentro del mismo proceso y sin crash. Esto es independiente de O1 (persistencia) y de P07-A (aliases de raíz): es un hueco del enforcement *process-local que sí existe*. Alcance: demostrado estáticamente como capacidad; si algún caller real usa grafías alternas para el mismo store = UNKNOWN (P09). Refuta cualquier lectura de «al menos en el mismo proceso BLOCKED se respeta» sin la salvedad «para la misma grafía de ruta».

### D-6 NUEVO — Lock parcial sin `owner.json`: bucle hasta deadline, nunca stale-recovery
Si un `rm` recursivo parcial (o un crash entre `mkdir` L57 y `writeFile(owner.json)` L59) deja el directorio lock sin `owner.json`: el contendiente cae en L102–114, `readLockOwner`→null, lectura cruda→ENOENT→`continue`; nunca llega al cálculo de edad/stale (L124–139). Resultado: reintento hasta deadline y timeout, en cada invocación, sin pasar jamás a `STALE_RECOVERY_REQUIRED`. Es fail-closed (no readmite: bien para O5), pero convierte un residuo recuperable-por-procedimiento en un bloqueo sin diagnóstico distinguible de contención viva, y la condición de fallo no persiste como estado clasificado (O1/O6). Simétrico en Chronicle (`chronicle-store.mjs` L88–100). No consta en B/C/GM02 según lo leído.

### D-7 CONFIRMADO/REFUTADO — Dependencias: normativas vs técnicas
- REFUTADO (exageración Closure Intelligence 02, fila P05): dependencia dura P05←O7/P09 y O8/E2/E3. Solo si se ratifica B6 (propuesta) P05 hereda O7 entero; O8/E2/E3 condicionan el *claim de despliegue*, no el mecanismo (B-07, B-10).
- CONFIRMADO: dependencia técnica dura P05-enforcement ← P07-C (mismos seams O4/O5/O1); dependencia normativa dura y propia: checklist único + alcance de «durable» (¿power-loss o solo crash de proceso? UNKNOWN, ver F-3) + modelo de actores + paridad entre stores (Chronicle no tiene ni la marca process-local: su release fallido L72–80 no registra nada; asimetría Continuity/Chronicle no adjudicada).
- Persistencia de la condición de fallo: hoy = Set en memoria (Continuity) / nada (Chronicle) / residuo lock en disco sin clasificación. Ninguna de las tres es «BLOCKED durable descubrible sin PID/edad/ausencia» (O1+O2).

---

## E. P09 / O7 / RAW-1 / RAW-2 — cobertura, pre-read, CI #4642

### Veredicto E
**P09 OPEN/UNKNOWN (alcance ratificado, cobertura no demostrada). O7 UNKNOWN/OPEN: conjunción de condiciones, ninguna cierra por RAW-1+RAW-2. Pre-read NOT ENFORCED. RAW-2 CI-verificado solo en el alcance documental del run #4642 sobre `14419197`; eso no cierra O7/P09/P05/P01-G/M0.**

### E-1 CONFIRMADO — Alcance P09 ratificado ≠ cobertura demostrada
STATUS L539–545: universo declarado (repo/package, entrypoints, hijos, workflows, launchers declarados); loaders dinámicos y consumidores externos UNKNOWN; «no implica cierre técnico». Procedencia débil: transcripción de handoff conversacional sin hash (STATUS L528; C-18). Callers/writers fuera del universo: UNKNOWN por diseño, no ausencia demostrada.

### E-2 CONFIRMADO — Pre-read NOT ENFORCED en superficies concretas
Lectura directa snapshot: `src/nexo/application/continuity-queries.mjs` blob `e1915e94…` (heredado): 5 queries path-based construyen store con path del caller y llaman `loadCurrent()` sin admisión común previa (L5/L10, L33/L41–43, L99/L107–108, L197/L215, L263/L272 aprox. según B-08; verificado en plano que ninguna recibe contexto admitido). Chronicle-append hace `loadCurrent()` de ambos stores antes de abrir el owner (ver F-2). STATUS L4171: «enforcement en las rutas citadas NO DEMOSTRADO» (P03/P04, gate separado omitido en matrices Snow: C-09). Los locks per-store no sustituyen admisión (STATUS delta P-03/P-04). **Pre-read enforced: NO.**
Matiz REFUTADO: «P09 entero es consecuencia de P05+P07-C+P08» (checkpoint `d4cf2c85…` citado en C §4.2). Solo el *enforcement* lo es; censo delta, declaración de sintaxis/loaders con fail-closed y adjudicación de externos avanzan ya, documentalmente (B-08).

### E-3 CONFIRMADO — Cobertura de callers en raíces declaradas tampoco incondicional
El guard P01-G (blob `aca865e7…`) tiene el falso negativo regex/división HIGH (B-01) y loaders silenciosos por alias/`createRequire?.()`/`(require)()`/escape Unicode (B-03). Por tanto ni siquiera dentro del universo declarado la cobertura está demostrada en forma incondicional; depende de adjudicar si esas formas están dentro del claim o fuera de la «sintaxis reconocida» (STATUS L286) — decisión de alcance pendiente, no hecho técnico.

### E-4 CONFIRMADO — CI #4642: qué demuestra y qué no
Registro documental STATUS L5315–5324 (canónico): run `48922910614`, `workflow_dispatch`, success, `head_sha` `14419197…`, job `150466214406`; workflow blob `16c855ad…` (3 pasos: `npm test`, guard independiente, `temporary-cleanup-bounds`; Node 22, ubuntu-latest); `package.json` blob `3e3c5c2b…`, cadena `test` = 90 archivos (conteo estático de la auditoría previa).
- Demuestra (documentalmente): en ese SHA, la suite corrió verde, incluido el subtest `assistant-cli-decoupling` 14/14 y `simulate-cli-decoupling` 3/3, y el guard P01-G dos veces (dentro de `npm test` y como paso independiente; sin cobertura distinta).
- NO demuestra: alias físico (symlink de padre/hardlink/bind/copia del árbol), TOCTOU, R1/Termux, `main`, Actions como hecho reverificado, cierre de O7/P09/P05/P07-C/P01-G/M0. STATUS L5322 lo excluye expresamente.
- REFUTADO: «npm test 14/14 + 3/3» (reconciliación doc 08, fragmento C inicial): 14/14 es la suite, no el total. La precisión del fragmento EF era la correcta (B-06).
- UNKNOWN: el run como hecho dinámico independiente (nadie lo reverificó contra Actions; API 403 histórico); mapeo «STEP 3C persistState PASS» (STATUS L5320) ↔ archivo del workflow; estado actual de `main`/PR #110/#111 (refs locales viejos no son estado remoto: C-17). «CI-VERIFIED» es, hoy, una etiqueta sobre un registro documental en STATUS, no una verificación independiente repetible en esta misión.

### E-5 CONFIRMADO/REFUTADO — RAW-1, RAW-2 y la taxonomía (a)/(b)
- RAW-1 CONFIRMADO en alcance de launcher: `scripts/assistants.mjs` blob `37d9f902…` L14–16 rechaza `NEXO_LUMINA_MEMORY_PATH` incluso vacío; pero los imports L1–10 se evalúan antes del guard, y no cubre otros launchers/preload/`main` (divergencia de `main` sin desplegar, STATUS L152; LP-T5 BLOCKED, STATUS L125).
- RAW-2 CONFIRMADO en alcance #4642: destino fijo junto al launcher (`assistants.mjs` L20, única persistencia L80 aprox.) + test exact-SHA ⇒ el env ya no redirige *ese* launcher. No demuestra separación física ni la API `persistState` con path arbitrario.
- REFUTADO en procedencia: «RAW-2(a)/(b)» no aparece en STATUS canónico (grep de la auditoría previa: cero ocurrencias); es taxonomía analítica de Snow (B-09). Usarla sin marcar procedencia arriesga leer una adjudicación sobre «RAW-2» como si cubriera ambas mitades. La mitad (b) —fail-open de `loadState`— sigue sin adjudicar canónicamente: ¿defecto o contrato?

### E-6 NUEVO (precisión) — Fail-open: mitigado en launchers, vivo en la API
Lectura directa snapshot `scripts/simulate.mjs` blob `ec322cdf…` (heredado):
- `loadState` L158–182: todo error/ilegibilidad/schema no válido ⇒ estado fresco `stateRevision: 0`. Capacidad de sobrescritura por rename con `expectedRevision=0`: demostrada estáticamente (B-09).
- Pero `main()` (simulate, final del archivo) y `assistants.mjs` L42–43 usan `loadStateStrict` si el archivo existe: en los launchers declarados el fail-open solo aplica a ausencia (ENOENT), no a corrupción. La exposición real queda en la API exportada: `persistState` (L215 aprox.) tiene `loadCurrentState = loadState` por defecto, `expectedRevision = null` por defecto (sin chequeo de revisión si el caller lo omite) y `stateRevision = null ⇒ 0` (regresión de revisión posible por omisión). Es decir: el seam peligroso es *default de API*, no el camino del launcher. Adjudicar RAW-2(b) sin esta distinción sobrestima el riesgo del launcher y subestima el de la API.
- Además `acquireStateLock` de simulate (L53–80) sí reclama locks stale con `rm` recursivo por nombre tras chequeo PID+edad — exactamente el patrón que Continuity/Chronicle rechazan fail-closed. Si ese lock protege solo estado Lúmina, es asimetría de diseño entre dominios; si por alias el path pudiera apuntar a un store protegido, sería writer fuera de perímetro. Cuál de las dos: **UNKNOWN** (depende de alias/alcance O7, no de este archivo).

### E-7 CONFIRMADO — O7 es conjunción, no defecto único
Condiciones abiertas: cobertura P09 (E-2/E-3), resolver P08 (F-1), alias físico/TOCTOU, RAW-2(b) sin adjudicar, alcance `main`/Actions sin decidir, LP-T5 BLOCKED, ventana E2/E3+O8 para el claim target. Ningún parcial (RAW-1 #4641, RAW-2 #4642) cierra O7 (C-04). Dependencia O7←P09 es normativa (matriz O7 L31: «Cobertura en P09») y técnica (writer crudo rodea admisión); dependencia O7←`main` es solo normativa hasta que el propietario fije alcance.

---

## F. P08 / O8 / O9 / E2 / E3 — ratificación vs implementación, durabilidad, ventana R1

### Veredicto F
**P08 RATIFIED / IMPLEMENTATION PENDING, con divergencia verificada en código. O8 UNKNOWN (criterio no único). O9 PARTIAL (O9a PARTIAL; O9b/O9c GAP). E2/E3 PARTIAL con criterio canónico; cierre solo tras ventana R1 autorizada con resultado limpio — documentalmente no cerrables hoy.**

### F-1 CONFIRMADO — P08: mapping ratificado, implementación divergente
Ratificación STATUS L526–552: root única deriva `<root>/.nexo-continuity.json` y `<root>/.nexo-chronicle.json`; sin rutas independientes ni fallback ambiental en operación normal; init de Chronicle separado, con admisión propia; «Append no inicializa Chronicle. Inicialización y append no comparten una misma invocación»; y el propio texto: «No implica implementación».
Divergencia verificada en plano (snapshot = canónico en código):
- `src/nexo/application/chronicle-append.mjs` blob `898c5af1…`: opciones `continuityPath`/`chroniclePath` independientes (L31, L39, L289 aprox.); `initializeChronicle` (default false) inicializa Chronicle en la misma invocación y continúa a admisión/append (L329–345 aprox., `chronicleStore.initialize()`).
- `scripts/nexo-chronicle-session.mjs` blob `30a53de2…`: flags `--continuity`/`--chronicle` independientes y `--initialize-chronicle` (L13–14, L32–38) — leído en plano, coincide.
- Sin resolver común root→stores en las superficies buscadas por la auditoría previa (`resolveNexoRoot`, `.nexo-chronicle.json`: cero resultados en `src/nexo/**`+`scripts/**` @ `e91212f`; heredado, no reverificado en esta pasada por la limitación de método).
- Contraejemplo que acota la divergencia: la separación init/append de *Continuity* sí está enforced en append (bloqueo `NEXO_M0_CONTINUITY_BOOTSTRAP_OPERATION_SEPARATION_REQUIRED`, chronicle-append L293–298 aprox.) y FB-02 cerró ese alcance en 2026-10-29. REFUTADO por tanto equiparar FB-02 con P08 (C-16): FB-02 es Continuity, la divergencia es Chronicle.
- REFUTADO/UNKNOWN: «path físico de producción» como condición de cierre P08 — la ratificación L532–537 no lo exige; STATUS L3 lo lista pendiente y Snow lo listó como faltante. Es paquete de decisión (excepciones de «operación normal», path físico sí/no, secuencia vs P05/P07), no texto ratificado (C-08). Procedencia de la ratificación: transcripción sin hash (L528), débil frente a decisiones con blob (C-18) — debilidad de procedencia, no prueba de inexistencia.

### F-2 NUEVO — Orden y lock en Chronicle: dos asimetrías no registradas en B/C
Lectura directa snapshot:
1. `chronicle-append.mjs`: preflight `loadCurrent()` de ambos stores → `openNexoContinuityOwner(...)` → *después* `chronicleStore.initialize()` si faltaba. Es decir, el owner de Continuity se abre antes de inicializar Chronicle; si la inicialización falla, la invocación ya abrió owner (con sus lecturas/locks) sin haber completado el bootstrap del par. La ratificación P08 exige init de Chronicle como operación separada con admisión propia; el orden actual ni siquiera es «init primero, operación después» dentro de la misma invocación.
2. `src/nexo/core/chronicle-store.mjs`: `loadCurrent()` lee el documento **sin adquirir lock**, mientras Continuity `loadCurrent()` sí adquiere el lock del store. Un lector Chronicle puede observar el estado entre operaciones de un escritor (el rename es la única atomicidad invocada) y el preflight de append (F-1) hereda esa lectura no sincronizada: «existe/no existe» de Chronicle en preflight no está serializado contra un inicializador concurrente. Alcance: capacidad estática; explotación/impacto en despliegue UNKNOWN. Relevante para P09 pre-read (E-2) y para la paridad entre stores que D-7 deja sin adjudicar.

### F-3 CONFIRMADO — Durabilidad: crash de proceso ≠ power-loss, y el código no reclama ninguna de las dos en forma completa
- Ambos stores: `writeFile(temp)` + `rename` sin `fsync` de archivo ni de directorio (continuity `writeEnvelope`; chronicle `writeDocument` L177–192 aprox.). Los comentarios de módulo lo declaran: Continuity «does not claim fsync/power-loss durability… Symlink/path-attack resistance is not claimed»; Chronicle «does not claim fsync/power-loss durability or rollback protection… filePath is trusted configuration, not a sandbox boundary».
- Crash de proceso (SIGKILL) tras rename: el dato sobrevive en page cache del SO en el caso ordinario — pero eso es semántica del SO/FS, no garantía demostrada del producto, y sin evidencia en R1 (Android/Termux, FS y montaje concretos) sigue UNKNOWN para el claim target (O8/B5).
- Power-loss: sin fsync, ni siquiera el orden temp→rename garantiza qué versión sobrevive; puede reaparecer la anterior o un temp. Cualquier checklist P05 que defina «durable» incluyendo power-loss está hoy contradicho por ausencia de mecanismo; si «durable» = solo crash de proceso, es GAP de evidencia. La elección es normativa y está sin fijar (D-7).
- Residuo parcial ≠ garantía: lock/owner.json en disco y temps son residuo durable parcial (refuta «B3 AUSENTE» de la misión nocturna; auditoría A-09), pero su descubrimiento sigue dependiendo de PID/edad/ausencia (D-4/D-6). No elevar residuo a BLOCKED durable.

### F-4 CONFIRMADO/REFUTADO — O8 UNKNOWN y criterio no único
Matriz O8 (L32): oráculo «fingerprint reproducible asociado al SHA», evidencia «fingerprint del dispositivo; observación de actores» — sin fsync. STATUS L4629/L5148 agrupa B1/O8/B5 incluyendo fsync/power-loss; handoff L192–195 también. REFUTADO presentar «fingerprint + fsync/power-loss» como criterio O8 ya fijado (lectura Snow): es una de dos lecturas; fsync pertenece textualmente a B5. Sin fijar criterio, una ventana R1 podría ejecutarse y no cerrar nada adjudicable (C-05). Fingerprint histórico 2026-11-02 parcial: faltan st_dev/st_ino, mount/FS/opciones, kernel/runtime en la misma ventana, R-OBJ/R-NAME simultáneos (heredado de C-05).

### F-5 CONFIRMADO/REFUTADO — O9 PARTIAL; «registro durable» es conflación con B3
Matriz L33, L39–41: O9a PARTIAL (commit registrado aparte: `persistenceStatus` ≠ `lockRelease`, presente en rutas observadas), O9b GAP (registro `released_after_retry` separado de `released` + oráculos por subproceso), O9c GAP (readmisión solo tras procedimiento). O6/G5 tienen política manual ratificada 2026-11-27 (STATUS L4533; handoff L281), posterior a la matriz: REFUTADO leer O6 como «sin procedimiento aprobado» sin la salvedad temporal; lo que falta es enforcement/registro verificable, no la política. UNKNOWN: si O9b exige el mecanismo durable completo de B3 o basta registro separado + oráculo tras crash (C-06); fijarlo es decisión de criterio, no de código.

### F-6 CONFIRMADO/REFUTADO — E2/E3: criterio canónico existe; falta ventana, no definición
STATUS L640–660: E2.1/E2.5 ACCEPTED BY OWNER, E2.2–E2.4 PARTIAL; E3.1–E3.6 snapshots puntuales; criterio E2 L656, E3 L657, protocolo de ventana L658 («no autorización de ejecución»), L659 publicación/E4 no cierran. REFUTADO «E2/E3 sin definición/criterio» (memoria antigua) y corregido el desfase de una línea de Closure 02 (citaba L657–658). Cierre «con ventana, sin código» es condicional: E2.3 depende de rutas/callers (P09) y cualquier actor relevante no clasificado ⇒ UNKNOWN-STOP; la ventana puede terminar en STOP, no en cierre (C-07). Evidencia R1 existente: snapshots 2026-11-02 (procesos, boot, scheduler, servicios) + publicación real única y E4 post-write en alcance limitado (STATUS L665–675 aprox.); no prueba exclusividad sostenida ni ausencia permanente de relanzadores. Documental vs ventana autorizada: ningún documento adicional cierra E2/E3; solo una ventana R1 read-only ligada a SHA/target, autorizada por el propietario, con registro contra L656–658. No repetir censo genérico ni bootstrap (protocolo de no repetición).

---

## Tabla de discrepancias (D/E/F)

| # | Afirmación previa | Veredicto | Ref. |
|---|---|---|---|
| 1 | P05-C ratificada ⇒ P05 avanzado/cerrable | REFUTADA como cierre; política ≠ enforcement ≠ PASS | D-1 |
| 2 | Dependencias duras P05←O7/P09, O8/E2/E3 (Closure 02) | REFUTADA en dureza; condicionales (B6) / de claim | D-7 |
| 3 | «Al menos en el mismo proceso BLOCKED se respeta» | REFUTADA sin salvedad: clave por grafía de ruta | D-5 |
| 4 | Residuo lock sin owner = stale-recovery alcanzable | REFUTADA: bucle a deadline, nunca stale | D-6 |
| 5 | P09 entero consecuencia de P05/P07-C/P08 | REFUTADA en alcance; solo el enforcement | E-2 |
| 6 | «npm test 14/14» en #4642 | REFUTADA; 14/14 = suite assistant-cli-decoupling | E-4 |
| 7 | RAW-2(a)/(b) subdivisión canónica | REFUTADA en procedencia; taxonomía Snow | E-5 |
| 8 | Fail-open RAW-2(b) expone el launcher | REFUTADA en ese alcance; launcher usa strict, API no | E-6 |
| 9 | FB-02 cerrado ⇒ separación init/append resuelta | REFUTADA; FB-02 = Continuity, divergencia = Chronicle | F-1 |
| 10 | Path físico = condición de cierre P08 ratificada | NO DEMOSTRADA; paquete de decisión pendiente | F-1 |
| 11 | O8 exige fingerprint+fsync (criterio fijado) | REFUTADA como fijado; dos lecturas, fsync = B5 | F-4 |
| 12 | E2/E3 sin definición/criterio | REFUTADA; STATUS L640–660, falta ventana | F-6 |
| 13 | B3 «AUSENTE» (misión nocturna) | REFUTADA ya por auditoría; residuo parcial, garantía no | F-3 |
| 14 | Pre-read enforced / cobertura P09 demostrada | REFUTADA; NOT ENFORCED, guard con huecos | E-2/E-3 |

## UNKNOWNs que quedan (D/E/F)

- Checklist único P05: capas que mandan (O1–O9 / E1–E9 / B1–B6), alcance de «durable» (crash vs power-loss), actores, paridad Continuity/Chronicle, severidad normativa de O2 cuando PID+edad solo clasifica el error (D-4).
- Si grafías alternas del mismo store ocurren en callers reales (D-5) y si el lock stale-reclaim de simulate puede alcanzar un store protegido por alias (E-6): dependen de P09/alias, no resolubles en estos archivos.
- Adjudicación RAW-2(b) (defecto vs contrato) con la distinción launcher/API (E-6); alcance O7 sobre `main`/Actions; estado remoto actual de `main`, PR #110/#111 y del run #4642 contra Actions; mapeo STEP 3C.
- Alcance del claim no-bypass frente a alias/`?.`/escape Unicode (E-3) — decisión del propietario/NEXO.
- P08: excepciones de «operación normal», path físico como condición sí/no, secuencia vs P05/P07, procedencia reforzada de la ratificación.
- O8: criterio singular (fingerprint solo vs +durabilidad); O9b: registro durable completo vs separado+oráculo.
- E2/E3: estado actual de actores/boot/scheduler/servicios en R1; solo ventana autorizada lo resuelve, y puede terminar en UNKNOWN-STOP.
- U2 (rama active-closure divergente) sigue UNKNOWN-STOP: ninguna conclusión de esa rama se cita aquí como vigente.

**Estado final D/E/F:** D — P05 OPEN, P05-C política ratificada, enforcement contradicho en O4/O5/O2 y con dos huecos nuevos (D-5, D-6). E — P09 OPEN/UNKNOWN, pre-read NOT ENFORCED, O7 UNKNOWN/OPEN en conjunción; RAW-1/RAW-2 solo en alcance launcher/test #4642 documental. F — P08 RATIFIED/IMPLEMENTATION PENDING con divergencia Chronicle verificada y dos asimetrías nuevas (F-2); O8 UNKNOWN, O9 PARTIAL, E2/E3 PARTIAL a la espera de ventana R1 autorizada. M0 INCOMPLETE; ningún PASS nuevo; `authorization: NOT_EVALUATED`.
