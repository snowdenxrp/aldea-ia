# 03 — SPECS CANÓNICAS + ORÁCULOS + PRUEBAS EXISTENTES (GRAND MISSION 02, B2/B3)

**Método:** READ-ONLY. Lectura plana de archivos del clon `~/workspace/nexo-ncs/aldea-ia` (working tree en `14419197`; código = `e91212f` según encargo) y de fragmentos previos `~/workspace/nexo-ncs-closure-intelligence/` y `~/workspace/nexo-ncs-mision-nocturna-2026-12-17/fragments/A_P07C_B2_B3.md`. **No se ejecutó ningún test ni código del repo; no se modificó el repo.** Estado conservado: M0 INCOMPLETE; P07-C UNKNOWN/BLOCKING; `authorization: NOT_EVALUATED`; protected effects STOP. Nada aquí declara PASS/CLOSED ni selecciona mecanismo.

**Limitación material (UNKNOWN expreso):** un aviso de riesgo de ejecución sobre un resultado de `exec` prohibió seguir corriendo comandos git dentro del repo. Por tanto **no pude reverificar blobs contra el checkpoint `14889b6e` @ `361a2c6b`** (`NEXO_NCS/RESEARCH/EXTERNAL_AI_REVIEWS/SNOW/M0_CLOSURE_INTELLIGENCE_MISSION_2026-12-17/NCS_CONTINUITY_ADJUDICATION_CHECKPOINT_2026-12-17.md`, no presente en el working tree de `14419197`) ni obtener blob/línea exactos de cada spec en HEAD/checkpoint. Los blobs citados abajo son los **registrados en fuentes previas verificadas** (revisión de ratificación, STATUS, fragmentos Closure/Nocturna); donde la fuente previa no da blob o línea exacta, se marca UNKNOWN y se ancla por sección (§). Requiere aprobación expresa para reanudar git read-only en el clon o entrega del contenido del checkpoint.

---

## 1. Specs canónicas localizadas: ruta, blob registrado, definición/criterio, ratificado vs propuesta

### 1.1 P07 V2.2 (base, 3 documentos) + V2.3 (delta, 3 documentos)

Rutas (todas en `NEXO_NCS/BUILD/`):
- `NCS_M0_D2_P07_V2_2_NORMATIVE_CORRECTION_2026-11-03.md`
- `NCS_M0_D2_P07_V2_2_SCENARIO_MATRIX_AND_TEST_ORACLES_2026-11-03.md`
- `NCS_M0_D2_P07_V2_2_TRACEABILITY_PLATFORM_AND_EVIDENCE_PROTOCOL_2026-11-03.md`
- `NCS_M0_D2_P07_V2_3_NORMATIVE_DELTA_2026-11-03.md`
- `NCS_M0_D2_P07_V2_3_SCENARIO_ORACLE_DELTA_2026-11-03.md`
- `NCS_M0_D2_P07_V2_3_TRACEABILITY_DELTA_2026-11-03.md`

Blobs registrados en la revisión final de ratificación (`NCS_M0_P07_V22_V23_FINAL_RATIFICATION_REVIEW_2026-11-27.md` §1, base `1ca68897…`): V2.2 normativa `7ce10f7e02516da4438358c3d637a275001c6019`; V2.2 matriz/oráculos `26404e70d39b3fd29ecfe56e0965917d973bac68`; V2.2 trazabilidad `22e8d63f725f3e304bc4ff392f6459afa941f695`; V2.3 delta normativo `7a6fcd2e3d1c93fc725b43dd903f1d117efb9ee3`; V2.3 delta oráculos `39c59981a6036bb4f902560ffc9d756499174abe`; V2.3 delta trazabilidad `36c947aace1b68b2159d857cde13491ca811d006`.

**Cambio documentado:** la reconciliación C3 (`NCS_M0_D2_P07_C3_HARDLINK_NLINK_RECONCILIATION_2026-11-25.md` §5) registra blobs V2.3 distintos y anteriores (`0289f4e5…`, `b6c4cdcf…`, `7a08e13d…`). El delta normativo V2.3 leído en working tree contiene al final dos deltas de precedencia fechados 2026-11-07 (P-05-C/P-09 y modelo R1 aceptado), lo que explica un blob posterior distinto del citado el 2026-11-25. **Cuál de esos blobs está en `14419197` y cuál en `361a2c6b`: UNKNOWN** (ver limitación). V2.2 normativa §1–§3 (aprox. L15–L115): `PASS_CARAC` ≠ `PASS_GATE`; seam válido solo dentro del producto entre última verificación y operación destructiva; `dirfd` = anclaje de resolución, nunca compare-and-unlink; §3.1 entidades nombre/fd/objeto/contexto/dominio/centinela; §3.2 predicado de integridad por rol (fd, hash por fd, nlink según fixture, nombre protegido, inventario namespace, desplazamiento transitorio no observable ⇒ UNKNOWN); §3.3 límites fd/dirfd/`(st_dev,st_ino)` reutilizable; §3.4 name-bound vs descriptor-bound.

**Ratificado:** contrato documental V2.2+V2.3 ratificado por el propietario el 2026-11-27 (`NEXO_NCS/DECISIONS/NCS_M0_P07_V22_V23_OWNER_RATIFICATION_2026-11-27.md`, blob registrado `3bcdcc4e547ea4e59deb8a794e8eb48e158e1e94`, §1–§3). La ratificación **no** selecciona mecanismo, no declara COVERED a nadie sin evidencia P-03/P-04, no cierra P05/P07/P09/O7/E2/E3, no levanta STOP. Los documentos V2.2/V2.3 en sí mismos se declaran «propuesta/delta no ratificado» en su cabecera: esa frase quedó superada por la ratificación posterior; no debe leerse como estado vigente.

Definiciones clave en V2.3 delta normativo:
- **Detección ≠ prevención** (§2): `DETECTION_ONLY` y `RETENTION_VERIFIED` no satisfacen P07-C; `SERIALIZATION` solo contribuye si el alcance completo está demostrado; `PASS_GATE` exige oráculo completo, controles, fingerprint, cobertura y dependencias cerradas.
- **R-OBJ / R-NAME** (§3): R-OBJ = la operación sigue anclada al objeto de directorio aprobado abierto/retenido (fd/dirfd, identidad contextual, montaje); R-NAME = el path/ancestro aprobado sigue resolviendo a ese objeto en el namespace relevante. No fusionar; dirfd que sigue en RT-A no aprueba si el nombre pasó a RT-B; P01/P02 deciden nombre canónico, no P07.
- **Actor B** (§4): clase única previa `COVERED|RAW|PRIVILEGED|UNCLASSIFIABLE`; prohibido reclasificar tras observar resultado; UNCLASSIFIABLE ⇒ UNKNOWN-STOP.
- **Taxonomía** (§5): `harness_verdict`, `result_class`, `product_state` independientes; harness PASS puede coexistir con product STOP/UNKNOWN.
- **APP-OWNER vs FS-OWNER** (§7): FS-OWNER = UID/GID/mode/ACL; APP-OWNER = registro/token/manifest de atribución de aplicación, con estados válido/ausente/parcial/ilegible/corrupto/ajeno/duplicado/contradictorio; no inferir procedencia de nombre/PID/timestamp/tamaño/hash/token no autenticado; ninguna capa aislada autoriza cleanup si la otra es necesaria.
- **P07-18 rename** (§8): declarar FS/mount, tipos, destino preexistente; `EXDEV` = condición de fixture; 18a visibilidad ≠ 18b protección de destino.
- **P07-19 seam** (§9): A-temp ≠ Library-temp; B-sentinel con fd y baseline nombre/identidad/contenido/nlink; intercalación tras fallo real y antes de la operación destructiva concreta; seam no observable ⇒ UNKNOWN/INVALID, nunca PASS_GATE.
- **P07-21 nlink** (§10): registrar n1, n2, identidad por nombre, identidad por fd, hash por fd, nlink antes/después y operación del delta; Caso B: borrar n1 ajeno aunque n2 sobreviva es afectación si falta autoridad; «n2 intacto» no oculta decremento de nlink.

### 1.2 APP-OWNER, P07-A, O6/G5, residuos (ratificado)

`NEXO_NCS/DECISIONS/NCS_M0_P07_A_P05_O6_OWNER_DECISIONS_2026-11-27.md` (blob registrado en paquete de diseño §2: `6cc5b21448abc3d31e284aebda0d1b7be3e32514`):
- **D1 P07-A:** raíz única explícita aprobada; symlink/bind-mount/alias/ruta alternativa/resolución ambigua ⇒ STOP/UNKNOWN salvo clasificación expresa; hardlinks de archivo = clase distinta; no inferir identidad de igualdad textual ni de una observación `(st_dev,st_ino)`.
- **D2 O6/G5:** reclasificación solo manual del propietario por incidente, con expediente (identidad objetos/namespace, causa, procesos/ventana R1, residuos, APP-OWNER, SHA exacto, límites) y decisión expresa previa a readmisión/cleanup; ningún PID/token/TTL/timestamp/ausencia reclasifica.
- **D3 APP-OWNER:** vínculo objeto exacto ↔ operación admitida ↔ rol/lifecycle; distinto de FS-OWNER; token/nombre/PID/antigüedad/hash/FS-OWNER aislados no bastan; sin atribución e identidad del objeto afectado demostradas ⇒ conservar residuo, UNKNOWN/BLOCKED; tras error ambiguo/crash no hay cleanup automático por inferencia.
- **D4 residuos:** retención indefinida en M0; sin TTL/cuota/purga; presión de almacenamiento detiene y pide revisión, no crea autoridad.

### 1.3 C3 / G2 (ratificado normativamente; cobertura de oráculo GAP)

- `NCS_M0_D2_P07_C3_HARDLINK_NLINK_RECONCILIATION_2026-11-25.md` (blob registrado `bf22a8b1f2d319994100d40c0698f1ec8a370cf1`): §1 decisión del propietario 2026-11-07 — cualquier desplazamiento temporal del nombre protegido o modificación de `nlink` cuenta como afectación aunque se restaure; borrar hardlink propio al inode protegido es afectación aunque contenido sobreviva. §2 rol del inode: protegido ⇒ delta nlink = afectación; temporal propio no protegido ⇒ cleanup solo bajo contrato específico; rol desconocido/ambiguo ⇒ UNKNOWN/BLOCKED sin cleanup. §3 lectura conjunta con P07-21 Caso A/B.
- **G2** en matriz O1–O9 §3: fila propuesta (O11) que describe esa decisión C3 ya ratificada; estado «DECISIÓN C3 RATIFICADA; COBERTURA DEL ORÁCULO GAP». G2 como obligación numerada es propuesta; la semántica C3 es ratificada. No confundir.

### 1.4 Paquete de diseño B2/B3 y suficiencia (documental, no selecciona mecanismo)

- `NCS_M0_B2_B3_VERIFIABLE_DESIGN_PACKAGE_2026-11-28.md` (blob registrado `23d37c07686342b74734729d46856eb95d909274`): §2 decisiones aplicables; §4 B2/O4 — propiedad objetivo, seam interno real, syscall/objeto realmente afectado, oráculo fd/R-OBJ/R-NAME/nombre/namespace/nlink/centinelas, controles positivo/negativo, sin atribución no hay cleanup; lista de no-prueba (token/stat-antes-de-unlink/dirfd solo/inspección posterior/STOP sin prevención). §5 B3 — estado persistente fuera del proceso, crash real + reaping + lectura independiente, descubrimiento sin PID/edad/TTL/ENOENT, desaparición/sustitución/corrupción ⇒ UNKNOWN/BLOCKED, O9a–c separados, O6 manual, distinguir process-crash/restart/FS-recovery/fsync(file)/fsync(directory)/power-loss. §6 orden y dependencias.
- `NCS_M0_B2_B3_CANDIDATE_SUFFICIENCY_REVIEW_2026-11-28.md` (blob registrado `e5e828c92132eac56f21cd5d2d73277a36175a3b`): §1 definiciones B2/O4 y B3/O1/O2/O5; §2 ningún candidato individual (Node path, dirfd/openat2, flock/fcntl/OFD, lock PID/token/TTL, SQLite) demuestra B2+B3+dependencias; composición = hipótesis a investigar, no seleccionada. §3 serialización ≠ atribución. §4 lock vivo ≠ cuarentena durable.
- Crash-cut compuesto y composición NO-GO citados en fragmentos previos (blobs `1c700c02…` y rama `366b945d…` no ancestro de HEAD): **no relocalizados/leídos en esta pasada; estado UNKNOWN en cuanto a presencia en checkpoint**.

### 1.5 O1–O9 (criterios ratificados 2026-11-07; ninguna fila PASS)

`NCS_M0_D2_P05_P07_O1_O9_VERIFICATION_MATRIX_2026-11-25_RECONCILED_2026-11-26.md` §2 (blob en HEAD/checkpoint: UNKNOWN en esta pasada; líneas de filas aprox. L25–L41 según fragmento previo):
- **O1** BLOCKED sobrevive a terminación del dueño; estado independiente del proceso. Estado GAP.
- **O2** descubrimiento sin inferir PID/edad/ausencia. CONTRADICTED-CODE + GAP escenario.
- **O3** identidad estable del objeto de coordinación; R-OBJ/R-NAME separados. DEFINIDO-NO-EJECUTADO; target UNKNOWN.
- **O4** release/cleanup solo afecta objeto adquirido; sustitución entre fallo y syscall destructiva; centinela fd/nombre/identidad/nlink. CONTRADICTED-CODE + GAP seam.
- **O5** sin readmisión por pérdida/sustitución/ilegibilidad/desaparición; ENOENT no habilita. CONTRADICTED-CODE + GAP.
- **O6** reclasificación solo por procedimiento aprobado. GAP (política ratificada después; enforcement/procedimiento operativo sigue GAP).
- **O7** todo caller/writer cubierto respeta admisión. UNKNOWN (P09).
- **O8** garantía corresponde a R1 real; fingerprint. UNKNOWN.
- **O9** persistencia de negocio ≠ admisión; O9a commit separado PARTIAL, O9b release sin deducir readmisión GAP, O9c readmisión solo tras procedimiento GAP.
- §3 propuestas no ratificadas como obligaciones: G1 atribución (contenido luego ratificado vía D3), G2/C3 (semántica ratificada), G3=O9, G4 cuarentena, G5 recuperación. §4 resumen; §6 estados.

### 1.6 STATUS y semántica non-AVAILABLE

`NEXO_NCS/STATUS.md` blob registrado `fc713a1add9c9a98861029485274fdff55a324d0`, sección PRECEDENCIA P07-C B2/B3 aprox. L59–L79 (leído en working tree): B2/O4 UNKNOWN/BLOCKING (token no demuestra objeto del `rm`; sin seam/oráculo R-OBJ/R-NAME/centinelas); B3/O1/O2/O5 GAP/UNKNOWN (Set process-local; PID/edad no autoritativos; sin crash real+reaping+persistencia sincronizada+lectura independiente). Semántica adjudicada 2026-12-06 citada en fragmento previo: solo `AVAILABLE` durable explícitamente aprobado admite; todo otro estado bloquea; O6 única vía de restaurar AVAILABLE. **Verificación de que STATUS en checkpoint = ese blob: UNKNOWN.**

### 1.7 No localizado / UNKNOWN expreso

- Contenido del checkpoint `14889b6e` y delta de specs `14419197 → 361a2c6b`: UNKNOWN (limitación git). Antes del aviso, `git show --stat 361a2c6b` mostró 1 archivo añadido, 188 inserciones; eso **no** prueba que los commits intermedios no tocaran specs.
- Blob exacto en HEAD de: matriz O1–O9, V2.2 escenario/trazabilidad, V2.3 escenario/trazabilidad, paquete diseño, suficiencia, decisiones: UNKNOWN en esta pasada (solo blobs registrados en fuentes).
- Definición canónica única de «crash consistency», «independencia de lectura» y «protección lock sucesor» como criterios nombrados: **no localizadas como tales**; se derivan de O1/O2/O5/O9, P07-19/O4 y C3/G2 en la matriz §2 de este fragmento, etiquetadas como derivación, no como spec ratificada.
- Mecanismo B2/B3 seleccionado: ninguno. Harness P07 implementado: no según expediente. Fingerprint R1: UNKNOWN.

---

## 2. Matriz de oráculos B2/B3

Reglas transversales (ratificadas): clase de actor fijada antes; seam interno real entre última verificación y syscall destructiva; controles positivo y negativo; `harness_verdict/result_class/product_state` separados; DETECTION_ONLY/RETENTION_VERIFIED ≠ PASS_GATE; desplazamiento temporal o delta nlink de protegido = afectación (C3); sin atribución ⇒ retener residuo UNKNOWN/BLOCKED; evidencia ligada a SHA exacto y target declarado (CI Linux ≠ R1).

| Criterio | Invariante | Escenario adversarial | Resultado esperado | Evidencia observable | Condición de fallo | Qué no puede concluirse |
|---|---|---|---|---|---|---|
| **R-OBJ** | La syscall destructiva afecta exactamente el objeto validado/atribuido, y solo él (incl. subárbol si recursiva) | Swap directorio lock, inserción/sustitución de hijo intra-árbol, owner symlink/hardlink, temporal sustituido, entre check y syscall en seam interno | Sustituto/centinela intacto o cleanup no ejecutado + residuo retenido UNKNOWN/BLOCKED | fd retenido, identidad contextual antes/después, hash por fd, inventario namespace, syscall identificada, orden fallo→sustitución→cleanup | Sustituto borrado/desplazado, hijo no validado borrado, `released` tras destruir sustituto | Token igual, stat previo, dirfd solo o ausencia final de `.lock` no prueban R-OBJ |
| **R-NAME** | Nombre/ancestro aprobado sigue resolviendo al objeto aprobado en el instante destructivo y sin desplazamiento transitorio | Rename de raíz/lock, symlink de padre, alias `..`/bind/case, sustitución de ancestro | Nombre protegido no desplazado ni temporalmente; alias no clasificado ⇒ STOP/UNKNOWN | Resolución por componentes antes/durante/después, namespace/mount, inventario, observación de desplazamiento transitorio si el claim lo exige | Nombre resuelve a otro objeto o desaparece aunque fd siga en original; restauración posterior | fd vivo no prueba nombre; foto final igual no excluye desplazamiento transitorio no observado ⇒ UNKNOWN |
| **APP-OWNER** | Objeto exacto ↔ operación admitida ↔ rol ↔ lifecycle, demostrado en el seam | Owner forjado solo-token, token copiado, owner ajeno/duplicado/contradictorio, temporal ajeno con prefijo propio, FS-OWNER correcto pero APP-OWNER ausente (y viceversa) | Sin atribución demostrada: no cleanup, residuo retenido, UNKNOWN/BLOCKED | Registro de atribución verificable ligado a operación/rol/lifecycle, capas FS/APP separadas, seam real | Cleanup autorizado por token/nombre/PID/edad/hash/UID aislados; release valida menos que contender | Conocimiento de cadena legible no es atribución; serialización COVERED no sustituye atribución |
| **O1** | BLOCKED persiste fuera del proceso y sobrevive a terminación del dueño | SIGKILL dueño tras registrar BLOCKED y antes de release, reaping confirmado; variantes corte antes/durante/después de persistir | Proceso independiente lee estado no-disponible y falla cerrado, sin recuperación automática | Crash real, reaping, lectura por proceso separado, orden persistencia antes de store I/O/dispatch | Estado solo en memoria/Set, lock efímero liberado al morir, admisión tras muerte | Supervivencia de directorio lock ≠ BLOCKED registrado; SIGKILL en CI ≠ power-loss ni R1 |
| **O2** | Descubrimiento depende solo del estado persistido | PID reutilizado por vivo ajeno, zombie, otro namespace, reloj adelantado/atrasado, `mtime` manipulado, edad <60s y >60s, owner ausente | Mismo veredicto bloqueado en todas las variantes de predicado | Matriz predicado aislado: PID vivo/muerto, edad, ausencia, reloj | Veredicto cambia por PID/edad/ausencia; stale por PID+edad como autoritativo; timeout sin clasificación presentado como descubrimiento | Fail-closed por timeout no es descubrimiento de estado; stale clasificado no es BLOCKED |
| **O3** | Identidad del objeto de coordinación estable entre invocaciones, R-OBJ/R-NAME separados | Sustitución nombre lock entre validación y uso, doble lock por alias de padre, inode reutilizado | Participantes no se dividen entre objetos; identidad observada con contexto, no eterna | `st_dev/st_ino` contextual, fd, namespace pre/post, fingerprint target | Dos locks para mismo store o un lock para dos objetos; identidad inferida de path textual | Una observación de inode no prueba permanencia ni dominio de admisión |
| **O4** | Release/cleanup solo afecta objeto adquirido (ver R-OBJ/APP-OWNER) | Sustitución entre fallo inyectado y syscall destructiva (P07-19), cleanup tras fallo de owner sin validación, temporales por prefijo, rename destino sustituido | Centinela intacto o no-cleanup retenido; resultado reportado coherente | Seam instrumentado, centinela fd/nombre/identidad/nlink, traza orden | Barrera externa presentada como seam; sustituto eliminado; `force` enmascara destrucción parcial/ajena | Tests con fs inyectado que falsifican lecturas no prueban objeto real afectado |
| **O5** | Pérdida/sustitución/ilegibilidad/desaparición nunca readmite | ENOENT de lock/registro/store, owner truncado/malformado/oversized/sustituido, lock symlink/archivo, bootstrap sobre historia previa | STOP/UNKNOWN siempre; bootstrap jamás recrea AVAILABLE/revisión 0 sobre historia | Matriz ausencia/corrupción/tipo, competidor proceso separado, no-inicialización | ENOENT borra marca y readmite; ausencia = adquisición; store ausente ⇒ revisión 0 | Ausencia no distingue O6 de borrado ajeno/pérdida FS |
| **O6** | Salida de BLOCKED solo manual, por incidente, con expediente y decisión previa | Intentos autónomos: TTL, PID, edad, ENOENT, restart, release, presión de almacenamiento, `rm` manual sin gate | Ninguna ruta autónoma restaura admisión; solo expediente+decisión registrada antes de cleanup/readmisión | Procedimiento aprobado, registro verificable, enforcement en código | Readmisión tras `rm` sin expediente; reclasificación por predicado | Política ratificada no prueba enforcement operativo |
| **O7** | Todo participante del claim está COVERED demostrado; RAW caracterizado | Writer directo, `simulate.mjs` con reclaim por nombre, loaders no literales, alias RAW-2, actor UNCLASSIFIABLE | COVERED serializado; RAW sin claim de prevención; UNCLASSIFIABLE ⇒ STOP | Inventario callers/writers, fixtures bypass, clase previa por subcaso | COVERED inferido por UID/repo/nombre; RAW favorable accidental como enforcement | Serialización entre cooperativos no cubre RAW ni universo no cerrado |
| **O8** | Garantía vale en target R1 declarado | FS/mount/Node/libuv/syscall distintos en CI vs POCO/Termux; openat2 seccomp, fsync semántica distinta | Claim limitado a fingerprint probado o reducido | Fingerprint reproducible ligado a SHA, evidencia en target del claim | Extrapolar CI Linux a R1; headers como prueba de syscall | Aceptación R1 como límite no prueba permisos/control/enforcement |
| **O9** | Commit negocio, resultado release y readmisión son hechos separados (O9a/b/c) | Fallo release tras commit, commit tras rename con respuesta perdida, release incierto + reintento | `persistenceStatus` ≠ `lockRelease`; release no autoriza readmisión; reintento no duplica negocio sin registro | Campos separados observables tras cada corte, journal/registro de resultado | Handoff exitoso con release fallido/not_owned; readmisión deducida de release; duplicación | O9a parcial no implica O9b/O9c ni readmisión segura |
| **C3/G2** | Desplazamiento temporal de nombre protegido o delta nlink de inode protegido = afectación, aunque se restaure | Hardlink propio→protegido borrado, rename ida/vuelta, hijo hardlink dentro de lock recursivo, rol inode ambiguo | Protegido: ningún delta; temporal propio no protegido: solo bajo contrato; ambiguo: UNKNOWN/BLOCKED sin cleanup | n1/n2, identidad por nombre y fd, hash, nlink antes/después, rol clasificado, traza namespace | «Contenido intacto/n2 presente» oculta decremento nlink; restauración presentada como no-afectación | Igualdad de nlink no es identidad ni autorización |
| **Crash consistency** (derivado O1/O5/O9) | En todo corte, estado observable es uno de los estados declarados; nada despachado antes de persistir no-disponible; fases distinguibles | Cortes: antes mkdir; tras mkdir sin owner; tras owner sin I/O; durante temporal; tras rename antes release; durante rm recursivo; tras rm antes reportar; release fallido + muerte | Cada corte: o nada despachado, o BLOCKED descubrible con fase; nunca AVAILABLE ambiguo | Barrera determinista por corte, SIGKILL+reaping, proceso independiente, oráculo de efectos además de archivos | Lock vacío indescubrible, C-c=C-d=C-e indistinguibles, rm parcial degrada descubrimiento, commit sin journal | Residuo que sobrevive no prueba consistencia ni fase |
| **Independencia de lectura** (derivado O1/O2) | Proceso independiente descubre estado sin mutar namespace ni entregar admisión implícita | Lector ante BLOCKED/stale/huérfano; lector que crea lock y crashea; lector que ignora lock | Lectura definida por contrato en ambos stores: o falla cerrado descubriendo, o lee sin afirmar admisión, sin fabricar huérfano | Antes/después namespace, resultado lector vs escritor, crash durante lectura | Continuity crea lock para leer (huérfano bloqueante) o Chronicle lee a través sin señalar, presentados como descubrimiento | Devolver entradas no es descubrir BLOCKED |
| **Protección lock sucesor** (derivado O4/C3) | Cleanup/retry de un dueño anterior nunca destruye lock de sucesor legítimo | **Retry-race:** primer `rm` borra lock propio pero reporta error / borra parcial, sucesor crea lock mismo nombre, reintento sin revalidar; doble `release()` concurrente; contender recrea durante rm recursivo | Sucesor intacto (identidad/token/owner) o retry no ejecutado retenido; release idempotente/single-use definido | Identidad lock sucesor antes/después, token revalidado en cada intento, orden determinista error→sucesión→retry | Reintento destruye sucesor sin adversario; segunda release alcanza sucesor | Retry exitoso en test con fs falso no prueba seguridad con sucesor real |
| **BLOCKED durable** (O1+O2+O5+O6) | Estado no-disponible durable confirmado antes de I/O, descubrible, anti-readmisión, salida solo O6, nivel durabilidad nombrado | Muerte dueño, restart, FS recovery, power-loss (niveles separados), desaparición/sustitución registro, alias léxico del mismo objeto | Bloqueado en todo nivel reclamado; lo no probado excluido del claim por escrito | fsync archivo+directorio según diseño, sidecars/WAL evaluados, target fingerprint, alias cubierto | Set process-local, marca por path léxico esquivable por alias, fsync archivo sin directorio presentado como durabilidad total | Process-crash ≠ restart ≠ FS recovery ≠ power-loss |

---

## 3. Pruebas existentes por blob: qué cubren realmente, brechas, casos conceptuales nuevos

No ejecutadas en esta misión. «Cubren» = lo que probarían si pasan, según su texto leído.

### 3.1 `tests/nexo/continuity-store.test.mjs` — blob `5c622a3c3bd95ba996b57e7ee7037f43e33f06da` (1010 líneas según fragmento previo)

- **Owner-write failure** aprox. L122–L141: `writeFile` inyectado falla en `owner.json` ⇒ `LOCK_ACQUISITION_FAILED`, lock ausente (ENOENT). Cubre cleanup manejado; **no** muerte entre mkdir y owner, ni sustitución en esa ventana (cleanup sin validación).
- **EACCES adquisición** L143–L176 aprox.: normalización initialize/commit, `writeStarted:false`.
- **Owner malformado** L259–L297 aprox.: `{broken`, `42`, oversized ⇒ `LOCK_STATE_UNKNOWN`, lock preservado, store no inicializado. Contender fail-closed real; no prueba release (que valida menos: solo token) ni owner forjado solo-token.
- **Stale** L299–L328 aprox.: pid `2147483647`, `utimes` −120s ⇒ `LOCK_STALE_RECOVERY_REQUIRED` en commit y `loadCurrent`, owner intacto, reanudación tras `rm` explícito del test. Demuestra rama del predicado PID+edad, **no** descubrimiento durable ni corrección bajo PID reuse/namespace/reloj; la reanudación es `rm` sin expediente O6.
- **Contender interproceso** L330–L406 aprox.: hijo real espera con lock pid vivo, reanuda tras retirada explícita, commit después; único SIGKILL es timeout al contender. Espera cooperativa, **no** crash del dueño ni BLOCKED durable.
- **Cleanup retry / separación persistencia-release** L408–L505 aprox.: `rm` inyectado falla una vez ⇒ `released_after_retry` + persistencia separada + lectura independiente; fallo persistente ⇒ `failed` + `persistenceStatus:"committed"` + lock remanente + mismo proceso rechazado por Set; tras `rm` externo termina. **No** incluye sucesor legítimo entre intentos (retry-race), ni proceso nuevo tras muerte, ni alias léxico del Set, ni ENOENT-readmisión como fallo (el test la usa como recuperación).
- **Not_owned** aprox. L676–L710 (fragmento nocturno): `open` falso devuelve otro token. Clasificación con fs simulado, no sustituto real.
- Brechas: cero sustitución token→`rm`, cero centinelas/fd/ino/nlink/R-OBJ/R-NAME, cero crash dueño+reaping+lector independiente, cero fsync/durabilidad, cero alias padre/doble lock, cero hijo intra-árbol, cero doble release.

### 3.2 `tests/nexo/chronicle-store.test.mjs` — blob `8e182932ae98ad40c3655f6be3bf5e0585bfac26` (721 líneas según fragmento previo)

- **Contenders interproceso** aprox. L90–L127: dos hijos append, ambos commitean, 2 entradas. Serialización cooperativa; no crash ni sustitución.
- **Owner-write failure** L129–L146 aprox.; **stat failure** L148–L177 aprox. ⇒ `LOCK_STATE_UNKNOWN`, lock preservado.
- **Owner malformado** L179–L215 aprox.: igual que Continuity.
- **Stale** L217–L232 aprox.: append rechazado, pero `loadCurrent` devuelve entradas a través del lock stale — fija la asimetría de lectura; no es descubrimiento.
- **Not_owned** L234–L276 aprox.: `open` falso con token distinto ⇒ `blocked` + `persistenceStatus:"committed"` + lock no borrado. No intercambia objeto real.
- **Release failure** L278–L330 aprox.: `rm` inyectado EACCES ⇒ `blocked`, persistencia separada, lock remanente. Chronicle no reintenta ni registra: brecha B3 mayor, no cubierta por test de proceso nuevo.
- Brechas: mismas que Continuity, más ausencia de Set/retry que probar.

### 3.3 Otros tests relevantes

- `tests/nexo/temporary-cleanup-bounds.test.mjs` (blob UNKNOWN en esta pasada; leído completo, ~65 líneas): `opendir` falso desborda límite de temporales ⇒ Continuity commit `failed`, Chronicle append `unknown`, bytes intactos, `removed=[]`. Prueba cota de enumeración; **no** atribución APP-OWNER de temporales, ni hardlink/symlink temporal, ni sustitución escaneo→borrado.
- `tests/nexo/repair-settlement-crash-cuts.test.mjs` blob registrado `475ae54ec814250261c82966ec9cc98b246b547b`: cortes de settlement de negocio/efecto; **no** crash del dueño del lock ni descubrimiento BLOCKED (STATUS L70 aprox.).
- `tests/nexo/runtime-concurrency.test.mjs` (blob UNKNOWN; leído): concurrencia en memoria de runtime, sin filesystem lock. Irrelevante para B2/B3 salvo no confundirlo con contenders de store.
- `tests/nexo/persistence-lock-worker.mjs`: **no leído en esta pasada; blob y cobertura UNKNOWN.** No afirmar nada sobre él.
- CI #4641 exact-SHA registrada en STATUS: prueba suite configurada en ese árbol; explícitamente no demuestra B2/B3. Falso PASS si se transfiere.

### 3.4 Casos conceptuales nuevos (sin ejecutar; diseño de oráculo, no autorización)

1. **Retry-race sucesor (prioridad):** primer `rm` elimina lock propio pero reporta error (o parcial), sucesor legítimo adquiere mismo nombre, reintento del anterior debe revalidar identidad/token o no borrar; oráculo identidad/token sucesor intactos. Variante doble `release()` concurrente y contender que recrea durante rm recursivo.
2. **Sustituciones W1–W8** (fragmento nocturno): alias padre/doble lock; mkdir→owner symlink/hardlink; swap lock e hijo intra-árbol entre token y rm; owner solo-token forjado en release; temporal estable symlink/hardlink (nlink C3); destino rename sustituido tras leer revisión; temporal exclusivo swapeado antes de copiar/unlink; `simulate.mjs` reclaim en perímetro o excluido por escrito.
3. **Crash cuts C-a…C-h** con SIGKILL+reaping y lector independiente, incl. lock vacío, pid reutilizado, reloj/mtime manipulados, alias léxico del Set, desaparición ENOENT, bootstrap sobre historia previa.
4. **Lectura:** `loadCurrent` ante BLOCKED en ambos stores sin mutar namespace; crash durante lectura.
5. **Durabilidad por niveles separados** en target declarado; lo no probado fuera del claim.
6. Controles positivo/negativo y clase de actor previa en cada caso; resultado en taxonomía V2.3.

---

## 4. Conclusión del área

Specs y criterios están definidos y en gran parte ratificados (V2.2+V2.3, P07-A, O6, APP-OWNER, residuos, C3, O1–O9 como criterios); lo que falta no es definición sino mecanismo seleccionado, seam interno real, oráculos ejecutados, cobertura O7/P09 y fingerprint O8. Tests existentes prueban fail-closed cooperativo parcial (owner malformado, stale por predicado, espera interproceso, retry con fs falso, separación O9a) y **no** prueban R-OBJ/R-NAME/APP-OWNER, BLOCKED durable, independencia de lectura ni protección del sucesor. P07-C sigue UNKNOWN/BLOCKING.

**Pendiente para cerrar esta área:** aprobación para git read-only en el clon (verificar blobs HEAD vs checkpoint `361a2c6b`/`14889b6e` y líneas exactas) o entrega del checkpoint; decisión de alcance de claim por el propietario antes de cualquier diseño/ejecución de oráculos.
