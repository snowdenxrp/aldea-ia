# NCS — checkpoint de continuidad para el siguiente chat

**Fecha:** 2026-12-19  
**Repositorio:** `snowdenxrp/aldea-ia`  
**Rama de trabajo:** `ncs-m0-p01g-regex-context-fix-candidate-2026-12-12`  
**Estado global:** **NCS M0 INCOMPLETE**  
**Propósito:** reanudar desde evidencia ya preservada; evitar repetición de investigaciones, ejecuciones y verificaciones ya completadas.

## 1. Orden obligatorio de lectura

Antes de proponer o ejecutar cualquier trabajo:
1. `NEXO_NCS/STATUS.md` (precedencia: delta más reciente).
2. `NEXO_NCS/MASTER/README.md` y directiva correspondiente.
3. `NEXO_NCS/CORE/README.md`.
4. `NEXO_NCS/OPERATIONS/NON_REPETITION_PROTOCOL.md`.
5. Este handoff y los informes enlazados.
6. Solo después, BUILD/tarea autorizada.

Verificar rama, HEAD, commits y blobs remotos antes de actuar. No inferir el estado desde resúmenes conversacionales aislados. GitHub es la fuente documental de continuidad.

## 2. Último checkpoint preservado

### Dictamen Qwen — Chronicle oracle
- Informe: `NEXO_NCS/RESEARCH/CHRONICLE_D2/2026-12-19/QWEN_CHRONICLE_ORACLE_ADJUDICATION_2026-12-19.md`
- Commit: `14e56b93ebb97b005f72f802d08e4ff713a3e2d9`
- Blob del informe: `39cce9b12d54c12bbfa5c04879220aba689025af`
- Test examinado: `tests/nexo/chronicle-store.test.mjs`
- Blob del test: `cef642f262b4456f2a3c39626781ba359c611650`
- Snapshot de ejecución: `53a145c8fac2771deb0358f71be83570c902940e`
- Commit de implementación del test: `f7f7fbb8deab5a38dfcdbc83cc2ca56482f7be61`
- Clasificación de Qwen: **SIN HALLAZGO**, estrictamente sobre la lógica del oráculo del test y F.1–F.5.

### Corrección obligatoria de procedencia
Qwen realizó revisión estática efectiva de fragmentos literales aportados, pero **no verificó independientemente el blob en GitHub**. El vínculo entre extractos y blob fue atestado por el propietario. No afirmar que Qwen leyó/verificó directamente el hash.

El análisis del lado del test se transfiere por identidad del blob `cef642f…`. Las premisas del lado de implementación no se transfieren al commit `f7f7fbb…`, porque no se aportaron blobs de fuente correspondientes. Los límites `chronicleEntryBytes = 262144` y `chronicleDocumentBytes = 33554432` procedían de un blob anterior de `resource-limits.mjs` no reatestiguado bajo ese commit. P3 queda bajo atestación de que `readDocument` relee desde disco.

P1/P2/P4/P5 se consideran demostradas por Qwen; P3 condicionada como arriba. No se demuestran defectos del bloque. Persisten límites: vínculo de implementación, emisión runtime del código timeout, replay/deduplicación, solapamiento real del lock, integridad de las entradas base, cola catch/finally fuera del extracto y otros riesgos R1–R8.

### Snow — ejecución directa Chronicle
Snow reportó una única ejecución del test en SHA `53a145c8fac2771deb0358f71be83570c902940e`, blob `cef642f…`, comando `node tests/nexo/chronicle-store.test.mjs`, Node v24.22.1, exit code 0. Clasificación limitada: **EXECUTION VERIFIED / PASS reportado** para ese test, SHA y entorno. No es CI exact-SHA ni `npm test`. No volver a ejecutarlo sin delta material.

### DeepSeek — P07-C B2/B3
Informe: `NEXO_NCS/RESEARCH/CHRONICLE_D2/2026-12-19/DEEPSEEK_P07C_NO_DELTA_ADJUDICATION_2026-12-19.md`
- Commit: `97b1c53600e0cbf09c8d63622b602b49214ab570`
- Blob: `73ea3d10494f25588c59c3698b4649df7cee7807`
- Resultado: **NO DELTA — NO REOPEN**, acotado al material suministrado. B2/B3 siguen no demostrados.

### Read-back de documentos de continuidad
- STATUS commit `7633216099454989b71743f7167e6ae93d25788f`, blob `78808be89f85c2f3d70d488bb3b8282022e158eb`.
- Handoff anterior commit `7b9c2eeb14f59bd0d24ce2c253d16309f3249c80`, blob `7929d2fc5b167b8a88a1e7015d18d1d361e44ce0`.
- En ambos casos se hizo fetch/read-back remoto, se confirmó el contenido nuevo y cada commit modificó únicamente el archivo esperado.

## 3. Estado de gates — no promover

- P01-G: **OPEN / CANDIDATE UNVERIFIED**.
- P07-C: **UNKNOWN / BLOCKING**.
- P05: **OPEN** (P05-C policy ratified; no closure).
- P09: **OPEN / UNKNOWN**.
- O7: **UNKNOWN / OPEN**.
- O8: **UNKNOWN**.
- O9: **PARTIAL**.
- E2/E3: **PARTIAL**.
- P08: **DECIDED/RATIFIED — IMPLEMENTATION PENDING**.
- `authorization: NOT_EVALUATED`.
- Protected effects: **STOP**.
- **UNKNOWN-STOP** se conserva.
- **NCS M0 INCOMPLETE**.

## 4. Lista explícita de NO REPETIR

No repetir, mientras no cambien blobs/condiciones ni aparezca evidencia nueva:
1. D1/D2 de Chronicle ni su análisis de lock/oráculo ya documentado.
2. La ejecución directa del test Chronicle: ya hubo una ejecución reportada con exit 0 en SHA/blob exactos arriba.
3. La revisión estática del oráculo del blob `cef642f…` contra F.1–F.5; Qwen ya emitió SIN HALLAZGO con procedencia limitada y anclas reconciliadas.
4. La adjudicación DeepSeek B2/B3: resultado NO DELTA — NO REOPEN sobre el material entregado.
5. La matriz O1–O9 y las familias de mecanismos ya investigadas.
6. Las pruebas ya existentes de owner malformed/oversized, stale lock fail-closed, contender interproceso y cleanup retry, mientras sus blobs permanezcan idénticos.
7. CI #4641 / SHA `ac01c1f31ac663a8f35b4cffbd6bf0f4afeba056` como si demostrara B2/B3; su alcance ya está documentado y no debe repetirse.
8. Relectura de los tres documentos Qwen/STATUS/handoff recién preservados sin una razón concreta de discrepancia.

Reabrir solo si se identifica un SHA/blob relevante cambiado, evidencia nueva y concreta o una pregunta distinta autorizada. Antes de reabrir, escribir qué cambió, por qué afecta una conclusión y qué mínima verificación nueva lo resolvería. No rehacer el trabajo completo.

## 5. Brechas reales que permanecen

- **B2/O4:** falta demostrar APP-OWNER, identidad exacta del objeto, rol/lifecycle y observabilidad/oráculo en el seam destructivo real en el instante de `rm`; la lectura de token previa no prueba identidad del objeto que luego se elimina.
- **B3/O1/O2/O5:** falta estado durable non-AVAILABLE comprometido antes de store I/O, supervivencia a crash/terminación, descubrimiento por invocación independiente, STOP/UNKNOWN ante ausencia/corrupción/sustitución/lectura incierta y ausencia de recreación silenciosa de AVAILABLE. No inventar ruta de readmisión automática.
- **P01-G:** el resultado del test Chronicle no cierra P01-G. Mantener CANDIDATE UNVERIFIED.
- **Deriva de anclas Chronicle:** no transferir premisas de implementación al commit `f7f7fbb…` sin blobs de fuente verificados para ese commit.

## 6. Límites operativos

- No seleccionar mecanismo (SQLite, flock, fcntl, OFD, dirfd/openat2, markers, tombstones, epochs, daemons, journals u otro) sin evidencia y autorización.
- No implementar B2/B3, no ampliar M0, no pasar a M1 ni STEP 7.
- No tocar `main`, PR #110, PR #111, R1/Termux, dispositivo, stores reales, workflows ni efectos protegidos sin autorización expresa y específica.
- No cambiar `authorization: NOT_EVALUATED`; ante incertidumbre, STOP.
- Las IAs externas son evaluadores, no autoridad de proyecto. Sus informes no amplían permisos.
- No afirmar PASS/CLOSED/CI-VERIFIED sin evidencia exacta de SHA y workflow correspondiente.

## 7. Siguiente paso recomendado

No iniciar otra auditoría Chronicle. Primero leer las fuentes canónicas y verificar HEAD/estado remoto. Después elegir únicamente la siguiente brecha M0 independiente que esté autorizada y que pueda resolverse con evidencia nueva, sin duplicar el trabajo anterior. Si no existe una tarea segura y bien delimitada, detenerse y pedir decisión al propietario.

**Regla de continuidad:** conservar la cadena de evidencia, no convertir dictámenes acotados en cierres globales y no repetir trabajo ya verificado.
