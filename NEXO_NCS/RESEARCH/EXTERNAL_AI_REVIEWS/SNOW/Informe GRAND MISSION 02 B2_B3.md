# NCS B2/B3 — Deep Technical Investigation (GRAND MISSION 02, 2026-12-18)

Investigación READ-ONLY. Sin código ejecutado, sin tests, sin CI, sin R1, sin stores, sin mecanismo seleccionado. Análisis estático ≠ exploit reproducido. P07-C UNKNOWN/BLOCKING; B2 NO DEMOSTRADO; B3 AUSENTE; M0 INCOMPLETE; `authorization: NOT_EVALUATED`; UNKNOWN-STOP preservado. Detalle línea a línea en `fragments/01–04` que acompañan este informe.

## 1. Resumen ejecutivo
- **Retry race (nuevo, acotado con precisión):** el catch sin filtro de Continuity (`continuity-store-internal.mjs` blob `129ece5a…` L67–92, catch L74) dispara un segundo `rm` recursivo por nombre sin releer token ni identidad: defecto de diseño **DEMOSTRADO** por análisis estático. Pero la destrucción de un sucesor legítimo no es incondicional: con `force:true` la mera ausencia no rechaza el primer `rm`, y un fallo sin efecto con B cooperativo no crea sucesor porque el nombre sigue ocupado. Exige una condición exacta α/β/γ/δ (§7). Manifestación runtime **UNKNOWN**, no ejecutada.
- **B2 NO DEMOSTRADO:** identidad de ruta re-resuelta en cada syscall, sin identidad de objeto (sin dirfd/fd/`ino`/`nlink` en `src/nexo`); conjunto destruido ≠ validado; garantías imposibles con la arquitectura actual enumeradas en §5.
- **B3 AUSENTE:** lo que sobrevive a la muerte del propietario es un residuo interpretado por PID+edad (`mtime`, no `createdAt`), cuya desaparición readmite; 14 causas de ausencia indistinguibles, solo 1 legitima AVAILABLE (§6).
- **Alternativas:** no existe compare-and-unlink en Linux/POSIX; contra actor activo mismo-UID no hay prevención en el FS, solo detección/fail-closed; `renameat2` probablemente permitido en Android 16 (Bionic API 30), `openat2` sin wrapper → hipótesis SIGSYS; todo UNKNOWN en R1 hasta sonda (§10).
- Ningún requisito se cierra con esta misión. La decisión que desbloquea todo lo demás es el **claim de actores** del propietario.

## 2. Commits y blobs examinados
- Rama investigación `ncs-m0-closure-intelligence-mission-2026-12-17` @ `361a2c6b8131f44668a387bc9a6ea33a29d54194`; checkpoint `NCS_CONTINUITY_ADJUDICATION_CHECKPOINT_2026-12-17.md` blob `14889b6ee3f4d66d0f9b4d7b49e7abece890c3`; informe Misión Nocturna blob `b88d6f69…`. Inventario carpeta: 21 archivos (20 del checkpoint + checkpoint).
- Rama fuente canónica `ncs-m0-p01g-template-interpolation-fix-2026-12-05` @ `e91212f4705ceac9842ed0580af80da4542146c6`, sin cambio; código idéntico a snapshot `14419197…` (delta solo documental, reconciliación previa).
- Código: `src/nexo/core/continuity-store-internal.mjs` blob `129ece5a2cd3d7cbe05e6cdac1dc7be653eb46d7`; `src/nexo/core/chronicle-store.mjs` blob `59d2fdebbcd6ddfb3bbe9524d8da7f52397b4e3a`. Tests: continuity `5c622a3c…`, chronicle `8e182932…`. Specs: normative delta `7a6fcd2e…`, decisiones D1–D4 `6cc5b214…`, design package `23d37c07…` (detalle fragmento 03 §1).
- Limitación: un área no pudo reverificar blobs contra el checkpoint por bloqueo automático de git en su entorno; sus blobs son los registrados en fuentes previas verificadas y lo demás va UNKNOWN (fragmento 03). Las demás áreas sí verificaron sobre `14419197`/checkpoint.

## 3. Metodología
Cuatro investigaciones paralelas (retry+B2, B3, specs/oráculos/pruebas, alternativas con literatura primaria) sobre checkpoint + código + specs, sin repetir GRAND MISSION 01 ni la auditoría general (registro de no-repetición del checkpoint §9 respetado). Cada afirmación: ruta, blob, líneas, nivel DEMOSTRADO/PARCIAL/UNKNOWN/NO DEMOSTRADO.

## 4. Modelo de amenazas
Tres modelos de actor: **cooperativo** (solo código Nexo, sin fallos de limpieza externos), **desviado** (procesos/scripts que tocan el namespace sin intención hostil: limpieza operativa, `simulate.mjs`, removedores), **activo mismo-UID** (escritura deliberada en el directorio). Cuatro subproblemas: S1 identidad, S2 liberación sin destruir sucesor, S3 exclusión viva, S4 estado durable/descubrimiento. Límites estructurales: sin compare-and-unlink; permiso sobre directorio manda intra-UID (sticky bit inútil); locks advisory; ausencia total indistinguible de instalación nueva sin ancla externa declarada. El claim de actores aún no está firmado por el propietario (UNKNOWN-STOP §8.2 del checkpoint): toda garantía debe leerse condicionada a ese claim.

## 5. Análisis B2
Modelo completo en fragmento 01 §2: tabla objetos/roles/lifecycle (padre, store, lock, owner, temporal estable, legacy, temporal único) contra APP-OWNER/R-OBJ/R-NAME/C3; sustitución/alias por clase final/padre/hijo (symlink, hardlink, namespace con doble lock, desplazamiento temporal); carreras por fase adquisición/validación/liberación/recuperación/publicación.
- **Existentes (solo cooperativas acotadas):** mkdir atómico de adquisición, token comparado antes del primer rm, exclusión entre cooperativos que respetan el protocolo.
- **Faltantes:** identidad de objeto ligada a la operación admitida (APP-OWNER), igualdad conjunto validado = destruido, centinelas R-OBJ/R-NAME/nlink, revalidación en retry.
- **Imposibles con arquitectura actual:** compare-and-unlink por path con `fs/promises`; APP-OWNER desde token/nombre/PID/edad/hash solos (ratificado insuficiente); prevención frente a RAW mismo-UID; distinguir reclasificación O6 de desaparición por ENOENT; igualar conjunto validado y destruido recursivo por nombre.

## 6. Análisis B3
Detalle fragmento 02. Verificado: Set process-local por path léxico (C L13, alta L85; Chronicle ni eso); `not_owned` no marca y `readLockOwner` colapsa errores en `null` (C L30–39); stale PID+edad 60 s con edad = `mtime` del directorio (C L126/L133–135), `createdAt` escrito (C L54) y nunca leído; sin fsync en `src/nexo` (solo comentarios de no-claim C L323/H L202) — atomicidad de rename ≠ durabilidad, resurrección de lock liberado y retroceso de revisión no excluidos; ENOENT readmite en 6 rutas inventariadas, la literal marca Set + ENOENT ⇒ adquisición (C L43–51, comentario L49 presume O6 sin evidencia); bootstrap revisión 0 (C L431–445) sin distinguir virgin de historia perdida. Cortes de release R0–R12, tabla de 23 escenarios y 14 causas de ausencia: **ausencia es observación de presente, AVAILABLE es afirmación de historia**; sin registro durable previo a la I/O, ausencia no puede significar AVAILABLE. Garantía BLOCKED durable: **NO DEMOSTRADO / AUSENTE**.

## 7. Análisis específico del retry race
Secuencia: A valida token → primer `rm` rechaza (catch L74 sin filtro) → nombre liberado/sustituido → B adquiere legítimamente → A segundo `rm` recursivo sin revalidar destruye lock de B y reporta `released_after_retry`, borrando su marca; B carga con `not_owned`.
- **Condiciones exactas (una de):** α) primer `rm` libera el nombre y aun así rechaza (construible con `fsModule` inyectado; con `fs` real en R1 UNKNOWN); β) removedor externo/operativo libera entre fallo y retry y B gana (código contempla limpieza externa L49; `simulate.mjs` L74 removedor concreto si comparte namespace); γ) desplanificación de A entre liberación y catch/retry; δ) sustitución previa. Sin adversario en α/β/γ.
- **Ventanas:** T1 lectura→primer rm, T2 dentro del recorrido recursivo (hijos insertados/hardlinks, C3 por `nlink`), T3 fallo→segundo rm (sin ni comprobación de cadena), T4 dentro del segundo recorrido (B a medio adquirir).
- **Si se manifiesta:** rompe O4/R-OBJ y APP-OWNER, exclusión mutua (C entra mientras B opera; temporal estable compartido ⇒ lost update), veracidad del resultado, D4/O6, y compone con readmisión por ausencia.
- **Alcance:** retry sin revalidar **solo Continuity** (grep `src/nexo`+`scripts`); Chronicle un solo `rm` sin reintento ni registro (L74–85); `simulate.mjs` reclama stale sin token. La clase «destrucción por nombre sin identidad» cubre los tres locks y seams de temporales/publicación.
- **Refutación:** diseño solo lo refuta un cambio de código (revalidación+identidad, aún con TOCTOU residual); manifestación la refutaría evidencia de que α–δ son imposibles en el target con `fs` real, hoy UNKNOWN. Tests actuales L409–501 no pueden detectarla: inyectan la clase que no crea sucesor y asertan ausencia final, oráculo no discriminante. Oráculo propuesto: barrera determinista + sucesor real + identidad/nlink; predicción estática contra blob actual: FAIL, sin ejecutar.

## 8. Matriz de oráculos
Completa en fragmento 03 §2 para R-OBJ, R-NAME, APP-OWNER, O1–O9, C3/G2, crash consistency, independencia de lectura, protección lock sucesor (incl. retry-race) y BLOCKED durable; por criterio invariante, escenario adversarial, resultado esperado, evidencia observable, condición de fallo y qué no puede concluirse. «Crash consistency / independencia de lectura / protección sucesor» no existen como criterios nombrados: derivación etiquetada desde O1/O2/O5/O9/P07-19/C3. Estado O1–O9: ninguna fila PASS (O2/O4/O5 CONTRADICTED-CODE, O1/O6 GAP, O7/O8 UNKNOWN, O9 PARTIAL).

## 9. Evaluación de pruebas existentes
Fragmento 03 §3 por blob. Cubren: owner malformado/oversized, stale por predicado PID+edad, espera interproceso, cleanup retry con fs inyectado, separación persistencia/release (O9a); `temporary-cleanup-bounds` solo cota de enumeración; `repair-settlement-crash-cuts` no es crash del dueño del lock; el SIGKILL existente es watchdog del contender, no muerte del poseedor. No prueban: sustitución token→`rm`, centinelas/R-OBJ/R-NAME/nlink, crash+reaping+lector independiente, durabilidad, sucesor. Casos conceptuales nuevos listados sin ejecutar, retry-race sucesor prioritario.

## 10. Alternativas técnicas comparadas
Fragmento 04: 23 alternativas en tabla sin ranking, cada una con garantía/no-garantía, supuestos, Android/Termux/Node, riesgos, mismo-UID y evidencia para aceptarla; 19 fuentes primarias. Síntesis: S2 es el subproblema más dependiente del claim (C3 + actor); patrones de liberación contra C3: objeto permanente (sin sucesor, residuo), cuarentena rename+verificar (desplaza: choca C3, restauración no garantizada), EXCHANGE (igual), generaciones+tombstones, unlink directo (solo defendible bajo claim cooperativo). S4 tiene sustratos maduros (rename+fsync, journal, objetos por hash, SQLite WAL) cuyo coste es disciplina de orden y evidencia en target. S3 por kernel exige addon/helper o fencing atómico con el efecto. S1 contra activo mismo-UID solo se detecta. Corrección de plataforma: `renameat2` en Bionic desde API 30, probablemente permitido en Android 16; `openat2` sin wrapper, hipótesis SIGSYS; `node:sqlite` en Termux UNKNOWN. Ninguna alternativa aprobada ni ordenada por preferencia.

## 11. Hallazgos confirmados
Retry sin revalidar con catch sin filtro (diseño); B2 sin identidad de objeto; B3 sin registro durable (Set local, PID+`mtime`, sin fsync, ENOENT readmite, bootstrap 0); tests sin oráculo discriminante para sucesor/sustitución/crash del poseedor; specs P07 V2.2+V2.3/APP-OWNER/C3 ratificadas como contrato documental 2026-11-27 sin mecanismo seleccionado; límites estructurales POSIX/Android citados.

## 12. Hipótesis no demostradas
Manifestación runtime del retry race con `fs` real en R1 (α); bypass real vía P01-G (fuera de alcance, checkpoint §5); disponibilidad en R1 de `renameat2`/`openat2`/`node:sqlite`/WAL; comportamiento power-loss del almacenamiento del POCO; que `simulate.mjs` comparta namespace en producción.

## 13. Evidencia faltante
Claim de actores firmado; oráculo B2/B3 ejecutado con sucesor real y centinelas; crash real del poseedor por corte con reaping y lector independiente; sonda target autorizada (syscalls, sqlite, fsync) en hijo desechable; niveles de durabilidad en R1; reverificación de blobs spec contra checkpoint en el área bloqueada; ventana R1 E2/E3/O8; reconciliación U2.

## 14. Riesgos residuales
Destrucción de sucesor y lost update si α–δ ocurren; readmisión silenciosa tras desaparición; timeout perpetuo por PID reutilizado/zombie; resurrección de lock liberado tras power loss; doble lock por alias de namespace; falsa confianza por tests que asertan ausencia.

## 15. Recomendación técnica
Análisis, no decisión: primero claim+oráculos (checkpoint §9.1), después sonda target, solo entonces mecanismo. No aplicar «rechequear token» como fix rápido: deja TOCTOU y no crea identidad. Cualquier diseño futuro debe declarar qué subproblema (S1–S4) resuelve, bajo qué actor, y qué no garantiza.

## 16. Condiciones para una futura autorización
Claim B2/B3 firmado (actores, namespace, lifecycle, durabilidad); matriz de oráculos §8 aprobada; sonda R1 acotada autorizada con SHA/entorno exactos; revisión independiente; CI exact-SHA tras implementación; sin ampliar a M1/STEP 7 ni efectos protegidos.

## 17. Handoff para la siguiente sesión
Partir de este informe + checkpoint `14889b6e` + fragmentos 01–04; no repetir inventario ni auditoría sobre blobs idénticos. Siguiente trabajo mínimo seguro: adjudicación documental del claim y oráculos (sin código), en paralelo revisión documental P01-G R1–R8/N1–N12. Subida de este informe a GitHub: **pendiente de Kevin** en carpeta nueva bajo `NEXO_NCS/RESEARCH/EXTERNAL_AI_REVIEWS/SNOW/`; tras la subida, Snow verifica commit, blob y enlace. No se declara verificación remota en este documento.
