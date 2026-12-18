# 02 — Matriz consolidada de evidencia y bloqueos

**Misión:** SNOW — NCS M0 Independent Closure Intelligence (Kevin, 2026-12-17 20:10 CST). **Método:** solo lectura sobre clon local `~/workspace/nexo-ncs/aldea-ia`, rama `ncs-m0-p01g-template-interpolation-fix-2026-12-05`, HEAD `14419197c3529cef744705eac3c3dc2615bb3578`; refs locales sin fetch; sin ejecutar código del repo ni `npm test`; sin R1/stores/main/PR#110. **Etiquetas:** EVIDENCIA (fuente primaria citada) / PROPUESTA / HIPÓTESIS / UNKNOWN. Ningún PASS/CLOSED/CI-VERIFIED nuevo se declara en esta misión; los PASS citados son registros documentales previos en su alcance y SHA exactos. `authorization: NOT_EVALUATED`; efectos protegidos STOP; UNKNOWN-STOP se conserva. **M0 sigue INCOMPLETE.**


Columnas exigidas por la misión §4. SHA base salvo indicación: HEAD `14419197c3529cef744705eac3c3dc2615bb3578`. Detalle y citas completas en fragmentos de área (referenciados por fila) y en 01/03.

## A. Bloqueos técnicos

| ID | Estado | Evidencia existente | SHA/blob | Evidencia faltante | Criterio objetivo de aceptación | Dependencias | Autorización requerida | Siguiente acción mínima | Condición exacta de cierre |
|---|---|---|---|---|---|---|---|---|---|
| P07-C/B2 (O4) | UNKNOWN/BLOCKING | Token leído + `rm(lockPath,recursive)` por nombre; tests owner/stale/contender/retry; CI #4641 documental no demuestra B2 | HEAD; internal `129ece5a…`, test `5c622a3c…` | Identidad del objeto destruido vs atribuido APP-OWNER bajo sustitución TOCTOU; seam real; oráculo R-OBJ/R-NAME/nlink/centinelas | Sustitución en ventana check→rm deja sustituto intacto y reporta no-liberado, en ambos stores, con oráculo independiente | P09 cobertura, O8 fingerprint, P05 | Decisión alcance del claim + autorización diseño/implementación P07 | Paquete de decisión de alcance (sin código) | 7 condiciones conjuntas área A §9 + revisión independiente + CI exact-SHA + registro STATUS |
| P07-C/B3 (O1/O2/O5) | GAP/UNKNOWN | Stale fail-closed parcial; Set process-local; espera interproceso | HEAD; internal `129ece5a…`, crash-cuts `475ae54e…` | BLOCKED durable tras SIGKILL del dueño, reaping, lectura independiente, anti-readmisión ENOENT, fsync | Proceso independiente descubre non-AVAILABLE durable; ausencia/corrupción/sustitución nunca readmite; solo O6 manual restaura | B2, O8, E2/E3 ventana | Idem B2 + ventana R1 si claim incluye target | Idem B2 (diseño oráculo B3) | Idem B2 |
| P05 | OPEN (P05-C ratificada) | Política UNKNOWN/BLOCKED sin recovery automática; O9a PARTIAL; stale parcial | HEAD; spec blob `5c4b74ec…` (área C) | Enforcement durable/interproceso; checklist único (¿B6/O7?); ningún E/O en PASS | Checklist único fijado y cada criterio con evidencia en su alcance | P07-C dura, O7/P09, O8/E2/E3 | Fijar checklist (Kevin/NEXO); luego mecanismo+harness | Decisión documental checklist | Todos los criterios del checklist demostrados + revisión + CI exact-SHA |
| O7/RAW-2(b) H2 fail-open | UNKNOWN sin adjudicar | `loadState()` revisión 0 ante cualquier error; fix RAW-2(a) no lo toca | HEAD (área B §1.4) | Adjudicación: ¿defecto o contrato? caller producción adapter | Decisión registrada + test que fije el contrato elegido | P09, P05 | Decisión propietario/NEXO | Adjudicar documentalmente | Contrato fijado, implementado si aplica, test+CI exact-SHA |
| P09 pre-read admission | OPEN/UNKNOWN, NOT ENFORCED | Universo declarado ratificado; censo histórico d8b5ca8 | HEAD (área B §2.4) | Enforcement pre-read (5 queries path-based, Chronicle pre-read, CLI hijo directo); loaders computados/externos UNKNOWN | Toda superficie del universo atraviesa admisión o queda excluida por claim acotado aceptado | P01-G guard, O7 | Autorización implementación acotada | Inventario delta HEAD sin repetir censo | Grafo cerrado en universo + tests + CI exact-SHA; externos UNKNOWN declarados o inventariados |
| O7 alias físico | UNKNOWN/OPEN | Destino fijo RAW-2(a); política persistState B | assistants `37d9f902…` | Symlink padre/bind/hardlink/case/TOCTOU sin probar; separación física no demostrada | Fixtures alias en sandbox bloquean o claim excluye alias por entorno con evidencia | P08 root, O8 | Autorización fixtures sandbox | Diseñar fixtures (sin stores reales) | Alias probado/excluido + conjunción O7 área B §8 |
| P08 resolver/init-append | DECIDED/RATIFIED — IMPLEMENTATION PENDING | Mapping root→stores ratificado 2026-11-09; bootstrap Continuity parcial | STATUS `fc713a1a…` L526–537; chronicle-append `898c5af1…` | Resolver común; append sí inicializa Chronicle (`--initialize-chronicle`) contra decisión; rutas independientes CLI/API | Resolver único rechazo pre-I/O; init Chronicle separado e inalcanzable desde append CLI+API | P05/P07 admisión, P09 guard | Paquete decisión + autorización implementación | Paquete sin código (excepciones, cierre) | Criterio área D §5 + tests reescritos + CI exact-SHA + STATUS |
| P01-G frontera API | OPEN | Guard E1–E8 APPROVE acotado + CI #4636 documental; blobs idénticos | guard `aca865e7…`, código `40abc93…` | Criterios residuales; superficies write-capable exportadas; cobertura P09 | Adjudicar criterios residuales sin repetir evidencia | P09 | Decisión suficiencia revisión (L415) | Adjudicación documental | Criterios residuales cerrados con evidencia; no por transferencia de CI |

## B. Bloqueos de evidencia

| ID | Estado | Evidencia existente | SHA/blob | Faltante | Aceptación | Dependencias | Autorización | Siguiente acción | Cierre exacto |
|---|---|---|---|---|---|---|---|---|---|
| RAW-2(a) validación dinámica | Implementado, cero runs SHA objetivo | Runtime+test estáticos; delta a HEAD solo documental; workflow_dispatch existe | runtime `c1addf63…`, test `3475013e…`/`c257cd56…`, workflow `16c855ad…` | Run registrado | Dispatch autorizado sobre HEAD registrando equivalencia de blobs, sin fingir run de 3475013e | U3 | Autorización expresa dispatch | Pedir autorización con ruta exacta | Run SUCCESS registrado con head_sha + nota equivalencia; cierra solo validación RAW-2(a), no O7 |
| O8 (=B1) | UNKNOWN | Fingerprint R1 histórico parcial | — | st_dev/ino, mount, FS/opciones, kernel/runtime misma ventana, R-OBJ/R-NAME, fsync/power-loss | Fingerprint completo invocation-bound en ventana autorizada | E2/E3, B2/B3 claim target | Ventana R1 autorizada | Definir captura mínima (sin ejecutar) | Evidencia completa registrada; sin ella claim target UNKNOWN |
| O9 | PARTIAL (O9a PARTIAL, O9b/c GAP) | Campos separados parciales | HEAD | Registro durable outcome/release | O9b/c demostrados tras crash | B3, P05 | Con B3/P05 | Incluir en oráculo B3 | Criterios O9 completos con evidencia |
| E2 escritores | PARTIAL/NOT CLOSED | Definición E2.1–E2.5 y criterio STATUS L640–658; evidencia puntual R1 | STATUS `fc713a1a…` | Exclusividad sostenida en ventana concreta | Escritores relevantes clasificados/controlados en ventana; no clasificado=UNKNOWN-STOP | Ventana R1, P09 | Ventana autorizada | Protocolo ventana (ya esbozado STATUS) | Criterio L657 cumplido y registrado |
| E3 relanzadores | PARTIAL/NOT CLOSED | E3.1–E3.6, snapshots puntuales | STATUS L640–660 | Ausencia sostenida boot/scheduler/automatizadores/servicios | Mecanismos clasificados/controlados en ventana | E2 | Ventana autorizada | Idem E2 | Criterio L658 cumplido y registrado |
| DISC-08A/B | NO LOCALIZADOS | Búsqueda documental citada | STATUS L546 | Fuente exacta o constancia de inexistencia buscada | Localizar o registrar búsqueda exhaustiva | T-01 PARTIAL | — | Búsqueda acotada en refs locales | Fuente citada o UNKNOWN permanente declarado |
| CI general | Solo documental | Runs #4635–#4641 por SHA (área E §7) | varios | Reverificación remota (API 403 histórico) | Consulta remota autorizada por head_sha | U7 | Autorización consulta | Listar consultas exactas | Registro verificado; nunca transferir entre SHA |

## C. Bloqueos de autorización

| ID | Estado | Evidencia | SHA/blob | Faltante | Aceptación | Dependencias | Autorización | Siguiente acción | Cierre |
|---|---|---|---|---|---|---|---|---|---|
| P01-G validación aislada | Preparación autorizada, sin archive | 10 condiciones, SHA confirmado 2026-12-12 | `bfb08abd…` ausente local; guard esperado `9deb79f4…` ≠ HEAD `aca865e7…` | Archive+manifiesto+SHA-256; luego aprobación siguiente paso; sin npm test | Verificar integridad antes de ejecutar; discrepancia=STOP | U6 | Kevin entrega + aprueba paso | Esperar entrega; preparar checklist verificación | Solo tras integridad + ejecución autorizada + evidencia; no PASS anticipado |
| Implementaciones P07/P05/P08/P09 | No autorizadas en esta misión | Decisiones/políticas ratificadas | HEAD | Autorización expresa acotada por seam | Autorización con alcance, SHA, tests, CI | Decisiones §07 | Kevin | Paquetes de decisión | N/A hasta autorizar |
| Ventana R1 / sondas target | No autorizada | R1 histórico | — | Autorización ventana + protocolo | Ventana invocation-bound registrada | O8/E2/E3/B3 | Kevin | Definir ventana mínima | Evidencia de ventana; no repetir inventarios |

## D. Bloqueos de entorno

| ID | Estado | Evidencia | SHA/blob | Faltante | Aceptación | Dependencias | Autorización | Siguiente acción | Cierre |
|---|---|---|---|---|---|---|---|---|---|
| Divergencia main | Mitigación no desplegada | main persiste memoria Lúmina sin guard, workflow stagea memoria (área B §2.5) | main `49495f81…` | Reconciliación despliegue sin tocar main sin autorización | Decisión de integración/despliegue | O7 alcance incl. main/Actions | Kevin | Decidir alcance O7 | O7 no cierra si main en alcance sin reconciliar |
| Android/Termux primitivas | UNKNOWN target | Literatura: openat2 probablemente seccomp-bloqueado, Node no expone openat2/renameat2/flock | — (07 literatura) | Sonda R1 desechable: seccomp, F2FS flags, hardlinks SELinux, node:sqlite, Stats dev/ino | Resultados sonda registrados | B2/B3 mecanismo | Ventana R1 | Diseñar sonda hijo desechable | Mecanismo elegido solo con datos target |
| package-lock Codespaces | UNKNOWN origen, no tocar | `??` handoff; ausente en HEAD | — | Origen exacto | Decisión Kevin | — | Kevin | No tocar | Registro de decisión |

## E. Decisiones reservadas al propietario (detalle en 07)

U2 rama active-closure; U1 integración PR#111; alcance claim B2/B3 (completo vs cooperativo reducido); checklist único P05; excepciones/path físico/disynción cierre P08; adjudicación RAW-2(b); alcance O7 (main/Actions) y claim P09 externos; suficiencia revisión ChatGPT vs Claude (STATUS L415); autorización dispatch RAW-2; entrega/siguiente paso P01-G; ventana R1. Ninguna decidida aquí.

## F. Inventario transversal completo

# Área E — Evidencia transversal E2/E3, O8/O9 y demás gates abiertos (NCS M0 Closure Intelligence, 2026-12-17)

**Alcance/método:** SOLO LECTURA. HEAD declarado `14419197c3529cef744705eac3c3dc2615bb3578`, rama `ncs-m0-p01g-template-interpolation-fix-2026-12-05`. Sin fetch/push/modificar repo, sin ejecutar código/`npm test`, sin R1/stores, sin GitHub API (403 histórico: toda evidencia CI de este fragmento es **documental**, no reverificada en remoto). Fuentes: `~/memory/topics/nexo-ncs.md`; handoff 2026-12-11 e informes NCS-SNOW-001 + continuación (`~/workspace/goals/nexo-personal-ai-assistant/files/`); `NEXO_NCS/STATUS.md` completo (5.312 líneas, barrido de encabezados + líneas de gates + secciones de precedencia); `NEXO_NCS/OPERATIONS/NON_REPETITION_PROTOCOL.md` íntegro; matriz O1–O9 reconciliada 2026-11-26; trazabilidad A1–A5/B1–B6 2026-11-28; assessment E2/E3 2026-10-28; evidencia Termux R1 2026-11-02.

**Limitación de método (UNKNOWN de cobertura):** una comprobación automática de riesgo de ejecución prohibió ejecutar comandos Git dentro del clon (misma limitación ya registrada en NCS-SNOW-001, informe §«Limitación de método» y continuación L14). Por tanto **no** se ejecutó `git grep` sobre refs `ncs-*` ni se reverificó ancestría/blobs entre SHA. La búsqueda exhaustiva se hizo por lectura plana/grep del árbol de trabajo de HEAD (ver §3). Todo lo que dependa de contenido de otras ramas queda UNKNOWN en este fragmento y requiere autorización/entorno donde esa comprobación no bloquee, o salida compare de Kevin en Codespaces (método (a) ya elegido, pendiente).

Etiquetas: **EVIDENCIA** (fuente primaria identificable), **PROPUESTA**, **HIPÓTESIS**, **UNKNOWN**. Ningún PASS/CLOSED/CI-VERIFIED se declara aquí sin SHA exacto documental.

---

## 1. Corrección principal: E2/E3 SÍ tienen definición y criterio de cierre canónicos

**EVIDENCIA — la afirmación de memoria/continuación es incorrecta.** La continuación NCS-SNOW-001 L70 y L88–89 afirma que E2/E3 aparecen «solo como etiqueta de gate», sin definición ni criterios en fuentes canónicas, y la memoria lo repite («E2/E3 sin definición ni criterio en fuentes canónicas (brecha documental)»). Eso queda **refutado** por el propio STATUS (fuente canónica n.º 1 según handoff §2):

- STATUS L640–663, «DELTA VIGENTE — CRITERIOS DE ACEPTACIÓN E2/E3 Y GAPS RESIDUALES (2026-11-02)»: define **E2 = control de escritores** (E2.1–E2.5) y **E3 = control de relanzadores** (E3.1–E3.6), ambos **PARTIAL / NOT CLOSED**, con criterio de cierre explícito para cada uno (L657–658) y protocolo de ventana futura (L659).
- Origen: `BUILD/NCS_M0_E2_E3_CLOSURE_ASSESSMENT_2026-10-28.md` §2 (E2 «exclusión/no reanudación», E3 «inventario de launchers/writers», entonces UNKNOWN) y `BUILD/NCS_M0_TERMUX_R1_OWNER_ACCEPTANCE_AND_E2_E3_EVIDENCE_2026-11-02.md` L1–52 (matriz E2.1–E2.5/E3.1–E3.6 con evidencia y estado por subcriterio). La familia completa es E1 (entorno objetivo POCO X7 Pro, identificado), E2, E3, E4 (almacenamiento/post-write check).
- Lo que sí es cierto de la continuación: MASTER/CORE no los definen; la definición vive en STATUS + BUILD, no en MASTER/CORE. La brecha no es de definición: es de **evidencia sostenida de ventana** (ver §4).

**Consecuencia:** no hace falta «una decisión documental para registrar su definición» (continuación L136); hace falta corregir el registro de memoria/continuación y trabajar contra los criterios L640–663 ya existentes. Reabrir la definición violaría el NON_REPETITION_PROTOCOL (§4: reapertura solo con evidencia nueva verificable).

**Colisión de nombres (falso PASS transversal n.º 1):** E1–E8 de P01-G son casos de aserción de interpolación de templates (STATUS L163–168: E2 = template interpolation, E3 = JavaScript string literal…), espacio de nombres distinto de los gates E2/E3. El APPROVE de Claude sobre E1–E8 (STATUS L141) **no** dice nada de los gates E2/E3. Cualquier búsqueda por «E2» sin contexto mezcla ambos (ver conteos §3).

## 2. Inventario completo de gates/IDs en STATUS, con estado vigente declarado

Precedencia: deltas 2026-12-06/07 (STATUS L1–175 y L4940–5312) superseden entradas históricas; citar una entrada histórica sin su corrección produce estado falso (continuación L71). Línea de gates vigente tipo: STATUS L36, L79, L158, L5116, L5159, L5266, L5312.

| ID | Estado vigente declarado | Cita |
|---|---|---|
| **M0** | **INCOMPLETE** | STATUS L36, L79, L5312; handoff §3 |
| `authorization` | **NOT_EVALUATED**; protected effects/commissioning **STOP**; UNKNOWN-STOP | STATUS L36 y passim |
| **P01-A** | = **L** decidido por propietario (2026-11-01); persiste brecha de reconocimiento de pérdida de estado | STATUS L763, L798; handoff §3 |
| **P01-B** | = **C** registrado (no seleccionar launcher todavía); aislamiento de invocación no PASS | STATUS L545, L1654; assessment E2/E3 §2 |
| **P01-C/D/E/F/H** | Sin cierre registrado; procedimiento/cobertura (C/D), estado previo/UNKNOWN/reconciliación (E/F), pruebas ligadas a SHA (H) abiertos en la matriz histórica | Assessment §5; STATUS L1651–1659 |
| **P01-G** | **OPEN** (validación determinista PASS en alcance; no CLOSED) — ver §6 | STATUS L146–148, L209, L5103 |
| **P-02 / P-HIST-08** | **Abiertos**; excepciones `assistants.mjs`/`simulate.mjs` = EXPLICIT_EXCEPTION — DESIGN ONLY; no cerrar sin decisión del propietario. Ojo: P-02 histórico ≠ gate vigente de primer plano; no aparece en líneas de gates dic | STATUS L1654, L1660–1674 |
| **P03/P04** | D1–D6 **ratificadas**; **enforcement pre-read pendiente** (admisión/locks) | STATUS L4195, L4293, L4320 |
| **P05** | **OPEN**; **P05-C ratificada como política** (UNKNOWN/BLOCKED, sin recuperación automática), no cierre | STATUS L36, L571, L4124 |
| **P-06** | Solo aparece en el orden histórico P-01…P-10 (incertidumbre/stale junto a P-05); sin estado vigente propio localizado — **UNKNOWN** si sigue como gate independiente o absorbido por P05 | STATUS L1654 (única mención) |
| **P07 / P07-C** | **UNKNOWN/BLOCKING**; contrato V2.2+delta V2.3 ratificado, semántica non-AVAILABLE ratificada, **ningún mecanismo seleccionado** (área A) | STATUS L70–79, L5128–5162 |
| **P07-A / P07-B** | Política de aliases / target: dependencias abiertas de O3/G1 | Matriz O1–O9 §5.7 |
| **P08** | **DECIDED/RATIFIED — IMPLEMENTATION PENDING**: root única deriva `<root>/.nexo-continuity.json` y `<root>/.nexo-chronicle.json`; sin rutas independientes ni fallback ambiental; Chronicle init separado, append nunca inicializa. Resolver, admisión, separación init/append y path físico de producción pendientes. Frases «OPEN/LAYOUT UNSELECTED» supersedidas | STATUS L3, L12, L526–552, L5256–5266 |
| **P09** | **OPEN/UNKNOWN en cobertura**; universo declarado ratificado (repo/package, entrypoints, hijos, workflows, launchers declarados); loaders dinámicos y consumidores externos UNKNOWN; sin claim universal | STATUS L539–545, L5266 |
| **P-10** | Matriz final histórica; sin estado vigente localizado — UNKNOWN/absorbido por cierre M0 | STATUS L1654 |
| **O1** | **GAP** (BLOCKED durable; estado process-local K2) | Matriz O1–O9 §2 |
| **O2** | **CONTRADICTED-CODE** (predicado PID+edad K3) + GAP de escenario | Matriz §2 |
| **O3** | **DEFINIDO-NO-EJECUTADO** (escenarios); target real **UNKNOWN** | Matriz §2 |
| **O4** | **CONTRADICTED-CODE** (`rm` por nombre tras token, K1) + GAP de seam | Matriz §2; STATUS L70–72 (B2/O4) |
| **O5** | **CONTRADICTED-CODE** (ENOENT borra marca y readmite, K2) + GAP | Matriz §2 |
| **O6** | **GAP** (sin procedimiento de reclasificación aprobado; política manual por incidente ratificada, enforcement GAP = B4) | Matriz §2; A1–A5/B1–B6 §4 |
| **O7** | **UNKNOWN/OPEN** («activo» es histórico); RAW-1 parcialmente verificado, RAW-2 sin validación dinámica (área B) | STATUS L40–55, L79; continuación L71 |
| **O8** | **UNKNOWN** — ver §5 | STATUS L79; matriz §2 |
| **O9 / O9a / O9b / O9c** | **PARTIAL / PARTIAL / GAP / GAP** — ver §5 | Matriz §2–2.1 |
| **G1** (prop. O10) | **GAP** (atribución demostrada para cleanup; no ratificada como obligación nueva) | Matriz §3 |
| **G2/C3** | **Decisión C3 ratificada** (desplazamiento temporal/`nlink` = afectación, 2026-11-07; reconciliado `87decf9e…`); cobertura del oráculo P07-21 por rol **GAP**. No cierra P07-C | STATUS L501–507; matriz §3 |
| **G3** | **PARTIAL** (= O9a–O9c) | Matriz §3 |
| **G4 / G5** | **GAP / GAP** (cuarentena durable; recuperación autorizada). No confundir con G-4/G-5 de STATUS L552 («esta ratificación no cierra G-4/G-5»), cuya definición no se localizó en STATUS — **UNKNOWN** si son los mismos | Matriz §3; STATUS L552 |
| **E1** | Entorno objetivo **identificado** (POCO X7 Pro/Android, R1) | Assessment §2–3 |
| **E2 / E3** | **PARTIAL / NOT CLOSED** con definición y criterio (ver §1, §4) | STATUS L640–663 |
| **E4** | **REAL-DESTINATION POST-WRITE OBJECT CHECK VERIFIED** en alcance limitado (objeto real 2026-11-02); no acredita exclusividad ni durabilidad power-loss | STATUS L634, L665–675; Termux evidence L54–90 |
| **A1–A5** | A1 R1 normativo **ACCEPTED BY OWNER**, evidencia de ventana PARTIAL; A2/A3 actores PARTIAL/UNKNOWN/CONTRADICTED según fila; A5: P09 OPEN/UNKNOWN, O7 UNKNOWN/OPEN | A1–A5/B1–B6 §1–3 |
| **B1** | **UNKNOWN** (fingerprint target incompleto; = O8) | A1–A5/B1–B6 §4, §6 |
| **B2 / B3** | **UNKNOWN/BLOCKING** ambos (B2 CONTRADICTED-CODE/GAP; B3 GAP/CONTRADICTED-CODE) | STATUS L70–72; B1–B6 §4 |
| **B4** | Política ratificada; **enforcement GAP** | B1–B6 §4 |
| **B5** | **GAP/UNKNOWN** (crash consistency; sin secuencia persistente ni crash tests; FS/kernel/fsync unknown) | B1–B6 §4 |
| **B6** | **UNKNOWN/BLOCKING** (cierre conjunto; depende de B1–B5, O7/P09) | B1–B6 §4 |
| **D0–D3** | Históricamente OPEN; D1–D6 de P03/P04 ratificadas (no confundir familias D: decisiones D0–D3 de instance-root vs D1–D6 de admisión/locks). Estado vigente consolidado de D0–D3 no aparece en gates dic — **UNKNOWN** de vigencia, no asumir cierre | STATUS L596, L622, L1205 |
| **FB-01…FB-07** | Bloqueadores finitos históricos: FB-02 **PASS/CERRADO en alcance** (no combinar init Continuity + operación Chronicle en una invocación, STATUS L1040–1042); FB-01 gate ambiental abierto (raíz/destino reales PENDING/UNKNOWN, TOCTOU); FB-03/FB-04 OPEN (writers/launchers E2/E3; estado previo). FB-05…07 sin estado vigente localizado en gates dic — UNKNOWN de vigencia | STATUS L949, L1030–1062, L1285–1298 |
| **RE-01/RE-02** | **IMPLEMENTED / CI-VERIFIED / EXERCISED IN TERMUX** en alcance histórico (launcher dedicado; preflight destino real); no cierran no-bypass P01-G | STATUS L673–705, L4642–4661 |
| **RE-03…RE-09** | RE-03/04 PARTIAL; RE-05 CLASSIFIED/PARTIAL; RE-06 PARTIAL/FAIL-CLOSED; RE-07/08 IMPLEMENTED/CI-VERIFIED (contrato software); RE-09 PARTIAL/TRACEABLE (fotografía 2026-11-02; sin actualización dic localizada) | STATUS L719 |
| **RAW-1** | Guard launcher implementado (modo C, persistencia Lúmina deshabilitada fail-closed) + CI exact-SHA #4641 SUCCESS documental sobre `ac01c1f3…`; anclaje físico futuro (opción A) sin path seleccionado; LP-T5 BLOCKED | STATUS L83–87, L120–131 |
| **RAW-2** | **IMPLEMENTED / STATIC REVIEWED / DYNAMIC VERIFICATION BLOCKED**; política decidida 2026-12-07 (launcher no acepta `NEXO_STATE_PATH`); **cero runs** para SHA objetivo `3475013e…` (registro documental) | STATUS L14–36, L5284–5312 |
| **LP-1…LP-6** | **Ratificadas** como política RAW-1; LP-2/LP-T5 BLOCKED donde se requiera persistencia/anclaje físico | STATUS L120–131 |
| **DISC-08A/B** | **NO LOCALIZADOS** (no demuestra inexistencia); contenido no inventado | STATUS L549 |
| **T-01 / B-DOC-1** | **PARTIAL** (falta constancia DISC-08A/B con fuente exacta) | STATUS L550 |
| **Raíz constitucional / ROOT_READY** | **PENDING/UNKNOWN / no establecido**; commissioning STOP | STATUS L596, L624, L660 |
| **PR #110** | OPEN/DRAFT/NOT MERGED (histórico dic; no tocar) | STATUS L624 y passim |
| **PR #111 / NON_REPETITION_PROTOCOL** | Protocolo **propuesta** en PR #111 OPEN/DRAFT/NOT MERGED; vigente operativamente solo tras integrarse en rama canónica; en esta rama se aplica como disciplina sin afirmar integración. Decisión de integración = propietario | Protocolo L3; STATUS L220, L5247–5253 |
| **Decisión STATUS L415** | Pendiente del propietario: si la revisión suplementaria de ChatGPT (R-TEST-09) basta como revisión independiente o se requiere además Claude | STATUS L405–417 |
| **Delta HEAD** | `3475013e… → 14419197…` **sin reconciliar documentalmente** (0 menciones de `14419197` en STATUS, verificado por grep en esta misión); no puede afirmarse solo-documental ni equivalencia de árbol | Informe L79; continuación L68 |
| **`package-lock.json`** (Codespace Kevin) | No rastreado, ausente en HEAD, sin `.gitignore` raíz; origen exacto **UNKNOWN** (probable `npm install`); NO tocar | Handoff §4; informe L101–103 |

## 3. Búsqueda exhaustiva E2/E3/O8/O9 (comandos y resultados)

**EVIDENCIA (árbol HEAD, lectura plana):** barrido de texto de 3.263 archivos del árbol de trabajo (excluidos `.git` y `world-state.json` >2 MB) con regex `\bE2/E3\b`, `\bE2\b`, `\bE3\b`, `\bO8\b`, `\bO9\b`, `\bE1\b`, `\bE4\b`:

- `E2/E3`: 351 ocurrencias en 73 archivos (STATUS 135; handoff BUILD 2026-12-04: 22; evidencia Termux 2026-11-02: 10; matriz P01: 9; perfil POCO: 9; assessment E2/E3: 7…).
- `E2`: 824 en 193 archivos; `E3`: 583 en 126 — inflados por la colisión con casos E1–E8 de P01-G y por investigación histórica en `docs/nexo/` (namespace ajeno a M0).
- `O8`: 107 en 31 archivos (STATUS 40; handoff BUILD 17; handoff canónico 6; matriz O1–O9: 3; A1–A5/B1–B6: 3).
- `O9`: 139 en 27 archivos (STATUS 35; handoff BUILD 18; matriz O1–O9: 8).
- Definiciones localizadas: E2/E3 en STATUS L640–663 + Termux evidence L1–52 + assessment §2; O8/O9 en matriz O1–O9 §2 (O8 «la garantía corresponde al entorno R1 real»; O9 «persistencia de negocio y estado de admisión no se confunden», subcriterios O9a–O9c).
- `bfb08abd` / `8478f644` / `9deb79f4` (P01-G preparación autorizada): **0 ocurrencias** en `NEXO_NCS/` ni en handoff/informes — coherente con que es autorización externa posterior (2026-12-12), no registrada en el repo HEAD.
- `14419197`: **0 ocurrencias** en STATUS — confirma delta HEAD sin reconciliar.

**UNKNOWN:** contenido de ramas locales `ncs-*` no buscado por la limitación de método (sin `git grep`). Las definiciones halladas en HEAD bastan para refutar «sin definición canónica»; una definición distinta en otra rama, si existiera, sería discrepancia a reconciliar, no evidencia de ausencia.

## 4. E2/E3 — estado, evidencia, faltante, criterio de cierre

**Definición/criterio (EVIDENCIA, STATUS L642–658):**
- **E2 control de escritores:** E2.1 regla de autorización (R1 ACCEPTED: propietario único lanzador autorizado, sesión Termux interactiva manual) y E2.5 límite de confianza R1 (ACCEPTED: excluye OS comprometido/root y procesos maliciosos mismo UID) están aceptados; E2.2 control sesiones/procesos, E2.3 rutas heredadas/callers, E2.4 actores locales/servicios/automatizadores = **PARTIAL** (capturas instantáneas no prueban continuidad temporal; separación de imports ≠ exclusividad operacional). Cierre: escritores legítimos relevantes clasificados y, durante la ventana R1, bajo control del propietario o en exclusiones expresas; actor relevante no clasificado/no controlado ⇒ UNKNOWN-STOP. No se exige inexistencia universal.
- **E3 control de relanzadores:** E3.1 boot (`~/.termux/boot` ausente en snapshot), E3.2 scheduler (`termux-job-scheduler --pending`: No jobs found), E3.3 automatizadores (no detectados, visibilidad limitada), E3.4 servicios (ssh-agent/sshd marcador down, supervisor no demostrado), E3.5 disparadores indirectos (perfiles sin referencias Nexo) = **PARTIAL**; E3.6 workflow Actions clasificado remoto (no prueba inactividad). Cierre: mecanismos relevantes clasificados con evidencia suficiente de control/exclusión en ventana; mecanismo ambiguo ⇒ UNKNOWN-STOP.

**Evidencia existente:** aceptación R1 del propietario (2026-11-02), inventarios puntuales Termux, publicación real restringida completada + E4 verificado en alcance (STATUS L665–675) — que **no** cierra E2/E3 (L659, L705). Trazabilidad A1–A5 §8.4 lista la evidencia invocation-bound ausente: destino/objeto exactos, launcher y árbol de proceso efectivo, entorno del hijo (no solo shell padre; captura UNSET de RAW-1/RAW-2 no satisface), RAW-1 no lanzado o path incapaz de resolver al perímetro, ausencia de actor no controlado durante la ventana.

**Faltante:** evidencia sostenida ligada a **una ventana R1 concreta y al mismo SHA/target**; sin ella E2/E3 permanecen PARTIAL por definición, no por falta de criterio. **Autorización requerida:** captura read-only futura del propietario ligada a ventana (sin repetir censo genérico ni bootstrap; protocolo STATUS L659). **Siguiente acción mínima:** ninguna ejecución; corregir el registro que dice «sin definición» y, cuando Kevin autorice ventana, aplicar el protocolo ya definido. No repetir inventario genérico (NON_REPETITION §4).

## 5. O8 y O9 — estado, evidencia, faltante, criterio de cierre

**O8 UNKNOWN (EVIDENCIA):** definición matriz §2: «la garantía corresponde al entorno R1 real»; escenario P07-22 (UIDs/permisos solo si verificados); oráculo: fingerprint reproducible asociado al SHA; dependencia: E2/E3 PARTIAL + R1 aceptado (límite, no prueba). Equivale a B1 (A1–A5/B1–B6 §4, §6): target histórico `$HOME/.nexo-continuity.json`, root canónica `/data/data/com.termux/files/home`, archivo regular/no symlink, UID Termux 10378, modo 0600, 283 bytes, SHA-256 preservados (2026-11-02), Android 16/API 36, contexto SELinux observado. **Faltante:** `st_dev/st_ino`, mount ID/namespace, filesystem y opciones de montaje, kernel/runtime exactos, vínculo completo al mismo SHA y ventana R1, continuidad simultánea R-OBJ/R-NAME, durabilidad fsync(file)/fsync(directory)/power-loss (B5). Sin prueba de durabilidad ante crash del target. **Criterio de cierre:** fingerprint completo reproducible ligado a SHA+ventana + evidencia fsync/power-loss admisible; CI/scratch no sustituyen target Android/Termux. **Autorización:** captura read-only del propietario ligada a ventana; prohibido volver a publicar/leer/modificar el objeto protegido. **Siguiente acción mínima:** reutilizar evidencia preservada; pedir solo los campos faltantes en la próxima ventana autorizada, sin repetir fingerprint histórico parcial.

**O9 PARTIAL (EVIDENCIA):** definición matriz §2–2.1: no confundir persistencia de negocio con estado de admisión. O9a PARTIAL (commit registrado independiente; `persistenceStatus` ≠ `lockRelease` en rutas observadas), O9b GAP (release no debe deducir readmisión; K1), O9c GAP (readmisión solo tras procedimiento aprobado; depende de O6). Dependencias: P03/P04 enforcement pre-read pendiente, P05 OPEN, O4/O6. **Criterio de cierre:** oráculos separados por subproceso demostrados con ejecución (fallo de release tras commit exitoso; reintento por nombre rechazado; readmisión rechazada sin procedimiento), no solo campos presentes. **Autorización:** mecanismo/procedimiento aprobados antes de harness; ninguna prueba sin autorización separada. **Siguiente acción mínima:** ninguna ejecución; mantener PARTIAL y no promover por la sola separación de campos observada.

## 6. P01-G y preparación autorizada (bfb08abd)

**EVIDENCIA documental:** mecanismo no-bypass ratificado; guard implementado en raíces declaradas/sintaxis reconocida; revisión Claude REQUEST CHANGES sobre `d3474436…` (aserciones E1–E8 no específicas, STATUS L163–168) y **APPROVE acotado a especificidad E1–E8** sobre código/tests `40abc93d57d672afaabffeb398b37ed4a8e7b899`, blob guard `aca865e7fdc13f2375fb46cc1c9db775e7e22dca` (L141); CI determinista #4636 SUCCESS sobre `58c8683d…` (L142, compare solo-documentos desde `40abc93…`). Adjudicación conservadora: validación determinista PASS en alcance, **P01-G no CLOSED** hasta reconciliar criterios canónicos restantes; frontera no-bypass API/P09 sigue GAP/UNKNOWN (loaders reflectivos/calculados, consumidores externos fuera del universo demostrado).

**Preparación autorizada 2026-12-12 (memoria, no repo):** solo preparación de validación aislada bajo 10 condiciones de Kevin; SHA autorizado confirmado `bfb08abdb3e6c8428a4b38e7e6bb68ecfd9980c8`, tree esperado `8478f6443e97b0104c0bd013df39b0f7887fcf07`, guard blob esperado `9deb79f49ba9cb6950c7a544406342b530cb9fd3`; `40abc93`/`aca865e7` son revisión histórica, **no usar** para esa validación; sin `npm test` todavía; primera prueba solo `node --check` sobre el guard tras verificar integridad (SHA-256 del archive + manifiesto `git ls-tree -r` + tree/blobs); cualquier discrepancia = detenerse y reportar; sin PASS ni cierre P01-G. En esta misión: archive+manifiesto **no recibidos** (0 ocurrencias en repo/fuentes, §3) ⇒ estado: **preparación autorizada, ejecución no iniciada, UNKNOWN** hasta recepción. **Siguiente acción mínima:** esperar archive+manifiesto de Kevin; verificar integridad antes de cualquier ejecución; no sustituir por el clon HEAD ni por CI histórico.

## 7. CI/workflows — runs documentados por SHA (evidencia solo documental)

Sin GitHub API en esta misión (403 histórico, continuación L15): todo run citado es registro en STATUS/handoff, no reverificación. Workflows en HEAD: 29 archivos en `.github/workflows/` (el informe 2026-12-11 contó 30; discrepancia menor sin reconciliar — UNKNOWN si cambió el árbol o el conteo). `nexo-deterministic-tests.yml` declara `workflow_dispatch` además de push a `main`, `ncs-clean-architecture`, `ncs-m0-p01g-no-bypass-implementation-2026-11-28` (leído en HEAD); su `npm test` incluye el test RAW-2 según informe L80/L90.

| Run (documental) | SHA exacto | Resultado | Alcance / límite |
|---|---|---|---|
| 9/9 check-runs (det. `46328077992`, integrado `46328078124`) | `860062859b95b59265e6f1f8d0c9a3bec736a791` | SUCCESS | P01-G R-TEST-09; solo ese SHA/universo (STATUS L388–443) |
| 9/9 (det. `46521183256`, integrado `46521183437`) | `412a062b74f03b2662b34d5011887fcccaf8ba2c` | SUCCESS | R-TEST-10/11 resueltos en ese SHA (L346–367) |
| #4635 `47481071757` | `d59e2b14f5870470da7dc72d9b5a42a75ad7f263` | SUCCESS | Determinista P01-G; no transferir a `89019598…` ni futuros (L273–291) |
| 3 runs adyacentes push (p. ej. `47578659877`) | SHA de código/tests de la corrección template (checkpoint dic-05) | SUCCESS | **Ninguno ejecuta guard P01-G ni `npm test` completo**: señales adyacentes, no aceptación (L172–182) |
| #4636 `47587724371` workflow_dispatch | `58c8683df8d28b72164e1826195ef16a23cb49d2` | SUCCESS | `npm test` + guard + cleanup; árbol código/tests = `40abc93…` + docs (L142, L4940) |
| #4637 `47734997293` | `907b15bce5ddf0d1448f09679a7aae9aab7189a5` | **FAILURE** | Harness esperaba contrato MEMORY_PATH obsoleto; corregido después (L103) |
| #4640 `47735884636` | `89110351db5e1906283dc1fe90945edb6a68ac6f` | **FAILURE** | Contaminación stdout npm en harness RAW-1 (informe L95) |
| #4641 `47736651085` workflow_dispatch | `ac01c1f31ac663a8f35b4cffbd6bf0f4afeba056` | SUCCESS | RAW-1 modo C; no cierra O7/P07-C/P05/P09/M0 (L83–87) |
| RAW-2 | objetivo `3475013e0d461f439748ed689825179f981fa97c` (runtime `c1addf63…`) | **cero runs/checks registrados** | Solo revisión estática; ruta documental de bloqueo cuestionada: existe `workflow_dispatch` ya usado en esta rama (informe L80), pero un dispatch correría sobre HEAD actual, no sobre el SHA objetivo sin equivalencia de árbol demostrada (delta HEAD sin reconciliar) |

**Falsos PASS transversales (síntesis):**
1. CI de otro SHA ≠ CI del SHA evaluado (ejemplos explícitos STATUS L231, L259: run `47481071757` no cubre `89019598…`; commits documentales posteriores no están probados por CI, L443).
2. Señales adyacentes (3 workflows sin guard/`npm test`) ≠ aceptación P01-G (L172–182).
3. APPROVE E1–E8 (templates) ≠ gates E2/E3 (§1); revisión suplementaria ChatGPT ≠ revisión Claude designada (decisión L415 pendiente).
4. Evidencia documental (ratificación, matriz, assessment) ≠ evidencia dinámica (ejecución ligada a SHA/comando/entorno); matriz O1–O9: «ningún estado es PASS, TESTED ni CI-VERIFIED».
5. E4 verificado / publicación real completada ≠ E2/E3 cerrados ni durabilidad power-loss (STATUS L659, L689).
6. RAW-1 CI #4641 ≠ RAW-2 validado ni O7 cerrado; la prueba RAW-2 histórica usaba path sandbox legítimo y no probaba exclusión del path protegido (L49–55).
7. Captura puntual (procesos, UNSET, no jobs) ≠ control sostenido de ventana (E2.2/E3.x PARTIAL).
8. Codespaces/VM Snow ≠ R1; resultados no transferibles entre entornos (handoff §5; memoria).

## 8. Dependencias entre gates (EVIDENCIA documental)

- **P07-C** ← B2 (O4/G1) + B3 (O1/O2/O5) + mecanismo seleccionado (ninguno) + O8/B1 (target) + P09 (cobertura). B6 cierre conjunto ← B1–B5 + O7/P09.
- **O7** ← P09 cobertura + RAW-1 (hecho en alcance) + RAW-2 validación dinámica + anclaje/entorno + separación física alias/TOCTOU (no probada). **P09** ← loaders dinámicos/consumidores externos UNKNOWN + frontera API P01-G.
- **O8/B1/B5** ← E2/E3 ventana + fingerprint completo R1; **E2/E3** ← ventana R1 concreta invocation-bound (A1–A5 §8.4) y, para E2.3, clasificación de rutas RAW/P09.
- **O9** ← P03/P04 enforcement + P05 + O4/O6; **O6/G5/B4** ← procedimiento propietario aprobado + enforcement; **G4** ← O1+O5+G1+ mecanismo cuarentena.
- **P05** ← enforcement durable/interproceso conforme P05-C (mecanismo no seleccionado); **P08 implementación** ← resolver/admisión/init-append + path físico (decisión propietario) y no resuelve RAW-2 ni destino Lúmina.
- **P01-G cierre** ← adjudicación criterios residuales + P09 + preparación/validación `bfb08abd…` (sin `npm test` hasta aprobación) + decisión L415 si aplica.
- **Todo cierre M0** ← delta HEAD reconciliado (atribución de evidencia entre SHA) + CI exact-SHA del árbol final + acta criterio por criterio; PR #111 integración es decisión documental separada, no gate técnico (protocolo §8).

## 9. Autorización requerida y siguiente acción mínima por gate abierto (resumen)

| Gate | Autorización requerida | Siguiente acción mínima |
|---|---|---|
| Delta HEAD `3475013e→14419197` | Ninguna nueva: método (a) ya elegido por Kevin | Recibir salida compare Codespaces; reconciliar rutas/blobs antes de atribuir evidencia |
| RAW-2 dinámico | Expresa separada (dispatch = escritura Actions) tras equivalencia de árbol | No despachar aún; primero delta HEAD |
| E2/E3 | Ventana R1 read-only del propietario | Corregir registro «sin definición»; aplicar protocolo STATUS L659 en ventana autorizada |
| O8/B1/B5 | Captura read-only ligada a ventana | Pedir solo campos faltantes; no repetir fingerprint parcial ni tocar objeto protegido |
| O9/O6/G4/G5/B4 | Procedimiento propietario + mecanismo | Ninguna ejecución; mantener PARTIAL/GAP |
| O1–O5/G1/B2/B3/P05/P07-C | Selección de mecanismo + autorización específica (área A) | Ninguna implementación; no inventar primitiva |
| O7/P09/P01-G | Adjudicación criterios + validación `bfb08abd` según 10 condiciones | Esperar archive+manifiesto; verificar integridad; sin `npm test` |
| P08 implementación | Path físico + autorización implementación | No reabrir ratificación; no confundir con RAW-2 |
| P03/P04 enforcement | Autorización técnica acotada | Mantener D1–D6 ratificadas/enforcement pendiente |
| DISC-08A/B, T-01 | Fuente exacta del propietario/archivo | No inventar contenido; PARTIAL |
| PR #111, decisión L415, G-4/G-5 identidad, P-06/P-10/D0–D3/FB-05…07 vigencia | Decisión/aclaración propietario | Registrar UNKNOWN; no asumir cierre ni vigencia |
| Raíz constitucional/ROOT_READY | Decisión propietario (fuera de esta misión) | STOP se conserva |

**Conclusión de área:** M0 INCOMPLETE con gates conservadores intactos. El hallazgo transversal es documental: E2/E3 y O8/O9 **están definidos** (STATUS L640–663; matriz O1–O9 §2); lo que falta es evidencia de ventana/target/ejecución ligada a SHA exacto, no criterios. Ningún CI documental citado cubre el SHA objetivo RAW-2 ni el HEAD `14419197…`; transferirlo sería falso PASS.
