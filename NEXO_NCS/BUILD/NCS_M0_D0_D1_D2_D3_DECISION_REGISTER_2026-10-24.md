# NCS M0 — registro de decisiones y puertas de evidencia
Fecha: 2026-10-24
Rama objetivo: `ncs-clean-architecture`
Base observada: `55c82b28aafd6b26a62d49e767e9d991d0dac274`
Estado: **DOCUMENTO DE TRABAJO — NO AUTORIZA IMPLEMENTACIÓN**

## 1. Propósito

Evitar que una decisión de alcance se confunda con una decisión técnica, que una recomendación se trate como aceptación del propietario, o que una fuente/documento se presente como prueba de runtime. Este registro consolida el estado conocido sin reabrir auditorías históricas cerradas.

Estados utilizados:
- **ACEPTADO — DISEÑO BASE:** decisión del propietario registrada; no significa implementada ni verificada.
- **PROPUESTA:** recomendación técnica pendiente de decisión explícita o de resolución de diseño.
- **EVIDENCIA PENDIENTE:** el contrato puede estar definido, pero falta demostrarlo en fuente/test/CI.
- **BLOQUEADO / UNKNOWN:** no se debe inferir éxito ni continuar por esa ruta.
- **EXCLUIDO DEL ALCANCE M0:** no se debe incluir por defecto en esta fase.

## 2. Decisiones aceptadas por el propietario (solo el alcance expresamente aceptado)

| ID | Decisión aceptada | Qué NO significa | Evidencia/artefacto |
|---|---|---|---|
| O-01 | D0-C1: una raíz explícita por operación (`--root <directory>`) como contrato de diseño base; sin override ambiental ni fallback legacy en la primera versión. | No significa que el parser CLI o las APIs ya lo implementen. | [Contrato de raíz](NCS_M0_INSTANCE_ROOT_CONTRACT_AND_MIGRATION_PLAN_2026-10-23.md) |
| O-02 | D0-C2: la operación normal requiere raíz existente/válida; bootstrap separado y explícito. | No selecciona aún el protocolo concreto de bootstrap ni demuestra quiescencia. | [Opciones de bootstrap](NCS_M0_D0_C2_BOOTSTRAP_PROTOCOL_OPTIONS_2026-10-23.md) |
| O-03 | D0-C3: canonicalizar la raíz antes de derivar rutas; ambigüedad bloquea; no afirmar defensa universal frente a TOCTOU hostil. | No fija todos los detalles de symlinks, nombres reservados, hard links o mounts. | [Contrato de raíz](NCS_M0_INSTANCE_ROOT_CONTRACT_AND_MIGRATION_PLAN_2026-10-23.md) |
| O-04 | D0-C4: no migración automática, dual-write ni merge heurístico; migración/cutover fuera de M0 hasta identificar y verificar el entorno destino. | No prueba que las rutas legacy actuales estén bloqueadas en runtime. | [Línea de meta M0](NCS_M0_FINISH_LINE_AND_ACCEPTANCE_CRITERIA_2026-10-24.md) |
| O-05 | D1-S0: separar cierre de diseño de cierre de implementación para evitar el ciclo “test necesario para cerrar D1 / no tocar tests antes de cerrar D1”. | No cierra D1-DESIGN ni D1-IMPLEMENTATION por sí mismo. | [Handoff D1](NCS_NEXT_CHAT_HANDOFF_2026-10-24_D1_ENTRYPOINT_MANIFEST.md) |
| O-06 | La línea de meta M0 A–E se acepta como base de cierre; M0_BUILD_COMPLETE y PROTECTED_EFFECTS_AUTHORIZED son estados separados. | No significa que M0 esté completo ni autoriza efectos protegidos. | [Línea de meta M0](NCS_M0_FINISH_LINE_AND_ACCEPTANCE_CRITERIA_2026-10-24.md) |
| O-07 | La reparación/migración legacy/cutover quedan fuera del alcance operativo M0 inicial, salvo que una revisión explícita cambie el alcance. | No prueba que todos los entrypoints de reparación sean inaccesibles en runtime. | [Manifiesto D1](NCS_M0_D1_ENTRYPOINT_MANIFEST_AND_EDGE_CLASSIFICATION_2026-10-24.md) |

## 3. Propuestas técnicas que NO deben tratarse como aceptadas

| ID | Tema | Recomendación de trabajo | Decisión/evidencia que falta | Mientras tanto |
|---|---|---|---|---|
| P-HIST-01 | Bootstrap C2 | Preferir bootstrap offline y controlado por operador (opción A) solo si se puede demostrar quiescencia. Si no, UNKNOWN/BLOCKED; evaluar publicación atómica B únicamente con garantías del filesystem demostradas. | Confirmar el procedimiento operacional y cómo se prueba que ningún proceso/supervisor legacy puede reanudar escrituras. | No bootstrap normal ni autónomo; no inicialización implícita. |
| P-HIST-02 | Alcance de admisión | Incluir en la sección crítica de instancia las lecturas que materializan snapshots y previews, desde antes del primer `loadCurrent()` hasta terminar su uso. | Cerrar D2 con contrato de alcance y consumidores; no atribuir cuota de heap a un lock. | No afirmar snapshot/heap agregado acotado ni consistencia de instancia implementada. |
| P-HIST-03 | Primitiva de lock | Caracterizar los locks de Continuity y Chronicle antes de elegir: A, lock raíz independiente, o B, primitiva compartida con adaptadores de política. Elegir B solo si preserva semántica observable. | Matriz de caracterización y comparación verificable de owner schema, timeout, stale, release retry, cuarentena y códigos. | No unificar ni refactorizar locks a ciegas. |
| P-HIST-04 | Propiedad del lock | El proceso que realiza append debe ser dueño de la admisión; el hijo Chronicle debe validar/adquirir por sí mismo si se ejecuta directamente. No mantener el lock del padre mientras espera al hijo que debe adquirirlo. | Pruebas de proceso hijo, invocación directa, contención y ausencia de deadlock, tras autorización de implementación. | No afirmar que el proceso hijo está protegido por el padre. |
| P-HIST-05 | Release incierto | Separar resultado de negocio/persistencia, resultado de liberación y permiso de readmisión. Nunca reintentar automáticamente la operación de negocio. Nunca retirar un lock reemplazado por otro actor. | Contrato de cuarentena y pruebas de reemplazo de path, release fallido, owner corrupto y actor todavía vivo. | UNKNOWN/BLOCKED; no éxito limpio ni repetición automática. |
| P-HIST-06 | Stale/timeout | 2.000 ms de espera, intervalo de 10 ms y criterio candidato de 60 s + PID muerto son valores de referencia, no decisiones cerradas. | Pruebas y aprobación contractual; edad/PID no bastan para borrar lock. | No auto-borrar lock stale ni presentar valores como política aprobada. |
| P-HIST-07 | Alias y filesystem | `realpath` para resolver alias de symlink bajo el modelo cooperativo; no prometer seguridad frente a proceso hostil, TOCTOU, hard-link/mount alias ni filesystem no compatible. | Política de rutas reservadas y matriz de casos positivos/negativos. | Ambigüedad → UNKNOWN/BLOCKED. |
| P-HIST-08 | `assistants.mjs` / `simulate.mjs` | Mantener la separación de estado Nexo, estado del mundo y memoria Lúmina; no asumir que sus accesos actuales están bloqueados. | Decidir su contrato de integración o exclusión explícita y probarlo. | Excepción de diseño provisional; no declarar barrera de runtime. |
| P-HIST-09 | Compatibilidad legacy | En modo root, rechazar rutas independientes y combinaciones ambiguas; no hacer fallback silencioso. | Revisión de consumidores y envelopes de resultado antes de cambiar API/CLI. | No cambiar el comportamiento por inferencia ni migrar automáticamente. |

## 4. Grupos de evidencia para los criterios de salida M0 (G1–G5; no confundir con A–E de la línea de meta)

| Grupo de evidencia | Estado conservador actual | Evidencia necesaria para cerrar |
|---|---|---|
| G1 — aceptación reproducible | PARCIAL: existe ejecución CI determinista satisfactoria en SHA histórico de la rama; no equivale a cierre global. | Workflow/job/test exactos, SHA de implementación final, resultado SUCCESS y mapa finito de pruebas obligatorias. |
| G2 — continuidad/admisión/persistencia | PENDIENTE para el contrato de raíz/admisión; los tests existentes de stores no demuestran root admission. | Contratos, tests de rechazo/no-write, snapshot admission y regresiones de persistencia ligadas al mismo SHA. |
| G3 — reconstrucción de resultado terminal | Reutilizar evidencia existente; no repetir auditorías sin discrepancia nueva. | Casos conflict/context mismatch/ausencia de outcome enlazados a test y ejecución exactos. |
| G4 — journal/recuperación/UNKNOWN | PENDIENTE para la nueva frontera de instancia y release incierto. | Pruebas de crash cuts, unknown, lock reemplazado, release incierto y no redispatch automático. |
| G5 — raíz legítima/frontera de efectos | BLOQUEANTE: raíz legítima PENDING/UNKNOWN; root lock no es autoridad. | Ruta integrada de procedencia de raíz legítima y frontera real de efectos demostrada. No sustituible por CI, `AUTHORIZED` suministrado por caller o admisión de filesystem. |

## 5. Orden de trabajo sin repetir auditorías

1. D1-DESIGN: usar el manifiesto D1 existente; cerrar solo aristas desconocidas concretas (cargas dinámicas, reexports, consumidores externos y procesos hijos) contra el snapshot identificado. No rehacer el censo histórico completo.
2. D2-DESIGN: cerrar primero el alcance de admisión; luego la matriz de caracterización de locks; después release uncertainty, timeout/stale y compatibilidad de resultados.
3. D3: mantener migración/cutover fuera de M0; no diseñar ni ejecutar un cutover sin entorno destino identificado y quiescencia verificable.
4. Reconciliar M0-A–E con contratos, tests, SHA, workflow/job/run y resultado. Reutilizar evidencias que correspondan exactamente al SHA; no extrapolar evidencias históricas.
5. Solo después de cerrar diseño y obtener autorización explícita separada, implementar cambios de runtime/tests/workflows y ejecutar CI. La autorización de implementación no concede autoridad constitucional ni efectos protegidos.

## 6. Estado canónico al crear este registro

- Rama observada: `ncs-clean-architecture`.
- HEAD observado antes de este documento: `55c82b28aafd6b26a62d49e767e9d991d0dac274`.
- M0: `INCOMPLETO`.
- D1-DESIGN: `OPEN`; D1-IMPLEMENTATION: `NOT_STARTED`.
- D2/D3: `OPEN`.
- `authorization: NOT_EVALUATED`.
- Raíz legítima: `PENDING/UNKNOWN`.
- Efectos protegidos: `STOP`.
- Este registro: documentación de reconciliación; no modifica runtime/tests/workflows, no afirma que se hayan ejecutado pruebas/CI y no autoriza implementación.

## 7. Fuentes canónicas

- [Handoff D1 2026-10-24](NCS_NEXT_CHAT_HANDOFF_2026-10-24_D1_ENTRYPOINT_MANIFEST.md)
- [Manifiesto de entrypoints D1](NCS_M0_D1_ENTRYPOINT_MANIFEST_AND_EDGE_CLASSIFICATION_2026-10-24.md)
- [Contrato de raíz y plan de migración](NCS_M0_INSTANCE_ROOT_CONTRACT_AND_MIGRATION_PLAN_2026-10-23.md)
- [Matriz de estados D2](NCS_M0_D2_INSTANCE_ADMISSION_STATE_TRANSITION_MATRIX_2026-10-23.md)
- [Alcance de cuarentena por release incierto](NCS_M0_D2_RELEASE_UNCERTAINTY_QUARANTINE_SCOPE_2026-10-23.md)
- [Línea de meta M0](NCS_M0_FINISH_LINE_AND_ACCEPTANCE_CRITERIA_2026-10-24.md)


## 8. Ratificación del propietario — 2026-10-25

Ratificación explícita recibida después de la versión inicial de este registro. Esta sección actualiza el estado de diseño; **no autoriza implementación**.

### 8.1 Decisiones ratificadas

| ID | Decisión ratificada | Límite / qué no significa |
|---|---|---|
| O-08 | Reafirmar D0-C1..C4 como contrato de diseño aceptado: raíz única explícita `--root`, operación normal sin inicialización implícita, canonicalización antes de derivar rutas y sin migración automática/fallback legacy en el alcance acordado. | No demuestra enforcement en runtime ni selecciona por sí sola el protocolo de bootstrap. |
| O-09 | Para la separación Nexo/Lúmina, definir primero fronteras, estado y dependencias prohibidas; elegir después el refactor mínimo que haga cumplir el contrato. | No impone aislamiento físico de scripts como solución previa ni demuestra aislamiento actual. |
| O-10 | Ninguna lectura persistente de consultas/previews/Chronicle dentro del alcance de admisión definido puede eludir esa frontera. | El alcance preciso, sección crítica, propiedad del lock y comportamiento padre/hijo deben quedar coherentes en D1/D2; no autoriza cambios. |
| O-11 | Ante liberación incierta de un lock: `UNKNOWN/BLOCKED`; no reintentar automáticamente la operación de negocio ni permitir readmisión hasta resolver la incertidumbre. | No implica congelación permanente ni autoriza recuperación automática; el protocolo seguro de cuarentena y resolución sigue siendo diseño pendiente de D2. |

### 8.2 Solo decisiones pendientes

| ID | Decisión pendiente | Trabajo de diseño necesario | Estado mientras no se resuelva |
|---|---|---|---|
| P-01 | Protocolo concreto de bootstrap de raíz. | Seleccionar procedimiento explícito y demostrar cómo se garantiza quiescencia; publicación atómica solo si existen garantías verificables del filesystem. | No bootstrap implícito; `UNKNOWN/BLOCKED` si no se demuestra seguridad. |
| P-02 | Fronteras exactas Nexo/Lúmina para `assistants.mjs`, `simulate.mjs` y rutas relacionadas. | Enumerar estado y dependencias permitidas/prohibidas, preservar el comportamiento propio de Lúmina y decidir exclusiones explícitas antes de escoger el refactor mínimo. | No declarar aislamiento de runtime demostrado. |
| P-03 | Alcance exacto de admisión para consultas, previews, snapshots y uso de datos persistentes. | Definir comienzo/fin de la sección protegida y resultados ante fallo; mantener coherencia entre API pública, CLI y proceso hijo Chronicle. | Ningún bypass se considera seguro por suposición; bordes no resueltos `UNKNOWN/BLOCKED`. |
| P-04 | Propiedad y composición de locks entre proceso padre, hijo Chronicle y APIs invocadas directamente. | Caracterizar locks actuales y decidir la primitiva solo tras comparar semánticas; demostrar ausencia de deadlock en el contrato. | No unificar ni refactorizar locks a ciegas. |
| P-05 | Cuarentena y criterio verificable para resolver liberación incierta y permitir readmisión. | Definir cómo se demuestra que el actor anterior ya no puede modificar estado protegido y cómo se evita retirar un lock reemplazado. | `UNKNOWN/BLOCKED`; sin reintento de negocio ni readmisión automática. |
| P-06 | Política de timeout/stale y recuperación de locks. | Acordar criterios y evidencias; edad o PID por sí solos no autorizan borrar locks. | Los valores numéricos anteriores siguen siendo candidatos, no decisiones. |
| P-07 | Política de rutas reservadas y casos de filesystem/alias fuera del modelo cooperativo. | Definir casos aceptados/rechazados y límites de las garantías; no afirmar protección universal frente a TOCTOU hostil. | Ambigüedad → `UNKNOWN/BLOCKED`. |
| P-08 | Compatibilidad de APIs/CLI existentes con el contrato de raíz única. | Resolver consumidores de rutas independientes, flags de inicialización y resultados de error antes de cualquier cambio. | Sin fallback silencioso ni cambio de comportamiento por inferencia. |
| P-09 | Resolución de consumidores externos, cargas dinámicas y aristas indirectas que puedan eludir la frontera. | Cerrar solo las aristas concretas pendientes contra el snapshot identificado; registrar las que no puedan resolverse. | `UNKNOWN/BLOCKED`; no declarar inventario exhaustivo si no está demostrado. |
| P-10 | Matriz final de evidencia de D1 y reconciliación con M0 A–E. | Vincular cada criterio aplicable a contrato, prueba, SHA exacto, workflow/job/run y resultado; mantener separadas las etiquetas documentado/decidido/implementado/verificado. | M0 sigue `INCOMPLETO`. |

### 8.3 Estado canónico tras la ratificación

- M0: `INCOMPLETO`.
- D0 técnico/evidencia: `OPEN`.
- D1-DESIGN: `OPEN` hasta resolver los puntos aplicables de la tabla 8.2 y documentar las incógnitas restantes.
- D1-IMPLEMENTATION: `NO AUTORIZADA`.
- D2/D3: `OPEN`.
- `authorization: NOT_EVALUATED`.
- Raíz legítima: `PENDING/UNKNOWN`.
- Efectos protegidos: `STOP`.
- No se ejecutaron pruebas ni CI como parte de esta ratificación; no se modificaron runtime, tests ni workflows.


## 9. Reconciliación de identificadores y taxonomías — 2026-10-25

Para evitar colisiones dentro de este documento, los identificadores de la tabla histórica de propuestas de §3 se renombran `P-HIST-01`…`P-HIST-09`. Son referencias históricas de la versión inicial, no decisiones pendientes vigentes. La tabla §8.2 conserva `P-01`…`P-10` como identificadores canónicos actuales de decisiones pendientes. Si una nota antigua cita un identificador histórico sin el prefijo, debe interpretarse en el contexto de su sección original y actualizarse al editar esa nota; no se debe inferir equivalencia semántica por número.

La línea de meta M0 define la taxonomía normativa A–E. La tabla de §4 de este registro se denomina ahora grupos de evidencia G1–G5 y no redefine ni sustituye los criterios A–E. Las referencias futuras deben nombrar explícitamente “criterio de aceptación A–E” o “grupo de evidencia G1–G5”.

Este cambio solo corrige trazabilidad documental; no modifica el contenido de decisiones O-01…O-11, no cierra P-01…P-10, no cambia el estado canónico ni autoriza implementación.


## 10. Pregunta de alcance pendiente para B2 — 2026-10-27

Esta sección registra una pregunta de decisión que surgió al reconciliar el contrato candidato de bootstrap con la línea de meta M0. **No constituye ratificación del propietario ni autoriza implementación.** No se renumeran ni se cierran P-01…P-10.

### 10.1 Pregunta exacta

¿Debe exigirse que toda inicialización explícita de estado local no autoritativo permanezca aislada de la admisión de misiones, la preparación de efectos (PREPARED), el dispatch y las mutaciones de Chronicle durante la misma invocación, o se limita esta obligación a los caminos que pueden alcanzar operaciones protegidas?

### 10.2 Alternativas de diseño por decidir

| Alternativa | Alcance propuesto | Ventaja | Coste / riesgo pendiente |
|---|---|---|---|
| A — aislamiento general de bootstrap | Toda ruta de inicialización explícita crea únicamente el estado local permitido y termina sin admitir misión, preparar efectos, despachar ni mutar Chronicle en esa invocación. | Contrato uniforme, fácil de expresar como invariante y de atacar con pruebas. | Puede ampliar el cambio requerido y alterar flujos actuales; debe comprobarse que no contradiga necesidades legítimas del prototipo M0. |
| B — aislamiento según alcance de efecto | La separación estricta se exige a cada ruta que pueda alcanzar operaciones protegidas; otras rutas solo quedan fuera si se delimitan expresamente y no se atribuye a ellas una capacidad protegida. | Permite acotar el contrato a los caminos relevantes para el alcance aprobado. | Exige un grafo de rutas suficiente; cualquier arista no resuelta queda UNKNOWN/BLOCKED, nunca implícitamente exenta. |
| C — no seleccionar todavía | Mantener B2 como propuesta no ratificada y conservar el gate STOP hasta resolver la pregunta con el alcance de M0 y el manifiesto D1. | Evita convertir una inferencia técnica en decisión del propietario. | No permite congelar este fragmento del contrato ni pasar a implementación. |

### 10.3 Recomendación técnica no vinculante

Usar la alternativa C como estado actual; después, decidir entre A y B con el alcance M0 explícito y el manifiesto D1 vigente delante. No deducir una decisión a partir de la implementación actual ni de una prueba verde. Si se elige B, el conjunto de rutas excluidas debe quedar enumerado y aceptado conforme al criterio A.17 de la línea de meta; una ruta desconocida no puede contarse como excluida por silencio.

### 10.4 Evidencia necesaria después de una decisión

- Identificar el alcance exacto de bootstrap y las rutas que podrían continuar hacia admisión, PREPARED, dispatch o Chronicle.
- Vincular la decisión a los criterios de aceptación A.3, A.5–A.8 y C.9–C.13, según aplicabilidad; conservar la separación entre autoridad constitucional y permiso para crear almacenamiento.
- Solo tras contrato congelado y autorización separada: diseñar y ejecutar pruebas adversariales en el SHA exacto. Esta sección no declara que existan ni que se hayan ejecutado.
- Si la pregunta no puede resolverse con evidencia suficiente, conservar UNKNOWN/BLOCKED y no implementar una suposición.

### 10.5 Estado

- B2: PROPUESTA; NO RATIFICADA.
- P-01…P-10: siguen en sus estados previamente registrados; esta sección no los cierra ni los renumera.
- M0: INCOMPLETO.
- D1-DESIGN: OPEN.
- D1-IMPLEMENTATION: NO AUTORIZADA.
- `authorization: NOT_EVALUATED`.
- Raíz legítima: PENDING/UNKNOWN.
- Efectos protegidos: STOP.
- Cambio de esta sección: documentación únicamente; no modifica runtime, tests, workflows ni configuración ejecutable y no afirma ejecución de pruebas o CI.


## 11. Separar autorización de almacenamiento local y autoridad constitucional — 2026-10-27

Esta sección convierte en una pregunta de alcance explícita la brecha descrita en el contrato de bootstrap. No introduce un owner, una raíz, un estado de runtime ni un mecanismo nuevo. No ratifica ninguna alternativa.

### 11.1 Distinción normativa

La existencia de dos preguntas diferentes debe mantenerse visible:

1. **Qué se crea:** almacenamiento local inicial estrictamente no autoritativo, o estado que pueda establecer/modificar confianza, genesis o contexto constitucional.
2. **Qué legitima la operación:** la precondición reconocida para crear ese almacenamiento. La ausencia del archivo, un lock, un estado inicial válido o una bandera del caller no pueden constituir por sí mismos esa legitimidad.

El contrato Constitution Authority Context existente identifica el owner semántico de reconocimiento constitucional, pero la documentación revisada no demuestra que cubra expresamente la autorización para crear el primer archivo local. No ampliar su alcance por analogía ni inventar un owner paralelo.

### 11.2 Alternativas de alcance pendientes

| Alternativa | Alcance | Consecuencia necesaria |
|---|---|---|
| L — almacenamiento interno no autoritativo | M0 puede definir un flujo de creación de almacenamiento local que no establece confianza, no modifica estado constitucional y no habilita efectos. | El propietario debe aceptar explícitamente ese límite; el protocolo de creación, no-sobrescritura, conflicto y UNKNOWN sigue pendiente de diseño/evidencia. No se infiere autoridad de la ausencia. |
| C — estado constitucional/genesis o capacidad de autoridad | La creación toca estado que establece o afecta la raíz, la confianza o el contexto constitucional. | No procede hasta demostrar la base de confianza y la frontera protegida independiente, y definir el alcance contractual aprobado. El estado sigue UNKNOWN/PENDING y STOP. |
| U — alcance no demostrado | No se puede demostrar que el objeto creado es estrictamente no autoritativo ni que queda separado del estado constitucional. | Tratar como UNKNOWN/BLOCKED; no inicializar ni implementar una suposición. |

### 11.3 Recomendación técnica no vinculante

Conservar U como clasificación actual hasta que el propietario confirme el alcance pretendido y el contrato identifique los objetos/archivos concretos cubiertos. No convertir la alternativa L en permiso de ejecución: solo delimita un posible alcance de diseño. La autorización técnica para crear almacenamiento y la autoridad constitucional son conceptos distintos, pero ambos requieren contratos y evidencias apropiados para su propio alcance.

### 11.4 Evidencia que falta para cerrar la pregunta

- Identificar exactamente qué archivos/objetos crea el bootstrap M0 y qué consumidores pueden leerlos.
- Demostrar que esos objetos no son usados como trust anchor, autoridad, genesis, policy binding ni habilitación de efectos; si no se demuestra, mantener U.
- Determinar si existe una regla canónica ya aprobada que legitime esa creación local; no deducirla del propietario conceptual ni de la presencia de Constitution Authority Context.
- Mantener separados los contratos de creación exclusiva, concurrencia, preservación de estado corrupto, resultado UNKNOWN y durabilidad.
- Solo después de decisión explícita, contrato congelado y autorización separada: preparar pruebas/implementación. Esta sección no afirma ejecución de pruebas o CI.

### 11.5 Estado

- Alcance de bootstrap local: UNKNOWN/PENDING.
- Authority para primera creación local: UNKNOWN/PENDING.
- No se crea `BootstrapAuthority` ni una raíz paralela.
- P-01…P-10 siguen abiertos conforme a sus estados previos; esta sección no los cierra.
- M0: INCOMPLETO; D1-DESIGN: OPEN; D1-IMPLEMENTATION: NO AUTORIZADA.
- `authorization: NOT_EVALUATED`; raíz legítima PENDING/UNKNOWN; efectos protegidos STOP.
- Documentación únicamente; sin runtime, tests, workflows, configuración ejecutable, ejecución de pruebas o CI.


### 10.6 Decisión expresa del propietario — P01-B (2026-10-27)

- **Decisión del propietario:** alternativa **C — no seleccionar todavía**. Confirmación explícita recibida en la conversación del 2026-10-27: «Ok entonces es C».
- **Alcance exacto:** no ratifica A ni B; no congela el alcance de aislamiento; mantiene la pregunta abierta y el gate `STOP` hasta resolverla con el alcance M0 y el manifiesto D1 vigente.
- **Clasificación:** decisión de alcance del propietario registrada documentalmente; no es implementación, evidencia de comportamiento ni autorización para ejecutar bootstrap.
- **Consecuencia:** B2/P01-B permanece sin PASS; P-01 sigue `OPEN / UNKNOWN`; M0 `INCOMPLETO`; D1-IMPLEMENTATION `NO AUTORIZADA`; primera creación `STOP`; `authorization: NOT_EVALUATED`; efectos protegidos `STOP`.
- **No realizado:** no se eligió protocolo, no se modificaron runtime/tests/workflows/configuración ejecutable, no se ejecutaron pruebas, CI ni GitHub Actions.


### 10.7 Decisión expresa del propietario — regla provisional de primera creación (2026-10-28)

- **Aprobación explícita:** «Apruebo la regla provisional de primera creación!».
- **Regla aprobada:** no inferir permiso de escritura por ausencia del archivo, código existente o éxito técnico; antes de permitir la creación deben definirse el propósito/clasificación del objeto exacto, la regla legítima aplicable y precondiciones verificables del entorno restringido. Bootstrap debe mantenerse separado de admisión, PREPARED, dispatch, reconciliación y mutaciones de dominio. Si falta evidencia o hay ambigüedad, STOP / UNKNOWN.
- **Límite:** la aprobación de la regla no autoriza la primera creación real, no crea una autoridad paralela, no declara una raíz legítima, no ratifica P-05 ni autoriza implementación, pruebas, CI/Actions o efectos protegidos.
- **Gates conservados:** alcance U; P01-A OPEN / UNKNOWN; P01-B C — NO SELECCIONAR TODAVÍA; P-05 NO RATIFICADA; D0/D1/D2/D3 OPEN; D1-IMPLEMENTATION NO AUTORIZADA; raíz PENDING / UNKNOWN; authorization: NOT_EVALUATED; primera creación y efectos protegidos STOP; M0 INCOMPLETO.
- **Pendiente verificable:** especificar y demostrar el entorno restringido, los escritores cubiertos/excluidos, las precondiciones observables de exclusión y su enlace al objeto/ruta efectivos y al SHA evaluado.
- **Ejecución:** registro documental solamente. Sin cambios en runtime/tests/workflows/configuración ejecutable; pruebas, CI y Actions no ejecutados para esta decisión.


### 10.8 Reconciliación expresa del propietario — P01-A = L (2026-11-01)

- El propietario aprobó P01-A = **L** con la definición: “Continuity M0 es persistencia operacional local, con influencia acotada sobre el flujo de Nexo, que no establece identidad, Constitución ni autoridad constitucional, y que no concede por sí misma permiso para efectos protegidos”.
- Esta decisión **reemplaza** la clasificación provisional U de 2026-10-27 para P01-A. Las entradas anteriores que registran U quedan como historia de la decisión y no describen el estado vigente.
- L no declara el store inerte ni autoriza la primera creación. P01-G permanece PENDING/UNKNOWN; la regla provisional 10.7 conserva sus condiciones; R1 y el criterio operacional E2/E3 aprobados el 2026-11-02 delimitan el entorno, pero la evidencia E2/E3 sigue PARTIAL / NOT CLOSED.
- No se crea `BootstrapAuthority` ni una raíz paralela. La fuente normativa aplicable a la primera creación local sigue siendo la única decisión pendiente de propietario; la evidencia técnica de invocación/destino permanece RE-01/RE-02 UNKNOWN.
- Estado: P01-A L DECIDED; P01-G PENDING/UNKNOWN; primera creación STOP; raíz legítima PENDING/UNKNOWN; `authorization: NOT_EVALUATED`; M0 INCOMPLETO.
- Referencias: [decisión P01-A=L y reconciliación Qwen](NCS_M0_P01_OWNER_DECISION_L_AND_QWEN_RECONCILIATION_2026-11-01.md) y [brecha finita P01-G](NCS_M0_P01_G_FINITE_REMAINING_RULE_AND_OWNER_DECISION_2026-11-02.md).
- Solo reconciliación documental; no autoriza implementación, tests, CI, bootstrap ni efectos protegidos.


---

## 12. Consolidación de decisiones D0–D3 para la línea de meta vigente (2026-12-28)

**Alcance:** reconciliación documental solicitada por el propietario, exclusivamente en la rama `ncs-m0-claude-adversarial-audit-2026-12-28`. Base `fb73707414c9de1e29a8821018e7848179de0761` (árbol `7e7f26dbb1f18217bab1d39829472aab08585986`, no truncado). Conecta los IDs existentes de §§2,8,10 y 11 con la matriz de **20 criterios** del HANDOFF §18. No modifica la redacción histórica, no emite otra ratificación ni crea gates. Mantiene las autorizaciones específicas de cada rama y no autoriza implementación, ejecución, compras ni cambios en main. No presenta una decisión aceptada como comprobación de comportamiento.

### 12.1 Precedencia y procedencia

El registro de octubre no captura por sí solo decisiones de noviembre/diciembre. Se conservan las referencias históricas, sin reabrirlas. Para esta delta, las siguientes fuentes se verificaron por blob o lectura remota de la rama correspondiente:

| Ref | Fuente (ruta relativa a NEXO_NCS/) | Blob / referencia exacta |
|---|---|---|
| META | `BUILD/NCS_M0_FINISH_LINE_AND_ACCEPTANCE_CRITERIA_2026-10-24.md`, §9 y delta 28-oct | `3d9c0f32413d1f93fc120fb32585dca4451f263a` |
| REG | Registro presente, versión anterior a esta delta | `53691bce19edc20c6a3acb6dd99aca4d6d58e33a` |
| ST | `STATUS.md`, rama auditoría, base indicada | `8a9e20c9a86318d4f9ad1095d04e72d56e1c1d8f` |
| D1D6 | `BUILD/NCS_M0_D2_P03_P04_CONTRACT_RATIFICATION_PROPOSAL_2026-11-03.md`, §10 | `bbea5dfba737c1bf584bc8d64b3437e491729687` |
| P05 | ST L4255–4265, remite a `BUILD/NCS_M0_D2_P05_POLICY_C_TECHNICAL_DEFINITION_2026-11-03.md` | ratificación 07-nov en ST |
| P07 | `DECISIONS/NCS_M0_P07_V22_V23_OWNER_RATIFICATION_2026-11-27.md` | `3bcdcc4e547ea4e59deb8a794e8eb48e158e1e94` |
| O6 | `DECISIONS/NCS_M0_P07_A_P05_O6_OWNER_DECISIONS_2026-11-27.md` | `6cc5b21448abc3d31e284aebda0d1b7be3e32514` |
| PATH | `BUILD/NCS_M0_PERSISTENCE_PATH_POLICY_RATIFICATION_2026-10-26.md` | `66208020fb875c375c6ad6c74eaa9e8c71030400` |
| RAW1 | `DECISIONS/NCS_M0_O7_RAW1_LUMINA_MEMORY_NAMESPACE_OWNER_DECISION_2026-12-06.md`; decisión Actions separada | `8517b63a181b523a1bdbba837f023fffec7f1e0e`; `ee3a972b92341e736d5ec887192a7b2c280beba1` |
| RAW2 | `STATUS.md`, rama `ncs-m0-p01g-template-interpolation-fix-2026-12-05`, delta inicial 06/07-dic | HEAD `d73bbfcb84fdc2fe7810cb3894b080d7ced54c9d`, blob `0e163f7061028618cee7bb26078f9e7a421f839f` |
| LAB | `STATUS.md`, rama `ncs-m0-th01-b-p0-lab-source-2026-12-28`, deltas iniciales del 28-dic | HEAD `2019cdd593585ce894e86e021d043f7b1352922d`, blob `12c9d321f60458c4b61d2ed22f2478674c2eb8eb` |
| PRIORIDAD | `DECISIONS/NCS_M0_SCOPE_PRIORITY_2026-11-28.md` | `a38e8cf500698db972491f4debfa2c6f50c11ace` |
| RECURSOS | `DECISIONS/NCS_M0_RESOURCE_BUDGET_PROFILE_ACCEPTED_2026-10-22.md` | `4c1adaafda91ccf1e9b760d528b6c121c490e19e` |
| V2.1 | `DECISIONS/NCS_M0_CONSTITUTIONAL_AUTHORIZATION_DECLARATION_V2_1_RATIFICATION_2026-11-26.md` | `7113f04becbd4cbe047cdb53b63b16692881e22a` |

ST y las ramas están separados: una decisión documentada en RAW2 no implica integración en la rama de auditoría ni en producto. Los números de línea ST se refieren al blob indicado. El expediente LAB prevalece para su propio alcance, no prueba viabilidad de todo M0.

### 12.2 Base de diseño: no volver a pedir ratificaciones O-01…O-11

| IDs existentes | Fecha/fuente | Lectura vigente | Límite |
|---|---|---|---|
| O-01, O-02, O-03, O-04 | 24-oct, REG §2; reafirmados 25-oct en O-08 | D0-C1…C4 aceptadas como principios de raíz, inicialización separada, identidad inequívoca y sin migración automática. | No demuestran implementación completa ni protocolo específico de primera creación. |
| O-05 | 24-oct, REG §2 | Secuencia de D1 diseño antes de implementación/evidencia aceptada. | No congela D1 ni autoriza cambios globales. |
| O-06 | 24-oct, META §9 | Criterios A–E como línea de meta; cierre de construcción distinto de autoridad de efectos. | No equivale a acta de aceptación ni a commissioning. |
| O-07 | 24-oct, REG §2 y META §9 | Reparación/migración legacy excluidas en el alcance operativo inicial; conservar capacidad no demostrada como no disponible. | No prueba aislamiento o inaccesibilidad de comportamiento existente. |
| O-08 | 25-oct, REG §8.1 | Reafirmación de O-01…O-04, no otra decisión pendiente. | Sin transferencia de evidencia a SHA nuevo. |
| O-09 | 25-oct, REG §8.1 | Separación Nexo/Lúmina como diseño previo a cualquier cambio. | Los trabajos de Lúmina no son prioridad M0; sólo los límites que afecten directamente al alcance deben conservarse. |
| O-10, O-11 | 25-oct, REG §8.1; deltas D1D6 y P05 | Admisión requerida en alcance y tratamiento conservador de incertidumbre; decisiones posteriores complementan ambos. | Cumplimiento y recuperación siguen sujetos a evidencia y autorización separada. |

**Resultado de inventario:** 11/11 IDs O registrados, agrupados sin duplicar ratificaciones de base. Esto no certifica 11 obligaciones técnicas cumplidas.

### 12.3 Reconciliación de P-01…P-10 (identificadores canónicos de §8.2)

| ID | Decisiones que ya constan (fuente/fecha) | Pendiente real / tipo de evidencia | Vinculación con META |
|---|---|---|---|
| P-01 | P01-B=C (27-oct REG §10.6) se conserva para la pregunta general de alcance; regla provisional 28-oct §10.7; P01-A=L 01-nov §10.8 (sustituye U); P01-G regla 02-nov ST L882–890 y mecanismo ratificado 28-nov ST L614–628. No confundir P01-B=C con evidencia histórica de separación operacional (ST L954–962). | P-01 global no cerrado. Condiciones de aplicación, alcance restante, evidencia de entorno y completitud del contrato; no reabrir decisiones normativas ya aprobadas. P01-B=C no selecciona una solución ni se revoca por CI histórico. | A2–A4, C9–C11 |
| P-02 | O-09, PRIORIDAD 28-nov, perímetro ST 27-nov, RAW1 06-dic, RAW2 07-dic (rama separada): la política RAW2 fue decidida por delegación explícita, no un permiso de implementación. | Separación y cumplimiento técnico siguen sin acreditarse globalmente. No pedir nuevamente RAW2, LP ni PATH; no asumir que la excepción de alcance equivale a aislamiento demostrado. No afirmar P-02 global ratificado/cerrado por esas decisiones parciales. | A1–A3, B5–B8, D15 |
| P-03 | Dirección contractual D1–D6 ratificada 03-nov D1D6 §10; ST L4263 y L4297–4305 confirma precedencia. | Aplicación y cobertura de contrato pendiente; D6 conserva valor histórico dentro de R1 y debe leerse con TH-01 B posterior. | B6–B7, C11–C13 |
| P-04 | Dirección contractual D1–D6 03-nov, conjuntamente con P-03; resoluciones técnicas delegadas no son pruebas ni selección final. | Mecanismo definitivo/evidencia aplicable no seleccionados o acreditados en las fuentes consultadas. No repetir decisión de dirección. | C11–C13 |
| P-05 | C ratificada 07-nov (ST L4255–4265); O6 27-nov añade decisión de autoridad por incidente, sin conceder autorización automática. | OPEN; evidencia de cumplimiento y recuperación no cerrada. No volver a elegir A/B/C ni interpretar ratificación como mecanismo validado. | C10–C13, D17 |
| P-06 | D1D6 §10.1 D4 fija tratamiento de incertidumbre; P05-C y P07 complementan política. | No se identifica ratificación de valores numéricos o mecanismo específico de recuperación en las fuentes revisadas; no presentar candidatos antiguos como aprobados. Pendiente dentro del diseño aplicable. | C11–C13, D14 |
| P-07 | P07 V2.2 + delta V2.3 ratificados 27-nov (P07, O6); protección de activos registrada en ST 27-nov. | P07-C UNKNOWN/BLOCKING; contrato ratificado no equivale a mecanismo, evidencia o garantía universal. No reabrir V2.1 ni volver a elegir el criterio normativo. | A3, C10–C12, D15–D17 |
| P-08 | Mapping lógico ratificado 09-nov ST L657–683; RAW2 L1–13 corrige referencias antiguas. Política PATH distinta, 26-oct. | Resolver/compatibilidad efectiva y entorno siguen pendientes; no afirmar destino físico final aprobado ni devolver layout a UNSELECTED. | A3, C9–C10, D15 |
| P-09 | Universo declarado ratificado 09-nov ST L670–683; mecanismo P01-G 28-nov acotado al alcance aprobado. | OPEN/UNKNOWN para cobertura efectiva; no transferir CI, no confundir decisión de alcance con evidencia universal. | B5–B6, D16–D17 |
| P-10 | META ratificada como base; HANDOFF §§17–18 organiza evidencia por rama y 20 criterios. | Matriz de evidencia/acta final aún no completa; faltan contratos y evidencia exacta para aceptación. No es una nueva pregunta técnica al propietario. | E18–E20 |

**Resultado de inventario:** 10/10 identificadores P reconciliados. Ninguno recibe un nuevo PASS. La tabla no pretende una lista exhaustiva de toda decisión constitucional ni una conclusión sobre todas las implementaciones históricas.

### 12.4 Aplicabilidad D0–D3 y decisión posterior TH-01 B

- **D0:** principios de diseño ratificados; P-01/P-07/P-08 conservan entregas pendientes. No establecer ROOT_READY ni confundir objeto operacional con autoridad.
- **D1:** secuencia de diseño ratificada, separación y universo declarado documentados. P-02/P-09 conservan evidencia pendiente y P-10 recoge cierre. Diferenciar D1 (bloque D0–D3) de D1 individual del paquete D1D6.
- **D2:** P-03/P-04 dirección contractual y P05-C ratificadas; P-06 no convertido en elección por inferencia. La evidencia de P07-C/P05 sigue bloqueante. D2 individual del paquete D1D6 es otra etiqueta; no mezclar.
- **D3:** migración/cutover legacy excluidos del alcance operativo inicial conforme META §9/O-04/O-07, no cerrados para fases futuras. El entorno y su aplicabilidad a M0 siguen requiriendo evidencia en los contratos vigentes. No confundir D3 (bloque de entorno/migración) con D3 del paquete D1D6.
- **TH-01 B (28-dic):** ratificación posterior en ST L13–15. Amplía el objetivo de garantía respecto de R1 histórico y exige evaluar una frontera local independiente; no selecciona tecnología, ni amplía a otros actores no ratificados. R1/A-08 A y D1D6 D6 históricos no se reescriben. En LAB, R1/R2 son candidatos de corrección de fuente; R3 BLOCKING/UNKNOWN y P0/P1 NOT-RUN. Por tanto, la evidencia de R1 histórico no acredita TH-01 B. Mantener lab y auditoría separados, sin iniciar pruebas aplazadas.
- **Recursos y autoridad:** RECURSOS es base aceptada, no validación completa. V2.1 es ratificación con alcance propio, no autorización general ni declaración de efectos autorizados. META y la directiva estratégica conservan la independencia local/offline como objetivo, sin declarar que ya se haya demostrado.

### 12.5 Correcciones de precedencia y próxima entrega

Se resolvieron **confusiones documentales**, no brechas técnicas. No describir P01-A como U vigente, P01-G como regla sin ratificar, P03/P04 D1–D6 como no ratificadas, P05-C como no ratificada, V2.3 como no ratificada, P08 como layout unselected, P09 como universo sin decidir, RAW2 como política sin decidir ni R1 histórico como suficiente para TH-01 B. En todas esas materias queda pendiente la evidencia correspondiente; mantener el estado real.

**Próxima entrega documental finita:** completar la lista de exclusiones y condiciones de aplicabilidad para el acta de M0 (META A1/A3/D17/E20) utilizando únicamente decisiones ratificadas de este registro, META y PRIORIDAD. Clasificar cada alcance como expresamente aceptado, pendiente de decisión o no demostrado; recuperar sólo una fuente faltante concreta si fuese necesario. No ampliar exclusiones por comodidad, no seleccionar tecnología, no ejecutar ni reabrir evaluaciones conocidas. Registrar el requisito de TH-01 B como obligatorio, no como exclusión ni capacidad alcanzada. Si una exclusión o condición necesitara una decisión nueva, presentar al propietario la pregunta concreta y su impacto antes de resolverla. Los pendientes de evidencia que no requieren una decisión de alcance no se convierten en nuevas votaciones.

No hay cambio de estados canónicos: **M0 INCOMPLETE; P05 OPEN; P07-C UNKNOWN/BLOCKING; P08 RATIFIED / IMPLEMENTATION PENDING; P09 y O7 OPEN/UNKNOWN; O8 UNKNOWN; O9/E2/E3 PARTIAL; TH-01 B ratificada/viabilidad UNKNOWN; authorization NOT_EVALUATED; protected effects STOP; UNKNOWN-STOP.** CJ3-T8 PAUSED/NOT-RUN; Daybreak pendiente. Sin cambios en STATUS, main, código, pruebas, workflows, ramas históricas/lab, controles, datos, dispositivos o configuración de cuenta. Sin costes nuevos.
