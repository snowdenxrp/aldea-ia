# NCS M0 — cruce P01 / autoridad constitucional: autorización Genesis vs. continuidad de identidad O5

Fecha: 2026-11-30  
Rama: `ncs-m0-b2-chronicle-lock-release-race-2026-11-29`  
Base documental: `c27bb813d30b2eeeb4b29ca07e8f9de7a5761606`  
Tipo: reconciliación delta-only; no selecciona mecanismo ni autoriza nuevas operaciones.

## 1. Pregunta

Determinar si las decisiones P01 ya ratificadas y los contratos de autoridad constitucional proporcionan una prueba durable que permita distinguir una instancia legítimamente nueva (Genesis) de una instancia previamente inicializada cuyo estado se perdió, fue sustituido, quedó corrupto o se volvió ilegible (Loss/Replacement/Corruption), como exige el oráculo O5.

## 2. Corrección de taxonomía y alcance

El identificador canónico **P-02** del registro de decisiones M0 corresponde a las fronteras Nexo/Lúmina en `assistants.mjs`, `simulate.mjs` y rutas relacionadas; no es el gate de raíz ni de identidad. Por tanto, P-02 no se usa como fuente para esta evaluación O5 y no se afirma haberlo auditado aquí. Esta nota trata P01, los contratos de autoridad constitucional/Genesis y el requisito operacional O5 de continuidad de identidad.

## 3. Decisiones previas que sí están resueltas — no reabrir

1. **P01-A = L.** Continuity M0 fue aceptado por el propietario como persistencia operacional local, con influencia acotada en el flujo, sin establecer identidad, Constitución o autoridad constitucional ni conceder permiso para efectos protegidos.
2. **P01-G.** El propietario ratificó la primera creación como autorización operacional humana explícita, única y acotada, separada de la autoridad constitucional. No se deriva permiso de ausencia, caller, flag, lock, path, snapshot ni éxito técnico. La operación debe ser terminal y cualquier condición ausente o ambigua conserva STOP/UNKNOWN.
3. **R1.** Se aceptó el modelo restringido de sesión Termux manual foreground bajo control del propietario; E2/E3 continúan PARTIAL y no se convierten en prueba de control sostenido.
4. **P01-G no-bypass.** El mecanismo de encapsulación y entrypoint acotado fue ratificado el 2026-11-28 y su implementación quedó en rama aislada. Su guard cubre únicamente el universo declarado; P09 conserva UNKNOWN para consumidores externos, imports calculados y formas de carga no soportadas.

Estas decisiones no se vuelven a someter a elección. Tampoco se amplían por inferencia.

## 4. Qué cubre técnicamente la implementación conocida

El checkpoint P01-G/P09 informa que el owner general es load-only: store ausente produce `NEXO_CONTINUITY_INITIAL_STATE_UNKNOWN` sin crear archivo; el bootstrap se mantiene separado y terminal. El guard de no-bypass se limita expresamente a raíces/imports estáticos y dinámicos literales declarados.

Esto es coherente con el requisito de que una apertura ordinaria no convierta un store ausente en una instancia vacía. Sin embargo, no demuestra una prueba durable que permita a una invocación futura reconocer si la ausencia corresponde a Genesis nunca realizado o a pérdida posterior de una instancia que ya existió. Tampoco demuestra que todas las rutas externas o no declaradas estén cubiertas.

## 5. Separación normativa que resuelve la ambigüedad

| Pregunta | Fuente/decisión existente | Resultado |
|---|---|---|
| ¿Quién puede autorizar la primera creación de una instancia L? | Regla P01-G ratificada por el propietario, con aprobación concreta y acotada bajo R1 | Resuelta como regla normativa de clase; cada operación concreta sigue requiriendo sus precondiciones y aprobación |
| ¿El archivo Continuity se convierte en raíz constitucional o identidad de autoridad? | P01-A=L y contratos Core/Genesis | No; no establece ROOT_READY ni autoridad constitucional |
| ¿Qué debe hacer la apertura ordinaria si falta el store? | Implementación P01-G load-only | UNKNOWN/STOP; no auto-inicializar |
| ¿Cómo demuestra una operación posterior que el estado ausente nunca existió, en vez de haberse perdido/reemplazado/corrompido? | No se identificó en las decisiones/artefactos consultados una fuente durable aprobada y demostrada | UNKNOWN/BLOCKED; brecha O5 no cerrada |

La autorización humana para Genesis es una regla normativa de primera creación; no es, por sí misma, un testigo persistente de continuidad para las operaciones posteriores. Del mismo modo, la raíz filesystem única de P07-A localiza el destino, pero no prueba la historia de identidad del objeto ni la legitimidad constitucional de una raíz.

## 6. Relación con O5 y criterio conservador

Se mantiene el oráculo O5 ya formalizado:

- Una ausencia observada no prueba que la instancia sea virgen.
- Después de una primera admisión, ausencia, corrupción, ilegibilidad, sustitución o pérdida de continuidad no puede habilitar por sí sola un segundo Genesis ni convertir el estado en AVAILABLE.
- Si no existe evidencia aprobada suficiente para clasificar el estado como una primera creación legítima o para demostrar continuidad de la instancia previa, el resultado es UNKNOWN/BLOCKED/STOP.
- No se adopta aquí un marcador, epoch, journal, base de datos, lock, credencial, clave, identificador ni protocolo de recuperación. Cualquiera de esas opciones sería una decisión de arquitectura no contenida en la ratificación examinada.

## 7. Resultado P01 y autoridad constitucional

- P01-A=L: ACCEPTED BY OWNER; no reabrir.
- P-02 (frontera Nexo/Lúmina): fuera del alcance de esta reconciliación; no se reinterpreta ni se reclasifica.
- P01-G: RULE RATIFIED BY OWNER; implementación de no-bypass limitada al universo declarado; P09 general sigue OPEN/UNKNOWN.
- Genesis operacional: su regla de autorización está definida, pero la evidencia de una invocación concreta continúa sujeta a sus gates y precondiciones.
- Identidad/continuidad post-Genesis para O5: NO DEMOSTRADA.
- Raíz constitucional/Genesis Trust Foundation: PENDING/UNKNOWN; no confundir con la autorización operacional local P01-G.
- P05/B3 O5: criterio formalizado; enforcement y fuente durable aprobada de continuidad/identidad no demostrados.
- P07-C: UNKNOWN/BLOCKING; P09: OPEN/UNKNOWN.
- `authorization: NOT_EVALUATED`; commissioning y protected effects STOP; NCS M0 INCOMPLETE.

## 8. Fuentes exactas consultadas

- `NEXO_NCS/BUILD/NCS_M0_P01_G_FINITE_REMAINING_RULE_AND_OWNER_DECISION_2026-11-02.md` — blob `b946689d8918eabc59541eef9de20806b53df0b8`.
- `NEXO_NCS/BUILD/NCS_M0_P01_G_CORE_CONTRACT_RECONCILIATION_RE01_RE02_2026-11-02.md` — blob `bad58c6fd2ed49668b2626c7cda0d81c04bd5023`.
- `NEXO_NCS/DECISIONS/NCS_M0_CONSTITUTION_OWNER_DECISIONS_2026-10-21.md` — blob `c5d786f6904df07416413100382488d90ad4ca4e`.
- `NEXO_NCS/BUILD/NCS_M0_P01_ROOT_LEGITIMACY_BOUNDARY_REVIEW_2026-10-27.md` — blob `2ed6abd4534151d493ce1315fb9379a50654e707`.
- `NEXO_NCS/BUILD/NCS_M0_P01_G_P09_NO_BYPASS_IMPLEMENTATION_READINESS_2026-11-28.md` — blob `392c14ff1b39651102d2c564155c9009bcbaa2ce`.
- `NEXO_NCS/BUILD/NCS_M0_P01_G_IMPLEMENTATION_PROGRESS_2026-11-29.md` — blob `e948822fb7ac504fe2e21d665b4fe4275105d55a`.
- `NEXO_NCS/BUILD/NCS_M0_P05_B3_O5_ANTI_REINITIALIZATION_ORACLE_2026-11-30.md` — blob `cc293ecb828edc4aaea73bfe38449dc03ac5a119`.
- `NEXO_NCS/BUILD/NCS_M0_P05_B3_DURABILITY_SCOPE_PRECISION_2026-11-30.md` — blob `bd73f073e62f68b1d518f895c98241d8f8e99e50`.

## 9. Límites de esta reconciliación

Solo lectura documental. No se modificaron runtime, tests, workflows, CI, Termux/POCO, stores, bootstrap, cleanup, readmission ni configuración. No se seleccionó mecanismo, no se ejecutaron pruebas y no se promovió ningún gate.
