# Área A — B2/B3 y GRAND MISSION 02: refutación adversarial de los informes previos de Snow

**Método:** READ-ONLY, análisis estático. No se ejecutó código ni tests, no se modificó el repo, no se selecciona mecanismo. Objetivo: intentar REFUTAR los informes previos (GRAND MISSION 02 informe + fragmentos 01–03 leídos; fragmento 04 solo vía resumen del informe), contrastando contra código/specs primarios del clon. Los informes previos no se trataron como evidencia.

**Anclas verificadas en esta pasada (git read-only, sin bloqueo):**

| Objeto | Ancla |
|---|---|
| Worktree | `~/workspace/nexo-ncs/aldea-ia` HEAD `14419197c3529cef744705eac3c3dc2615bb3578`; FETCH_HEAD `9e18ec358baa08dfaeb809ebe8061ac871496c3e`; canónico `e91212f4705ceac9842ed0580af80da4542146c6` |
| Código HEAD vs e912 | `git diff HEAD e91212f -- src scripts tests package.json` = vacío. Código idéntico CONFIRMADO por mí, no heredado. HEAD es ancestro de FETCH_HEAD; e912 está en la ascendencia de FETCH_HEAD, no de HEAD |
| Continuity | `src/nexo/core/continuity-store-internal.mjs` blob `129ece5a2cd3d7cbe05e6cdac1dc7be653eb46d7` (580 líneas), idéntico en HEAD/e912/FETCH_HEAD |
| Chronicle | `src/nexo/core/chronicle-store.mjs` blob `59d2fdebbcd6ddfb3bbe9524d8da7f52397b4e3a` (392 líneas) |
| Checkpoint | commit `361a2c6b8131f44668a387bc9a6ea33a29d54194`, checkpoint blob `14889b6ee3f4d66d0f9b4d7b49e7abece890c3` verificado; su árbol NO contiene los specs/código actuales (base divergente, merge-base `d2d2a3ab`) |
| Specs | V2.2 `7ce10f7e…/26404e70…/22e8d63f…`, V2.3 `7a6fcd2e…/39c59981…/36c947aa…`, ratificación `3bcdcc4e…`, decisiones D1–D4 `6cc5b214…`, design package `23d37c07…`: blobs en HEAD = e912 = los registrados en la revisión de ratificación (L18–23) |
| STATUS | HEAD `fc713a1a…` ≠ e912/FETCH_HEAD `b1134e18…`; el delta es append-only al final (L5310+), la sección B2/B3 (L59–79) es idéntica |

**Resumen de la refutación:** el núcleo de Snow sobrevive el ataque (retry sin revalidar, B2 NO DEMOSTRADO, garantía BLOCKED durable no demostrada, P07-C UNKNOWN/BLOCKING). Pero hay **6 refutaciones parciales confirmadas** que debilitan o acotan afirmaciones de Snow: (1) α/β/γ/δ no son cuatro condiciones independientes suficientes — γ sola no manifiesta nada y δ presupone adversario; (2) el claim de actores NO está totalmente sin firmar: el límite R1 está ratificado y excluye al actor activo mismo-UID malicioso que Snow usa como imposibilidad central; (3) «B3 AUSENTE» es literalmente falso — hay residuo durable ante muerte de proceso con fail-closed parcial; lo ausente es la garantía, no todo estado; (4) conteos exagerados: no hay «6 rutas ENOENT que readmiten» ni «solo 1 de 14 causas legitima AVAILABLE»; (5) Chronicle no está en el perímetro protegido ratificado al mismo nivel que Continuity; (6) R-OBJ/R-NAME y APP-OWNER se extienden desde su alcance ratificado (raíz P07-16 / temporales propios) al lock mediante un documento de diseño no ratificado como decisión. Además: la discrepancia UNKNOWN de blobs del fragmento 03 queda RESUELTA, y hay defectos menores que Snow pasó por alto (A-14). Ninguna refutación cierra B2/B3 ni cambia gates.

---

## Hallazgos

### A-01 — Retry race: defecto de diseño (refutación FALLIDA, Snow confirmado)
- **Claim:** el catch sin filtro (L74) dispara un segundo `rm` recursivo por nombre sin releer token ni identidad (fragmento 01 §1.1, informe §7).
- **Classification:** FACT. **Status:** CONFIRMADO contra fuente primaria.
- **Primary source:** `src/nexo/core/continuity-store-internal.mjs` blob `129ece5a…` L67–92; clausura captura solo `lockPath` (L42) y `token` (L53).
- **Evidence:** L68–69 única validación (igualdad de cadena); L71 primer `rm`; L74 catch sin inspección de `firstError.code`; L78 segundo `rm` idéntico sin relectura; L79–83 reporta `released_after_retry` y borra la marca. `readLockOwner` L30–39 colapsa todo error a `null` ⇒ `not_owned` sin borrar (fail-closed parcial real).
- **Counter-evidence intentada:** ¿algún guarda en consumidores? Los wrappers llaman `release()` una vez (L387/L470/L561 aprox. en numeración del fragmento; verificado `finally` único en load/initialize/commit) y la facade de producción no admite `fsModule` (`continuity-store.mjs` blob `4a325311…` L21, L43–48). Eso acota la inyección, no el defecto: el segundo `rm` sigue sin ligadura al objeto validado. Sin guarda de un solo uso en la clausura.
- **What is proven/not proven:** probado el diseño (propiedad del texto); no probada manifestación runtime en R1.
- **Gate impact:** sostiene B2 NO DEMOSTRADO / O4 CONTRADICTED-CODE. Sin cambio.
- **Owner authority:** ninguna decisión nueva; no seleccionar arreglo.
- **No-repeat:** no re-inventariar L67–92 mientras blob = `129ece5a…`.

### A-02 — Condiciones α/β/γ/δ: NO son cuatro vías independientes (refutación PARCIAL confirmada)
- **Claim:** Snow (informe §7): «Exige una condición exacta α/β/γ/δ»; fragmento 01 §1.2 las presenta como condiciones exactas alternativas, «sin adversario en α/β/γ».
- **Classification:** INFERENCE (de Snow) parcialmente refutada. **Status:** PARCIALMENTE REFUTADO.
- **Primary source:** mismo blob L67–92; `scripts/simulate.mjs` blob `ec322cdf…` L9, L53–80.
- **Evidence:** (i) **γ sola no manifiesta nada**: desplanificar a A no libera el nombre; el propio fragmento 01 lo admite («entre la liberación del nombre (por cualquiera de las vías anteriores) y…»), es decir γ es amplificador de α/β, no condición suficiente. Listarla como alternativa «una de» sobrecuenta. (ii) **δ presupone adversario** con escritura en el directorio (sustitución previa), y además colapsa: tras el swap, aún hace falta que el primer `rm` falle y el nombre quede libre para B — es α/β + adversario, no vía propia. (iii) **β vía `simulate.mjs` es más débil de lo implicado**: su path por defecto es `world-state.json` (L9), namespace distinto del store Continuity; compartir namespace exige configuración coincidente de la que no hay evidencia en el repo. Queda β vía limpieza externa/manual, que el código contempla (comentario L49) pero cuya ocurrencia *durante* un release en curso es un evento operativo extraordinario, no flujo cooperativo normal. (iv) **α con `fs` real sigue UNKNOWN** (Snow lo dice bien); con inyección es construible pero la facade lo bloquea en producción.
- **Counter-evidence:** el defecto de diseño (A-01) no depende de α–δ; frente al oráculo ratificado P07-19 (sustitución entre fallo y syscall destructiva, V2.3 §9), la ventana T3 existe aunque su manifestación cooperativa sea remota. La refutación acota la *alcanzabilidad sin adversario*, no el incumplimiento del contrato.
- **What is proven/not proven:** probado que la taxonomía α/β/γ/δ exagera independencia y suficiencia; no probado que la manifestación sea imposible (α UNKNOWN, β manual posible).
- **Gate impact:** ninguno sobre B2 (el contrato exige seam/oráculo, no probabilidad); sí sobre cómo se comunica el riesgo: «destrucción de sucesor sin adversario» debe leerse «bajo limpieza externa concurrente o α no demostrado», no como raza cooperativa ordinaria.
- **Owner authority:** el alcance del claim (¿limpieza externa concurrente dentro del modelo?) es del propietario.
- **No-repeat:** no repetir la taxonomía sin la corrección γ=amplificador, δ=α/β+adversario.

### A-03 — `force:true`, clase 1 y tests que no discriminan (refutación FALLIDA)
- **Claim:** la mera ausencia no rechaza el primer `rm` con `force:true`; un `EACCES` sin efecto con B cooperativo no crea sucesor; los tests de retry inyectan exactamente esa clase y asertan ausencia final (fragmento 01 §1.1.3, §1.6; fragmento 03 §3.1).
- **Classification:** FACT (código/tests) + INFERENCE (semántica Node). **Status:** CONFIRMADO.
- **Primary source:** blob `129ece5a…` L71/L78; `tests/nexo/continuity-store.test.mjs` blob `5c622a3c…` L408–505 (leído: `rm` inyectado lanza `EACCES` sin efecto, L413–422; aserciones de ausencia L436–440/L462–466; fallo persistente L468–501 con `rm` externo del propio test como «recuperación»).
- **Evidence:** el oráculo de los tests (ausencia final del nombre) no distingue «borró lo suyo» de «borró al sucesor». El único SIGKILL (L397) es watchdog del contender, no muerte del poseedor.
- **Counter-evidence intentada:** ¿algún otro test introduce sucesor/centinela? Grep en ambos tests: sin centinelas, sin dev/ino/nlink, sin sucesor entre intentos. No.
- **What is proven/not proven:** probado que la suite actual no puede detectar la raza; no probado nada sobre runtime R1 (tests no ejecutados aquí).
- **Gate impact:** sostiene «sin oráculo discriminante». Sin cambio.
- **Owner authority:** autorizar oráculo nuevo es decisión separada.
- **No-repeat:** no re-leer L408–505 mientras blob = `5c622a3c…`.

### A-04 — B2 NO DEMOSTRADO (refutación FALLIDA en el veredicto; garantías parciales reales, una no registrada por Snow)
- **Claim:** identidad de ruta re-resuelta en cada syscall, sin identidad de objeto; conjunto destruido ≠ validado (informe §5, fragmento 01 §2).
- **Classification:** FACT/INFERENCE. **Status:** CONFIRMADO el veredicto.
- **Primary source:** blobs `129ece5a…`/`59d2fdeb…`; grep propio en `src/nexo`+`scripts/simulate.mjs`: sin `fsync`/`datasync`/`flock`/`openat`/`O_NOFOLLOW`/`nlink`/`.ino` (solo comentarios de no-claim C L323, H L202); `lstat`/`realpath` solo en preflight bootstrap.
- **Evidence:** todo opera por path (mkdir/writeFile/open/stat/rm/rename/unlink/access); temporales por prefijo borrados por nombre tras escaneo (C L173–201, H L152–180); temporal estable compartido truncable (C L208–214, H L187–193).
- **Counter-evidence (garantías que sí existen y Snow lista como parciales):** mkdir atómico, token-difiere ⇒ no borra, stale fail-closed sin auto-reclaim en stores (C L136–140, H L127–132, con comentario explícito del riesgo check-then-rm), `COPYFILE_EXCL` en destino inicial (C L282), preflight anti-symlink de raíz bootstrap, owner acotado por bytes, commit condicional por revisión con read-after-error (C L524–557 aprox.), separación persistencia/release en el reporte. **Una que Snow no registra:** idempotencia Chronicle por `operationKey` (`already_present`, H L324–328) — un reintento tras resultado perdido no duplica la entrada; es garantía O9 parcial más fuerte de lo que el informe §9 sugiere, aunque no crea registro durable de resultado ni readmisión segura.
- **What is proven/not proven:** probado NO DEMOSTRADO B2 contra el criterio del design package §4; no probado que alguna garantía parcial componga B2 (no lo hace: ninguna liga objeto afectado).
- **Gate impact:** P07-C UNKNOWN/BLOCKING se mantiene.
- **Owner authority:** claim y mecanismo, del propietario; ninguno seleccionado aquí.
- **No-repeat:** no repetir grep de primitivas sobre estos blobs.

### A-05 — R-OBJ vs R-NAME: alcance ratificado ≠ alcance aplicado por Snow (refutación PARCIAL)
- **Claim:** Snow aplica R-OBJ/R-NAME a cada objeto (lock, store, temporales) como claims separados exigibles (fragmento 01 §2.1–2.2, fragmento 03 §2).
- **Classification:** RATIFIED DECISION (alcance original) vs INFERENCE (extensión). **Status:** PARCIALMENTE REFUTADO el alcance, no la distinción.
- **Primary source:** V2.3 delta normativo blob `7a6fcd2e…` §3 (L48–64): R-OBJ/R-NAME se definen para **identidad de raíz** en escenarios P07-16 («objeto de directorio aprobado», RT-A/RT-B), y «para cada subcaso P07-16, el oráculo indicará cuál de ambos claims se exige». Design package blob `23d37c07…` §4 extiende el oráculo a release/cleanup en general.
- **Evidence:** la ratificación V2.2+V2.3 (blob `3bcdcc4e…`) ratifica el contrato documental; el design package es «diseño técnico documental» sin ratificación de propietario registrada en su texto. La extensión raíz→lock es razonable pero su autoridad es documental-derivada, no decisión ratificada con ese alcance.
- **Counter-evidence:** D3 (blob `6cc5b214…`) sí exige «identidad del objeto realmente afectado» para cleanup en general, lo que cubre gran parte de la extensión sin necesidad de R-OBJ/R-NAME nominales.
- **What is proven/not proven:** probada la diferencia de alcance/autoridad; no probado que el propietario exija R-OBJ+R-NAME simultáneos para el lock (el propio V2.3 dice que el oráculo declara cuál).
- **Gate impact:** la matriz de oráculos de Snow (fragmento 03 §2) debe etiquetar qué filas son ratificadas y cuáles derivadas; no cambia el veredicto B2.
- **Owner authority:** fijar qué claim (R-OBJ, R-NAME o ambos) exige cada seam es del propietario/contrato, no inferencia.
- **No-repeat:** no citar R-OBJ/R-NAME sin su alcance P07-16 original.

### A-06 — APP-OWNER: D3 nace para temporales propios (refutación PARCIAL de alcance)
- **Claim:** APP-OWNER como atribución estricta objeto↔operación↔rol↔lifecycle aplicable a todo cleanup/release (fragmento 01 §2.1, informe §5).
- **Classification:** RATIFIED DECISION con alcance titulado menor. **Status:** PARCIALMENTE REFUTADO el alcance literal.
- **Primary source:** decisiones blob `6cc5b214…` D3 (L39–47), título: «APP-OWNER para cleanup de temporales propios»; texto: vínculo objeto exacto↔operación admitida↔rol/lifecycle, token/nombre/PID/antigüedad/hash/FS-OWNER aislados no bastan, sin atribución retener residuo UNKNOWN/BLOCKED. V2.3 §7 (L139–152): APP-OWNER vs FS-OWNER, no inferir procedencia de token no autenticado.
- **Evidence:** el cuerpo de D3 es general («cleanup», «tras error ambiguo, terminación o crash, no se autoriza cleanup automático por inferencia»); el título acota a temporales. El design package §4 lo generaliza a release/cleanup.
- **Counter-evidence:** leer D3 solo para temporales dejaría el release del lock sin regla de atribución, contra el espíritu de D2/D4 y del design package; la generalización de Snow es defendible como inferencia, pero debe etiquetarse INFERENCE, no RATIFIED con ese alcance.
- **What is proven/not proven:** probado el núcleo ratificado; la extensión a release del lock es inferencia fuerte, no texto ratificado literal.
- **Gate impact:** ninguno práctico (el código incumple incluso la versión acotada: temporales por prefijo sin atribución).
- **Owner authority:** confirmar alcance de D3 si se quiere cerrar la ambigüedad documental.
- **No-repeat:** citar D3 con título y cuerpo, no solo la paráfrasis.

### A-07 — C3/G2: ratificado, pero condicionado al rol del inode (Snow a veces lo aplica sin la condición)
- **Claim:** desplazamiento temporal de nombre protegido o delta de `nlink` = afectación aunque se restaure (informe §5/§7, fragmento 01 §1.3 T2, §1.4.6).
- **Classification:** RATIFIED DECISION (2026-11-07, reconciliada 2026-11-25). **Status:** CONFIRMADO con condición que Snow omite en algunos pasajes.
- **Primary source:** `NCS_M0_D2_P07_C3_HARDLINK_NLINK_RECONCILIATION_2026-11-25.md` blob `bf22a8b1…` §1–§2: la regla aplica «cuando el inode está dentro del rol/alcance del objeto protegido»; temporal propio no protegido puede caracterizarse; rol desconocido ⇒ UNKNOWN/BLOCKED sin cleanup. V2.3 §10/P07-21 en el mismo sentido.
- **Evidence:** Snow fragmento 01 §1.4.6 dice «si el subárbol destruido contiene un hardlink a un inode protegido… afectación» (correcto, con condición); pero §2.3 y la matriz tienden a tratar todo hijo hardlink como afectación C3 sin clasificar rol. Además, insertar un hijo en el lock ajeno exige escritura en ese directorio: bajo el modelo R1 ratificado (A-11), el actor malicioso mismo-UID está excluido; el escenario C3 intra-lock es de oráculo con actor B declarado, no de flujo cooperativo.
- **Counter-evidence:** el código nunca lee `nlink`, así que tampoco puede demostrar la condición «rol no protegido»: por la propia regla, rol no establecido ⇒ no cleanup. El incumplimiento se sostiene por la vía UNKNOWN, no por afectación demostrada.
- **What is proven/not proven:** probada la regla y su condición; no probada afectación C3 real alguna (ningún inode protegido identificado en un lock real).
- **Gate impact:** G2 sigue «semántica ratificada, cobertura de oráculo GAP» (fragmento 03 §1.3, correcto).
- **Owner authority:** ninguna nueva; C3 no está pendiente de decisión.
- **No-repeat:** no reabrir C3 como decisión; solo como cobertura de oráculo.

### A-08 — O6/G5 y D4: política ratificada, enforcement ausente; D4 no cubre el lock vivo del sucesor
- **Claim:** Snow: destruir el lock de B contradice D4 (retención indefinida) y D2/O6 (fragmento 01 §1.4.4); readmisión por ausencia viola O6 (fragmento 02 §1.4).
- **Classification:** RATIFIED DECISION (D2/D4) + INFERENCE (aplicación). **Status:** CONFIRMADO en O6; PARCIALMENTE REFUTADO en D4.
- **Primary source:** decisiones blob `6cc5b214…` D2 (L29–38: ningún PID/token/TTL/timestamp/ausencia reclasifica; expediente + decisión expresa previa) y D4 (L48–55: «los residuos **ambiguos** se retienen indefinidamente», sin TTL/purga).
- **Evidence:** el código readmite por ausencia (C L43–51 con comentario que presume limpieza externa; adquisición normal sin registro) sin expediente ni gate: contradicción O6 demostrada por inspección. Pero el lock vivo de un sucesor legítimo no es un «residuo ambiguo» en el sentido de D4; invocarlo estira D4. La violación correcta es O4/APP-OWNER/O6, no D4.
- **Counter-evidence:** si el lock de B quedara huérfano tras la raza, entonces sí sería residuo bajo D4; pero en el instante de la destrucción es objeto vivo atribuido a B.
- **What is proven/not proven:** probada ausencia de enforcement O6 en código; no probado procedimiento O6 operativo alguno (UNKNOWN, Snow correcto).
- **Gate impact:** O6 GAP se mantiene; corregir la cita D4→O4/O6 en la cadena del retry.
- **Owner authority:** procedimiento O6 operativo es del propietario.
- **No-repeat:** no citar D4 para objetos vivos atribuidos.

### A-09 — B3 «AUSENTE»: literalmente falso; garantía BLOCKED durable no demostrada (refutación PARCIAL)
- **Claim:** «B3 AUSENTE» (informe §1, §6; fragmento 02 veredicto «NO DEMOSTRADO / AUSENTE»).
- **Classification:** INFERENCE con etiqueta exagerada. **Status:** PARCIALMENTE REFUTADO (etiqueta), CONFIRMADO (garantía).
- **Primary source:** blobs `129ece5a…`/`59d2fdeb…`; design package §5 (propiedad objetivo B3).
- **Evidence contra «ausente» literal:** ante muerte de proceso (kernel vivo), el directorio `.lock`+`owner.json` persiste y un tercero fail-closed espera/timeout y, pasado el predicado, recibe `LOCK_STALE_RECOVERY_REQUIRED` sin auto-reclaim (C L133–140, H L126–132); owner corrupto ⇒ `LOCK_STATE_UNKNOWN` (C L115–124); lock sustituido por archivo ⇒ ENOTDIR ⇒ UNKNOWN. Hay, pues, un residuo durable y descubrimiento parcial por inferencia. Lo que no existe es lo que B3 exige: estado BLOCKED registrado antes de I/O, descubrimiento sin PID/edad/ausencia, anti-readmisión, salida solo O6, nivel de durabilidad nombrado. Snow fragmento 02 lo detalla bien (§1–§5); el titular «AUSENTE» del informe borra el parcial que su propio fragmento reconoce.
- **Counter-evidence:** STATUS L72 ya dice «B3/O1/O2/O5: GAP / UNKNOWN», no «ausente»; la etiqueta de Snow es más dura que la canónica sin evidencia nueva que lo justifique.
- **What is proven/not proven:** probado: Set process-local (C L13, alta solo tras doble fallo L84–85; Chronicle sin Set), stale por PID+`mtime` (C L126/L133–135, H L119/L126), `createdAt` escrito (C L54) y nunca leído (grep: único hit en `src/nexo`; `simulate.mjs` L56 también lo escribe), sin fsync, ENOENT readmite, bootstrap revisión 0 sin distinguir virgin/historia perdida (C L431–445, H L263–272). No probado: comportamiento power-loss concreto en R1 (UNKNOWN por FS/mount).
- **Gate impact:** B3/O1/O2/O5 GAP/UNKNOWN (etiqueta canónica), no un estado nuevo «AUSENTE». P07-C sin cambio.
- **Owner authority:** niveles de durabilidad del claim (¿power-loss dentro o fuera?) — sin eso, contar power-loss como fallo B3 es claim-dependiente: el código declara no-claim de fsync (C L323, H L202) y el design package §5 exige distinguir niveles, no reclamarlos todos.
- **No-repeat:** usar GAP/UNKNOWN para B3; reservar AUSENTE para el objeto de estado registrado, que sí falta.

### A-10 — Conteos ENOENT/ausencia exagerados (refutación PARCIAL confirmada)
- **Claim:** «ENOENT readmite en 6 rutas inventariadas» (informe §6); «14 causas de ausencia indistinguibles, solo 1 legitima AVAILABLE» (informe §1/§6, fragmento 02 §5).
- **Classification:** FACT (conteo) refutado. **Status:** PARCIALMENTE REFUTADO.
- **Primary source:** fragmento 02 §1.4 (su propio inventario) contra código C L43–51, L57–58, L112–114, L127–130, L431–445; H L64–65, L105–107, L120–123, L263–272.
- **Evidence:** el inventario del fragmento 02 lista 5 rutas + contrapeso, y de ellas solo **3 readmiten** (marca+ENOENT, ausencia=adquisición, store ENOENT⇒revisión 0); owner-ENOENT y stat-ENOENT hacen `continue` (no readmiten; el primero además produce timeout a cualquier edad, defecto real ya registrado). «6 rutas que readmiten» no se sostiene ni con el inventario de Snow. Sobre las 14 causas: la causa 2 (liberación completada y reportada) y la 5 (limpieza O6 legítima) **sí legitiman AVAILABLE** si su procedencia se demostrara; el problema es indistinguibilidad desde el observable, no ilegitimidad. «Solo 1 legitima» confunde legitimidad con demostrabilidad.
- **Counter-evidence:** la conclusión formal del fragmento 02 §5 (ausencia = observación de presente; AVAILABLE = afirmación de historia; sin registro previo la inferencia es inválida) es correcta y no depende de los conteos.
- **What is proven/not proven:** probados los conteos correctos (3 rutas readmisoras; ≥3 causas legítimas indistinguibles); no probada exhaustividad de causas fuera de las rutas inspeccionadas (UNKNOWN O8, Snow correcto).
- **Gate impact:** ninguno; corrección de precisión para no debilitar un argumento válido con números falsos.
- **Owner authority:** ninguna.
- **No-repeat:** citar «3 rutas de readmisión por ausencia» y «causas legítimas indistinguibles», no 6/1.

### A-11 — Claim de actores: límite R1 ratificado; membresía COVERED desconocida (refutación PARCIAL importante)
- **Claim:** Snow: «El claim de actores aún no está firmado por el propietario… toda garantía debe leerse condicionada a ese claim» y «la decisión que desbloquea todo lo demás es el claim de actores» (informe §1, §4); imposibilidad central: «prevención frente a RAW mismo-UID» (informe §5, fragmento 01 §2.5.3).
- **Classification:** RATIFIED DECISION (límite) + UNKNOWN (membresía). **Status:** PARCIALMENTE REFUTADO.
- **Primary source:** V2.3 delta blob `7a6fcd2e…` §4 (L66–84: clases COVERED/RAW/PRIVILEGED/UNCLASSIFIABLE, reglas por clase) y delta de precedencia R1 (L232–242): «R1 fue ACEPTADO como límite del modelo de confianza… excluye root/OS comprometido y **procesos maliciosos con el mismo UID**»; ratificación V2.2+V2.3 blob `3bcdcc4e…` §2: no declara COVERED a nadie sin evidencia P-03/P-04; perímetro O7/P07 ratificado 2026-11-27 (ver A-12).
- **Evidence:** el actor «activo mismo-UID» malicioso de Snow está **fuera del modelo ratificado**, no es una imposibilidad que B2 deba resolver: V2.3 §4.2 ya prescribe para RAW «caracterizar el límite, no reclamar prevención». Presentarlo como garantía faltante/imposible del diseño actual mezcla fuera-de-modelo con incumplimiento. Lo que sí falta firmar/demostrar es la **membresía**: qué participantes son COVERED (O7/P09 UNKNOWN), si el actor desviado no malicioso (limpieza operativa, `simulate.mjs` con path coincidente) es RAW caracterizado o debe ser COVERED, y el fingerprint R1 (O8).
- **Counter-evidence:** Snow fragmento 03 §1.1/§2 sí registra las clases y que UNCLASSIFIABLE⇒UNKNOWN-STOP; el informe ejecutivo, sin embargo, aplana eso a «claim no firmado». La corrección es de encuadre, no de veredicto: sin membresía demostrada, P07-C sigue UNKNOWN/BLOCKING.
- **What is proven/not proven:** probado límite ratificado y exclusión del malicioso mismo-UID; no probada cobertura de ningún participante concreto.
- **Gate impact:** la «decisión que desbloquea» no es firmar un claim desde cero, sino clasificar actores concretos (desviado/`simulate`/limpieza) y demostrar COVERED donde se reclame. O7/P09/O8 sin cambio.
- **Owner authority:** clasificación de actores concretos y alcance del claim B2/B3, del propietario.
- **No-repeat:** no decir «claim de actores sin firmar» sin distinguir límite ratificado vs membresía UNKNOWN.

### A-12 — Chronicle fuera del perímetro protegido al nivel de Continuity (refutación PARCIAL de alcance)
- **Claim:** Snow evalúa Chronicle con el mismo B2/B3 que Continuity (fragmento 02 passim, informe §6).
- **Classification:** RATIFIED DECISION (perímetro). **Status:** PARCIALMENTE REFUTADO el alcance.
- **Primary source:** `NEXO_NCS/DECISIONS/NCS_M0_O7_P07_PROTECTED_ASSET_PERIMETER_OWNER_RATIFICATION_2026-11-27.md`: perímetro = archivo Continuity, sus locks/coordinación, sus temporales/publicación, raíz/namespace; «Chronicle remains a separate store, but is protected against interference and collisions with the Continuity protected namespace». Design package §2 lo repite.
- **Evidence:** el lock de Chronicle en sí no es activo protegido ratificado; lo protegido es que no interfiera/colisione con el namespace Continuity. Los hallazgos Chronicle de Snow (sin Set, sin retry, lector que ignora lock H L234–237, bootstrap revisión 0) son hechos de código correctos, pero su peso de gate B2/B3 es menor que el de Continuity salvo colisión de namespace (paths configurables: consumidor `chronicle-append.mjs` blob `898c5af1…` recibe ambos paths; colisión si se configuran iguales/alias = UNKNOWN de despliegue).
- **Counter-evidence:** si el propietario quiere B3 también para Chronicle como historia durable, puede ampliar el perímetro; hoy no consta. El retry, en todo caso, es solo Continuity (Snow correcto, fragmento 01 §1.5 verificado: Chronicle un solo `rm` H L74–86).
- **What is proven/not proven:** probado el perímetro ratificado; no probado que Chronicle deba cumplir B3 con el mismo criterio.
- **Gate impact:** priorizar Continuity en B2/B3; Chronicle como interferencia/colisión + hechos registrados.
- **Owner authority:** ampliar perímetro a Chronicle sería decisión del propietario.
- **No-repeat:** citar el perímetro ratificado al ponderar hallazgos Chronicle.

### A-13 — Discrepancia UNKNOWN de blobs specs/checkpoint: RESUELTA (falsa discrepancia)
- **Claim:** fragmento 03 (limitación git): no pudo reverificar blobs contra checkpoint `14889b6e` @ `361a2c6b`; UNKNOWN qué blob V2.3 está en HEAD/checkpoint y si STATUS del checkpoint = `fc713a1a…`. Informe §2/§13 lo hereda como evidencia faltante.
- **Classification:** FACT verificado ahora. **Status:** RESUELTA / FALSA DISCREPANCIA.
- **Primary source:** git read-only en el clon (esta pasada).
- **Evidence:** (i) checkpoint blob `14889b6ee3f4d66d0f9b4d7b49e7abece890c3` confirmado en `361a2c6b`; (ii) el árbol de `361a2c6b` **no contiene** los specs V2.2/V2.3, decisiones, design package ni `src/nexo/core/continuity-store-internal.mjs` (base divergente antigua; merge-base con HEAD `d2d2a3ab`): no hay blob que comparar allí, la comparación era imposible por construcción, no por bloqueo; (iii) en HEAD y en e912 los blobs de specs/decisiones/design package son idénticos entre sí y a los registrados en la revisión de ratificación L18–23 (V2.3 normativo `7a6fcd2e…`, no el `0289f4e5…` anterior citado en C3 §5, que es pre-deltas de precedencia); (iv) STATUS: HEAD `fc713a1a…`, e912/FETCH_HEAD `b1134e18…`, checkpoint-branch `7b0eacd6…`; delta HEAD→e912 append-only, sección B2/B3 idéntica. El propio checkpoint §1 ya advertía que la rama archivo no contiene el árbol canónico ni STATUS vigente.
- **Counter-evidence:** ninguna; la limitación del fragmento 03 era de su entorno, no del expediente.
- **What is proven/not proven:** probada identidad de blobs specs HEAD=e912=ratificados; no probado nada sobre remoto más allá de FETCH_HEAD local.
- **Gate impact:** retirar «reverificación de blobs spec contra checkpoint» de la evidencia faltante (informe §13); no afecta gates.
- **Owner authority:** ninguna.
- **No-repeat:** no reabrir; citar blobs de la tabla de anclas.

### A-14 — Defectos que Snow pasó por alto (nuevos, menores; no cambian veredicto)
- **Claim:** inventario de seams de Snow (fragmento 01 §1.5, §2) es completo en `src/nexo`+`scripts`.
- **Classification:** FACT (código). **Status:** NUEVO / PARCIALMENTE REFUTADO el inventario.
- **Primary source:** blobs citados por línea.
- **Evidence:** (1) **Entropía de token débil y variable:** `Math.random().toString(36).slice(2)` (C L53, H L61, simulate L55) no es CSPRNG y puede producir sufijos muy cortos; combinado con pid+timestamp conocidos, el token no es secreto (Snow dice «legible», no esto). Irrelevante si el owner es legible mismo-UID, relevante si alguna vez se tratara como credencial. (2) **`simulate.mjs` huérfano sin cleanup:** si `writeFile(owner)` falla tras `mkdir` (L59–60), no hay `rm` de limpieza (a diferencia de los stores): queda lock vacío hasta reclaim stale >60 s (L70–75); y su `release` (L61–64) deja propagar un rechazo de `rm` sin resultado estructurado. (3) **Chronicle expone `fsModule` en su API pública** (`createNexoChronicleStore` acepta `fsModule`, H L214/L226), asimetría con la facade Continuity que lo bloquea; el consumidor actual no lo pasa (`chronicle-append.mjs` L312), pero el seam de inyección existe en producción para Chronicle. (4) **Rama stale muerta:** C L133–135 y H L126 contienen condición imposible (`current`/`owner` ya validados no nulos en L120–124/L113–117): código muerto que sugiere una clasificación por edad sin owner que nunca ocurre — coherente con el defecto C-b (lock vacío nunca stale) pero no señalado como tal. (5) **Catch de adquisición demasiado ancho:** el `try` de C L57–99/H L64–92 incluye mkdir+owner+deadline-release; un error con código `EEXIST` originado fuera del `mkdir` (p. ej. en escritura de owner sobre objeto insertado) se trataría como contención y entraría en el bucle de contender en vez de propagarse como fallo de adquisición. Alcanzabilidad práctica UNKNOWN; es la misma clase «catch sin filtro» del retry, en adquisición.
- **Counter-evidence:** ninguno de estos crea identidad ni estado durable; son de severidad menor que B2/B3 y no alteran gates.
- **What is proven/not proven:** probados por inspección; manifestación runtime no ejecutada.
- **Gate impact:** ninguno directo; registrar para no perderlos en una futura revisión de código autorizada.
- **Owner authority:** corregirlos exige autorización de implementación separada.
- **No-repeat:** no re-inventariar sin delta de blob.

### A-15 — Oráculos y estado O1–O9 de Snow: sin refutación material
- **Claim:** matriz de oráculos fragmento 03 §2; ninguna fila O1–O9 PASS (O2/O4/O5 CONTRADICTED-CODE, O1/O6 GAP, O7/O8 UNKNOWN, O9 PARTIAL).
- **Classification:** INFERENCE derivada de specs ratificadas. **Status:** NO REFUTADO en lo sustancial.
- **Primary source:** design package §4–§5; V2.3 §2 (DETECTION_ONLY/RETENTION_VERIFIED ≠ PASS_GATE), §9 (seam interno real); STATUS L71–72.
- **Evidence:** los criterios derivados (crash consistency, independencia de lectura, protección de sucesor, BLOCKED durable) están etiquetados como derivación por el propio Snow (fragmento 03 §1.7), no como spec nombrada: etiquetado correcto. La fila «protección lock sucesor» exige revalidación en cada intento: con A-02, su escenario debe declarar clase de actor (limpieza externa = ¿RAW caracterizado o COVERED?) o el oráculo mezcla clases, contra V2.3 §4.5–4.6.
- **Counter-evidence:** O9 PARTIAL podría ser O9a PARTIAL + idempotencia Chronicle (A-04); no eleva O9b/O9c.
- **What is proven/not proven:** probada coherencia con specs; no ejecutado ningún oráculo.
- **Gate impact:** sin cambio.
- **Owner authority:** aprobar matriz/clases por escenario antes de ejecutar.
- **No-repeat:** reutilizar matriz con la corrección de clase de actor por fila.

### A-16 — Manifestación R1 y durabilidad: UNKNOWN correctamente preservado por Snow
- **Claim:** manifestación runtime del retry y disponibilidad de primitivas en R1 son UNKNOWN; análisis estático ≠ exploit (informe §1, §12).
- **Classification:** UNKNOWN. **Status:** CONFIRMADO como UNKNOWN (refutación imposible sin ejecución autorizada).
- **Primary source:** ausencia de fingerprint R1 en el clon; no-claims C L323–327/H L202–206 («filePath is trusted configuration… Symlink/path-attack resistance is not claimed»).
- **Evidence:** el propio código declara su modelo: directorio confiable, impedir que procesos no confiables muten paths/locks. Eso refuerza A-11: parte de las ventanas de sustitución están fuera del claim declarado del código, aunque dentro del contrato P07 ratificado — la tensión es entre claim de código y contrato, y Snow a veces la presenta solo como defecto de código.
- **Counter-evidence:** el contrato ratificado manda sobre el no-claim del código para el gate; el no-claim no cierra B2.
- **What is proven/not proven:** probada la declaración; no probado comportamiento en R1.
- **Gate impact:** O8 UNKNOWN se mantiene; sonda R1 requiere autorización expresa.
- **Owner authority:** autorizar sonda/ventana R1 y fijar claim de durabilidad.
- **No-repeat:** no convertir UNKNOWN R1 en afirmación en ningún sentido.

---

## Discrepancias

| # | Discrepancia | Clasificación | Resolución |
|---|---|---|---|
| D-A1 | Blobs specs HEAD vs checkpoint `361a2c6b` (fragmento 03 UNKNOWN) | **FALSA DISCREPANCIA / RESUELTA** | El árbol del checkpoint no contiene esos archivos; HEAD=e912=blobs ratificados (A-13) |
| D-A2 | STATUS blob `fc713a1a…` (HEAD) vs `b1134e18…` (canónico e912) citado como registrado | **RESUELTA** | Delta append-only; sección B2/B3 idéntica; citar `b1134e18…` como canónico |
| D-A3 | V2.3 blobs `0289f4e5…` (C3 §5) vs `7a6fcd2e…` (ratificación/HEAD) | **RESUELTA** | El primero es pre-deltas de precedencia 2026-11-07; el ratificado es `7a6fcd2e…` |
| D-A4 | «Claim de actores sin firmar» (informe) vs límite R1 ratificado (V2.3 delta) | **PARCIALMENTE RESUELTA** | Límite firmado; membresía COVERED UNKNOWN (A-11) |
| D-A5 | «B3 AUSENTE» (informe) vs «GAP/UNKNOWN» (STATUS L72) y parciales del fragmento 02 | **PARCIALMENTE RESUELTA** | Etiqueta canónica GAP/UNKNOWN; garantía no demostrada (A-09) |
| D-A6 | «6 rutas ENOENT» / «solo 1 de 14 causas legitima» vs inventario propio | **RESUELTA (corrección)** | 3 rutas readmisoras; ≥3 causas legítimas indistinguibles (A-10) |
| D-A7 | α/β/γ/δ como alternativas suficientes vs γ amplificador, δ con adversario | **RESUELTA (corrección)** | Taxonomía corregida en A-02; defecto de diseño intacto |
| D-A8 | Alcance APP-OWNER/R-OBJ/R-NAME aplicado vs alcance ratificado | **NO RESUELTA** (documental) | Extensión vía design package no ratificado; confirmar alcance es del propietario (A-05/A-06) |
| D-A9 | Chronicle evaluado como Continuity vs perímetro ratificado | **PARCIALMENTE RESUELTA** | Hechos válidos, peso de gate menor salvo colisión (A-12) |
| D-A10 | D4 invocado para lock vivo del sucesor | **RESUELTA (corrección)** | La violación es O4/O6/APP-OWNER, no D4 (A-08) |

## UNKNOWNs que permanecen (sin elevar)
- Manifestación α con `fs` real en R1; frecuencia/orden de limpieza externa concurrente (β); fingerprint R1 completo (O8).
- Membresía COVERED y clasificación del actor desviado/`simulate.mjs`/limpieza operativa (O7/P09); colisión de namespace Continuity/Chronicle en despliegue real.
- Alcance ratificado exacto de APP-OWNER (D3) y de R-OBJ/R-NAME por seam (D-A8).
- Nivel de durabilidad reclamado (power-loss dentro/fuera) y procedimiento O6 operativo.
- Alcanzabilidad práctica del catch ancho de adquisición (A-14.5) y de doble `release()` en producción.

**Veredicto del área:** refutaciones confirmadas = 6 parciales (A-02, A-05/A-06 alcance, A-09 etiqueta, A-10 conteos, A-11 claim, A-12 perímetro) + 1 discrepancia UNKNOWN resuelta (A-13) + defectos menores nuevos (A-14). Refutaciones fallidas = núcleo (A-01, A-03, A-04, A-15, A-16). **Sin cambio de gates:** B2 NO DEMOSTRADO, B3 GAP/UNKNOWN (garantía BLOCKED durable no demostrada), P07-C UNKNOWN/BLOCKING, M0 INCOMPLETE, `authorization: NOT_EVALUATED`, UNKNOWN-STOP preservado. Ningún mecanismo seleccionado.
