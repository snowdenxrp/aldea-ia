# NCS M0 — B2/B3: cruce de decisiones ratificadas y evidencia pendiente

**Fecha:** 2026-11-29  
**Rama:** `ncs-m0-p09-pre-read-admission-implementation-2026-11-29`  
**Tipo:** reconciliación documental focalizada; no selecciona mecanismo ni demuestra ejecución.  
**Propósito:** aplicar las decisiones del propietario del 2026-11-27 a los gates B2/B3 y a O1/O2/O4/O5/O6 sin repetir el inventario estático ni el análisis de crash cuts.

## 1. Fuentes primarias y precedencia

| Fuente | Identidad | Autoridad / uso |
|---|---|---|
| Ratificación P07 V2.2+V2.3 | `DECISIONS/NCS_M0_P07_V22_V23_OWNER_RATIFICATION_2026-11-27.md`, blob `3bcdcc4e547ea4e59deb8a794e8eb48e158e1e94` | Contrato documental V2.2 base + V2.3 delta en los puntos corregidos. No selecciona mecanismo ni cierra gates. |
| Decisiones P07-A / O6-G5 / APP-OWNER / residuos | `DECISIONS/NCS_M0_P07_A_P05_O6_OWNER_DECISIONS_2026-11-27.md`, blob `6cc5b21448abc3d31e284aebda0d1b7be3e32514` | Política de raíz única/aliases, autoridad manual por incidente, atribución estricta y retención indefinida. |
| Trazabilidad O7/P07-C/P05 | `BUILD/NCS_M0_O7_P07C_P05_TRACEABILITY_EVALUATION_2026-11-27.md`, blob `ad12193e2e2f1bd9ebd3428d47a1e33b103ddcb9` | Hallazgos estáticos y gaps B1–B5/O1–O9 ligados al snapshot `d8b5ca8`; no proyectar a otro SHA. |
| Suficiencia B2/B3 | `BUILD/NCS_M0_B2_B3_CANDIDATE_SUFFICIENCY_REVIEW_2026-11-28.md`, blob `e5e828c92132eac56f21cd5d2d73277a36175a3b` | Comparación de familias de mecanismos; ninguno satisface B2+B3. |
| Cortes de crash | `BUILD/NCS_M0_COMPOSED_ADMISSION_CRASH_CUT_ANALYSIS_2026-11-28.md`, blob `1c700c023061239819e52c8a6a48a5d11a37747c` | Modelo adversarial de composición; hipótesis, no arquitectura. |
| Política P05-C | `BUILD/NCS_M0_D2_P05_POLICY_C_TECHNICAL_DEFINITION_2026-11-03.md`, blob `97e24c03d2c63dbab025a8a9912d788a63d9c125` | C ratificada posteriormente por acta del 07-11; P05 sigue OPEN por falta de enforcement/resolución/evidencia. |

**Corrección de precedencia:** cualquier texto histórico en artefactos anteriores que diga P07 V2.3 «no ratificada» queda supersedido por el acta primaria del 27-11. La ratificación documental no autoriza una primitiva ni cambia `authorization: NOT_EVALUATED`.

## 2. B2 — cleanup/release replacement-safe

### Contrato aplicable ya ratificado
- P07 V2.2+V2.3 exige distinguir identidad del objeto (`R-OBJ`) y continuidad del nombre/namespace (`R-NAME`), así como observar el seam real inmediatamente antes de la syscall destructiva.
- APP-OWNER debe vincular el objeto exacto con la operación admitida, rol y lifecycle. FS-OWNER (UID/GID/mode/ACL/permisos) es una capa distinta; ninguna sustituye a la otra.
- Cualquier desplazamiento temporal del nombre protegido o modificación de `nlink` del objeto protegido cuenta como afectación aunque después se restaure.
- Si no se demuestra atribución e identidad del objeto realmente afectado, se conserva el residuo y el estado permanece UNKNOWN/BLOCKED.
- Durante M0 los residuos ambiguos se retienen indefinidamente. No TTL, cuota, purga automática ni cleanup por nombre/PID/token/edad.

### Evidencia que ya existe
- La evaluación estática del snapshot `d8b5ca8` identificó seams de validación de token y cleanup posterior por path en Continuity/Chronicle, sin vínculo atómico demostrado entre objeto validado y objeto eliminado.
- La evaluación B2/B3 concluyó que Node path APIs, dirfd/openat2 aislado, locks advisory, lock file/PID/TTL y combinaciones parciales no satisfacen APP-OWNER + operación destructiva replacement-safe.
- La composición dirfd + lock de kernel + estado persistente sigue siendo solo candidata de investigación; dirfd no crea compare-and-unlink y la serialización solo cubre participantes demostrablemente COVERED.

### Evidencia que falta
1. Baseline de código limpio y acordado que contenga los cambios M0 pertinentes; el snapshot `d8b5ca8` no se presume HEAD actual.
2. Runtime/Node/libuv y syscall destructiva efectiva en el target R1; identificar el seam interno real (no un hook externo del harness).
3. Oráculo que demuestre que el objeto comprobado es exactamente el objeto afectado, con R-OBJ/R-NAME, fd/nlink/centinelas y APP-OWNER/FS-OWNER separados.
4. Prueba adversarial de reemplazo en el seam real y clasificación previa del actor (COVERED/RAW/PRIVILEGED/UNCLASSIFIABLE).
5. Cobertura de todos los participantes relevantes antes de extender el claim más allá del actor probado.

**Disposición B2:** UNKNOWN/BLOCKING. La política de retención sí está ratificada; no existe evidencia de enforcement replacement-safe. No se autoriza cleanup real.

## 3. B3 — BLOCKED durable e interproceso

### Contrato aplicable ya ratificado
- P05-C exige UNKNOWN/BLOCKED ante release, cleanup o quiescencia inciertos; no retry de negocio ni readmisión normal.
- La incertidumbre debe seguir bloqueando una invocación independiente incluso después de que el proceso dueño termine. Estado local y lock vivo no bastan.
- Ausencia, ENOENT, PID muerto, edad, timeout, token, lock libre, corrupción o lectura fallida no habilitan AVAILABLE ni recreación automática.
- O6/G5 reserva toda reclasificación al propietario, por incidente, mediante expediente de evidencia y decisión expresa anterior a cualquier readmisión/cleanup.
- Residuos ambiguos se retienen indefinidamente durante M0.

### Evidencia que ya existe
- La evaluación estática del snapshot `d8b5ca8` encontró que `lockReleaseFailures` es process-local y que la ausencia/ENOENT puede borrar la marca local y permitir adquisición posterior en el seam descrito.
- El análisis de crash cuts muestra contraejemplos donde un lock vivo se libera con la muerte del proceso, un registro persistente sustituible/ausente se recrea como AVAILABLE o dos escritores compiten sin CAS/transacción linealizable.
- La matriz B2/B3 descarta que flock/fcntl/OFD aislados proporcionen cuarentena durable; una DB transaccional no prueba por sí sola namespace estable, sidecars, fsync ni anti-reinitialization.

### Evidencia que falta
1. Un mecanismo de estado no disponible persistente, observable por una nueva invocación independiente y no recreable como AVAILABLE ante ausencia/corrupción/sustitución.
2. Punto de linealización de admisión y exclusión entre procesos sobre el mismo objeto estable.
3. Orden de persistencia del estado no disponible antes de cualquier store I/O; semántica de archivo, directorio, sidecars/VFS y filesystem real.
4. Crash cuts ejecutados en proceso independiente, separados entre SIGKILL, restart, recuperación del filesystem y power-loss según el claim.
5. Procedimiento O6/G5 aplicable por incidente: la autoridad está decidida, pero ningún expediente operativo ni readmisión real se ha demostrado.

**Disposición B3:** GAP/UNKNOWN; P05 permanece OPEN. No se ha seleccionado DB, marker, tombstone, epoch, journal, daemon, lock o arquitectura compuesta.

## 4. Cruce por obligación

| Obligación | Decisión aplicable | Evidencia actual | Estado |
|---|---|---|---|
| O1 — BLOCKED tras crash | P05-C; O6/G5 manual | No existe demostración durable por proceso nuevo | GAP / UNKNOWN |
| O2 — no recuperación autónoma | P05-C y O6/G5 | Política ratificada; falta enforcement que impida la readmisión | POLICY RATIFIED / ENFORCEMENT OPEN |
| O4 — identidad del objeto cleanup | APP-OWNER + FS-OWNER + P07 V2.3 | Seam path-based del snapshot no demuestra objeto comprobado = objeto afectado | CONTRADICTED-CODE/GAP en snapshot / target actual UNKNOWN |
| O5 — ausencia/corrupción/sustitución | P05-C + raíz única P07-A | No hay evidencia anti-reinitialization durable | GAP / UNKNOWN |
| O6 — autoridad de reclasificación | Decisión manual del propietario por incidente | Autoridad y requisitos del expediente ratificados; sin caso operativo ejecutado | POLICY DECIDED / EVIDENCE PENDING |
| B2 — cleanup replacement-safe | APP-OWNER, R-OBJ/R-NAME, seam real | Ningún mecanismo ni oráculo real demostrado | UNKNOWN / BLOCKING |
| B3 — durable BLOCKED | P05-C, O1/O2/O5/O6 | Ningún registro persistente/target/crash test seleccionado o demostrado | UNKNOWN / BLOCKING |

La etiqueta «POLICY RATIFIED» no equivale a IMPLEMENTED, TESTED, PASS_GATE o CI-VERIFIED.

## 5. Qué puede y qué no puede avanzar ahora

**Puede avanzar sin R1 ni efecto protegido:**
- diseño de oráculos y criterios de aceptación derivados de los contratos ratificados;
- comparación de mecanismos contra cada propiedad sin seleccionar ninguno;
- revisión documental de las consecuencias de P07-A/O6/APP-OWNER/residuos;
- pruebas puramente deterministas en fixtures aislados, únicamente cuando exista un diseño aprobado que no simule falsamente identidad/namespace del target.

**No puede afirmarse ni ejecutarse todavía:**
- replacement-safe cleanup en el filesystem real;
- enforcement durable/interproceso tras crash;
- readmisión/recovery de UNKNOWN/BLOCKED;
- cobertura universal de RAW/externos;
- fingerprint R1, durabilidad de power-loss o syscall/Node/libuv del POCO;
- bootstrap, cleanup, operación de stores, commissioning o efectos protegidos.

## 6. Próximo paso técnico permitido

La siguiente tarea no es codificar una primitiva. Es preparar una **prueba de suficiencia/no-suficiencia de diseño** para la composición candidata, con una fila por propiedad B2/B3 y un contraejemplo adversarial por cada propiedad que la composición aún no demuestre. Debe terminar en una de dos salidas honestas:
- evidencia suficiente para proponer una arquitectura concreta y solicitar autorización específica; o
- demostración de que el claim no puede cerrarse en R1 con las capacidades disponibles, conservando UNKNOWN/STOP.

No repetir el inventario de writers, el análisis estático del snapshot `d8b5ca8`, ni la tabla de crash cuts ya preservada. Cualquier investigación de disponibilidad real de syscalls/bindings/filesystem exige fingerprint/ventana R1 autorizados; hasta entonces es UNKNOWN.

## 7. Estado

- P07 V2.2+V2.3: RATIFICADO como contrato documental limitado.
- P07-A / O6-G5 / APP-OWNER / retención de residuos: políticas RATIFICADAS.
- B2/P07-C: UNKNOWN/BLOCKING; mecanismo NONE SELECTED.
- B3/P05: OPEN; enforcement durable/interproceso y resolución no demostrados.
- O1/O4/O5: GAP/UNKNOWN; O2 política decidida/enforcement abierto; O6 política decidida/evidencia operativa pendiente.
- P09 pre-read: OPEN/NOT ENFORCED; externos/dinámicos UNKNOWN.
- O7 UNKNOWN/OPEN; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL.
- `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; NCS M0 INCOMPLETE.

No se modificó runtime/tests/workflows ni se ejecutó CI, R1, Termux/POCO, stores, bootstrap, cleanup, readmission o commissioning.
