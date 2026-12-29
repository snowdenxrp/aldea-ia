# NCS M0 — estado de criterios de aceptación y evidencia
Fecha: 2026-10-25
Rama: `ncs-clean-architecture`
Fuente normativa de trabajo: `NCS_M0_FINISH_LINE_AND_ACCEPTANCE_CRITERIA_2026-10-24.md` (blob `e37a98ecfe1dcdccfef3cb0c5c98e0f2cb7d1287`).
Tipo: clasificación documental preliminar basada en registros ya existentes; no constituye acta de aceptación M0.

## Estado canónico
M0 `INCOMPLETO`; D0/D1-DESIGN/D2/D3 `OPEN`; D1-IMPLEMENTATION `NO AUTORIZADA`; autorización `NOT_EVALUATED`; raíz legítima `PENDING/UNKNOWN`; efectos protegidos `STOP`.

## Convenciones
- **DECIDIDO**: aceptación explícita del propietario registrada.
- **DOCUMENTADO**: existe contrato/propuesta/registro; no significa ratificado.
- **EVIDENCIA PENDIENTE**: falta demostrar comportamiento en el SHA pertinente.
- **NO APLICABLE SOLO SI SE ACEPTA EXCLUSIÓN**: no se puede marcar PASS sin decisión explícita de alcance.
- Este documento no convierte ninguna categoría en PASS de M0.

## Matriz de estado A–E

| Criterio | Estado preliminar | Evidencia/referencia ya existente | Bloqueo concreto para aceptación |
|---|---|---|---|
| A1 Alcance M0 no autoritativo y exclusiones claras | DOCUMENTADO; base de cierre aceptada | Línea de meta §1–2 y §9; STATUS/handoff | Verificar que decisiones necesarias para el alcance elegido estén aceptadas o excluidas explícitamente |
| A2 Decisiones necesarias aceptadas/rechazadas/diferidas | PARCIAL: O-08/O-10 y O-11 registrados; varias decisiones abiertas | Registro D0–D3; restricciones D2 | Resolver P-01, P-03/P-04/P-05 y detalles CLI/caller aplicables; no confundir propuesta con decisión |
| A3 Contratos coherentes D0–D3 | DOCUMENTADO PARCIAL; no cerrado | Reconciliación root D0/D1, P-03/P-04, P-05, matriz bootstrap | Contratos y estados deben concordar y contar con decisiones del propietario; D3 depende del alcance/entorno |
| A4 Semántica limitada de ROOT_READY | DOCUMENTADO como restricción; predicados no cerrados | Gap review bootstrap parcial | Definir y aprobar predicados verificables; ausencia de raíz no implica bootstrap implícito |
| B5 Inventario reproducible de entrypoints/callers | PARCIAL / UNKNOWN en edges no resueltos | Manifiesto D1, caller ledger, snapshot fijado; grep de Claude no reproducible con datos comunicados | Cerrar solo edges relevantes pendientes usando snapshot/comando/hash reproducibles; no repetir barrido de 188 archivos por rutina |
| B6 Prueba arquitectónica no-bypass implementada y ejecutada | PENDIENTE; implementación no autorizada | Línea de meta §3.B y caller ledger/test spec | Requiere contrato congelado y autorización separada; después, resultado ligado al SHA de código+tests |
| B7 Separación admisión/integridad/identidad/autoridad | PRINCIPIO DOCUMENTADO; verificación pendiente | O-08/O-10, D2 constraints | Evidencia separada por cada propiedad; un lock o root path no demuestra autoridad |
| B8 Repair/dispatch/efectos protegidos excluidos o bloqueados | STOP canónico; composición no demostrada | Reachability report y STATUS | Mantener STOP; no promover a habilitado por conveniencia de M0 |
| C9 Protocolo de bootstrap aprobado | PENDIENTE | Opciones D0-C2, gap review, matriz de aceptación A/B/C/D | Decisión del propietario y contrato de concurrencia/fallos/estado parcial |
| C10 Bootstrap parcial, owner/stores corruptos/ausentes fail-closed | CONTRATO PARCIAL; aceptación no demostrada | Gap review bootstrap parcial; matriz de estados D2 | Predicados y resultados de salida aprobados, con pruebas reproducibles |
| C11 Pruebas adversariales de concurrencia/release | PENDIENTE; no ejecutadas en esta pasada | Finish line §3.C; P-05 E1–E9 propuestos | Casos deben convertirse en tests autorizados y ejecutarse en SHA exacto |
| C12 No borrar objeto reemplazado / no readmitir con actor anterior activo | PROPUESTA; evidencia ambiental pendiente | P-05, alternativas de recuperación, perfil D3 | Elegir política aprobada y demostrar identidad/quiescencia en modelo de filesystem y entorno real |
| C13 Persistencia, negocio, release y readmisión separados; sin retry automático | REQUISITO DOCUMENTADO; comportamiento global no verificado | P-05 release uncertainty spec | Contrato ratificado y tests de aceptación; no inferir éxito por path ausente |
| D14 Límites de recursos en alcance y pruebas de borde | EVIDENCIA HISTÓRICA EXISTE para límites específicos; cobertura M0 actual no revalidada aquí | Handoff de presupuesto y pruebas previamente registradas | Reusar resultados fijados; solo abrir brechas si la garantía de alcance las exige |
| D15 Política de filesystem/rutas aprobada y probada | PENDIENTE para garantías específicas | Root contract, D0/D2 matrices | Aprobar límites del modelo; no afirmar defensa universal contra TOCTOU/actores locales hostiles |
| D16 CI de implementación+tests en SHA exacto | PENDIENTE para los contratos aún no implementados | Finish line §3.E; runs anteriores solo sirven para sus SHA | Requiere autorización, cambio implementado y tests/CI del mismo SHA |
| D17 Ningún UNKNOWN/BLOCKED dentro del alcance declarado | NO SATISFECHO hoy; estado global abierto | Estado canónico y registros de puertas | Cerrar evidencia o aceptar exclusión explícita con riesgo/capacidad afectada |
| E18 Trazabilidad requisito→test→SHA→job/run | DOCUMENTADO PARCIAL; falta para trabajo futuro | Finish line, STATUS y handoffs | Añadir evidencia solo cuando existan ejecución y CI pertinentes |
| E19 Etiquetas documentado/decidido/implementado/verificado/excluido | ESTA MATRIZ ESTABLECE CONVENCIÓN, no certifica criterios | Finish line §8.2 | Aplicar con fuente verificable por criterio y evitar etiquetas ambiguas |
| E20 revisión final D0–D3 + acta de aceptación | PENDIENTE | Finish line §3.E y §5 | Solo redactar cuando los gates aplicables estén resueltos; no anticipar PASS |

## Qué está realmente cerrado hoy

1. La línea de meta M0 fue aceptada como base de trabajo; esa aceptación no es una aceptación final de M0.
2. Los principios de raíz explícita O-08 y admisión previa a lecturas persistentes O-10 están registrados como ratificados en diseño. No están implementados por esa ratificación.
3. O-11 registra que la incertidumbre de release/readmisión debe bloquear y no provocar retry automático de negocio; los detalles del mecanismo siguen abiertos.
4. Hay especificaciones y matrices documentales para P-03/P-04/P-05 y opciones de bootstrap. No son contratos completos ratificados, tests ejecutados ni evidencia de runtime.

## Próxima secuencia mínima

1. Resolver P-01: decisión del propietario sobre el requisito operacional de bootstrap inicial (si se puede exigir instalación manual/offline y quiescencia demostrable). Si no se conoce el entorno, conservar UNKNOWN; no adivinar.
2. Alinear P-03/P-04: admisión antes de primera lectura persistente, alcance de snapshot y propietario único por flujo, incluido Chronicle hijo.
3. Resolver P-05 coordinadamente: política de release incierto y evidencia suficiente para readmisión.
4. Fijar los detalles de CLI/caller necesarios para el alcance, sin reabrir O-08/O-10 ni repetir el censo completo.
5. Presentar el paquete de tests y autorización separada. Solo tras autorización implementar y ejecutar; verificar CI en el SHA exacto.
6. Completar el acta M0 criterio por criterio. Hasta entonces, M0 sigue INCOMPLETO.

## No hacer
- No seleccionar bootstrap A/B/C/D ni recuperación A/B por inferencia.
- No ejecutar tests/CI ni modificar runtime/tests/workflows sin autorización explícita separada.
- No marcar criterios PASS por documentación, por CI antiguo o por ausencia de resultados.
- No habilitar commissioning, repair, dispatch ni efectos protegidos.

## Verificación de esta pasada
Documento de estado y trazabilidad solamente. No tests/CI. No cambios de runtime/tests/workflows/datos operativos. Estado canónico sin cambios.

---

## Delta de alcance y pendientes para acta M0 — 2026-12-28

**Tipo:** reconciliación documental, no acta, no PASS, no modificación del contrato o del estado oficial. Rama de auditoría `ncs-m0-claude-adversarial-audit-2026-12-28`, base `0194bda0569a8d8fb0bdc61c8caab59d8f8edd04` (árbol completo `f1f3c5ad0c5d34a4d31f4182b05eccae818bdbfa`). Se añade al registro de evidencia existente para resolver la tarea documental señalada por HANDOFF §19 y Registro D0–D3 §12.5; no se crea otra línea de meta. Conserva las exclusiones ya aceptadas sin ampliar el alcance ni convertir un requisito incumplido en exclusión.

### Procedencia exacta

Rutas relativas a `NEXO_NCS/`; blobs cotejados en la base.

| Ref | Documento | Blob |
|---|---|---|
| META | `BUILD/NCS_M0_FINISH_LINE_AND_ACCEPTANCE_CRITERIA_2026-10-24.md`, §§2–3,9 y delta inicial | `3d9c0f32413d1f93fc120fb32585dca4451f263a` |
| ES-A | `DECISIONS/NCS_M0_E_INITIAL_SCOPE_OWNER_DECISION_2026-10-21.md` y `DECISIONS/NCS_M0_E_SCOPE_A_ACCEPTED_2026-10-22.md` | `b601ceda916282891471b1650632e2ce4311926f`, `a6a38ca0d8bbb3ab48ceb593094e32f95b25420c` |
| PRIORIDAD | `DECISIONS/NCS_M0_SCOPE_PRIORITY_2026-11-28.md` | `a38e8cf500698db972491f4debfa2c6f50c11ace` |
| REG | `BUILD/NCS_M0_D0_D1_D2_D3_DECISION_REGISTER_2026-10-24.md`, §12 | `8c6136f5c9904a68aac83788803962f7e0b473ef` |
| ST | `STATUS.md`, rama auditoría | `8a9e20c9a86318d4f9ad1095d04e72d56e1c1d8f` |
| H | HANDOFF del 19-dic, §§16–19, versión base | `6be8ef91316f9bda95d022f0e106d5ceca29a856` |
| RECURSOS | `DECISIONS/NCS_M0_RESOURCE_BUDGET_PROFILE_ACCEPTED_2026-10-22.md` | `4c1adaafda91ccf1e9b760d528b6c121c490e19e` |
| E-OPER | `BUILD/NCS_M0_E_INITIAL_OPERATIONAL_SCOPE_2026-10-22.md` (acotación técnica provisional, no ratificación adicional) | `f46f8920ea770458e22bf639cca2d4d83b844490` |
| ENTORNO | `BUILD/NCS_M0_D3_ENVIRONMENT_SCOPE_SEPARATION_2026-10-23.md` | `18119105f06646ff34ffd0c894fdb94e15f4c3ed` |
| V2.1 | `DECISIONS/NCS_M0_CONSTITUTIONAL_AUTHORIZATION_DECLARATION_V2_1_RATIFICATION_2026-11-26.md` | `7113f04becbd4cbe047cdb53b63b16692881e22a` |
| VISION | `MASTER/NEXO_STRATEGIC_VISION_AND_AUTONOMY_DIRECTIVE.md`, ratificación 14-dic y §7 | `1da6463c8d80235483ced9cfeffa1105bb6a60c4` |

META actualiza el blob histórico citado al inicio de esta matriz. ES-A es la **opción A de alcance operativo M0-E**, no TH-01 A, ni otra opción histórica de aislamiento o de autoridad. TH-01 B es una decisión posterior sobre el objetivo de garantía, no sustitución de ES-A ni habilitación de efectos. Estas etiquetas se interpretan en su documento original.

### 1. Qué está dentro del alcance aceptado (no afirmar que funciona)

ES-A permite planificación y diagnóstico sin ejecución de acciones, lectura acotada de información disponible y persistencia interna limitada de Continuity/Chronicle, sujetos a los contratos aprobados y a su evidencia. Incluye resultados explícitos ante errores/desconocidos y una superficie pública limitada. META §3 exige aplicar los 20 criterios en su alcance; REG §12 y ST enumeran decisiones y pendientes. Las obligaciones de separación de estados técnicos y autorización, protección de la continuidad, recuperación, admisión, límites de recursos, runtimes aplicables y reproducibilidad no desaparecen por limitar las capacidades del producto.

### 2. Exclusiones y capacidades no habilitadas — registro previo al acta

Esta tabla **no crea exclusiones nuevas**. La columna final conserva explícitamente lo que sigue siendo exigible; una exclusión funcional no satisface por sí sola un criterio negativo de aceptación.

| Alcance | Base aceptada / tipo | Capacidad que no se declara disponible | Obligación que permanece (META) |
|---|---|---|---|
| Reparación efectiva y ejecución de efectos protegidos/externos, comandos, red y dispatcher genérico | ES-A 21/22-oct; META §2.2 y §3.8. Excluido/bloqueado para operación inicial. | Nexo no se presenta como agente autorizado a ejecutar acciones externas ni repair. | B7/B8: demostrar límites de la superficie y separación de autorización; no inferir bloqueo efectivo sólo del alcance declarado. |
| Acciones de Lúmina/simulación y desarrollo de esos productos | ES-A; PRIORIDAD 28-nov. Fuera de la prioridad y operación inicial. | No atribuir a M0 control del mundo simulado, memoria Lúmina persistente ni integración de producto Lúmina. | A1, B5/B8, D15/D17: mantener las obligaciones de separación de estados y perímetro; P-02/P09/O7 siguen aplicables cuando afectan M0. |
| Migración/cutover legacy y reparación legacy | META §9; REG O-04/O-07. Exclusión operativa expresa por ahora. | No migración, fusión, cutover ni recuperación legacy, tampoco se acredita su quiescencia. | A3/D17: conservar límites y evidencia de no uso automático; D3 de entorno aplicable a M0 no queda exento. D3 de migración queda abierto para fase posterior. |
| Commissioning constitucional, Genesis legítimo como resultado operativo, autoridad y sucesión activas | META §2, ES-A y V2.1. No autorizados como efecto del cierre de construcción. | No Constitución operativa, ejercicio de autoridad o sucesión habilitada por M0. | A4/B7/B8/E20: separación, límites explícitos y verificación del alcance. Las referencias históricas a G5/M0-E de legitimidad no constituyen PASS ni eliminan la obligación de frontera. Conservar requisitos pertinentes y distinguir la autorización efectiva separada. |
| M1/STEP 7 como implementación adicional; Cognition completa, agentes autónomos y Labs como producto desplegado | V2.1 no concede esos permisos; VISION declara hoja de ruta futura sin ampliar M0. | No prometer IA autónoma madura, nuevo despliegue o plataforma Labs operativa por cerrar M0. | La comprobación limitada de compatibilidad con VISION §7 sí aplica antes de declarar cierre; independencia local/offline es objetivo, no garantía ya verificada. |

**Aclaración importante:** Daybreak pendiente y la llave física no son criterios de aceptación A–E por nombre. Su indisponibilidad suspende las funciones que requieran esos recursos, sin sustituir requisitos técnicos o de autoridad. CJ3-T8 permanece PAUSED/NOT-RUN según H §16; los ensayos pendientes no se excluyen automáticamente. No se añade una obligación de compra ni se autoriza una vía alternativa a funciones no disponibles.

### 3. Límites del perfil y cuestiones de aplicabilidad abiertas

| Tema | Base y alcance reconocido | Qué no se puede concluir |
|---|---|---|
| Recursos por operación/store | RECURSOS aceptó diez topes numéricos iniciales, con validación pendiente. E-OPER distingue garantías por operación de las agregadas. | No se acepta ni acredita presupuesto agregado de heap/disco ni capacidad concurrente/multiusuario. E-OPER es acotación técnica provisional; no usarla para excluir por silencio D14 ni obligaciones de concurrencia/recuperación de META. Evaluar recurso agregado si el alcance o el entorno definitivo lo exige; no ampliar producto a servicio concurrente como condición automática de M0. |
| Entorno R1 y TH-01 B | ST L13–23: TH-01 B ratificada; R1 histórico sigue siendo evidencia sólo de su límite original. ENTORNO distingue desarrollo, CI, runtime y migración. | No se ha demostrado viabilidad de la frontera requerida por TH-01 B ni se selecciona un host final a través de esta nota. No excluir la nueva garantía para acelerar cierre. No trasladar CI a un dispositivo real. |
| Supuestos fuera del objetivo ratificado | ST: TH-01 B no ratifica T-MED, compromiso OS/root, tecnología ni mecanismos adicionales. | No convertir la ausencia de ratificación de una garantía más amplia en prueba de resistencia o en exclusión nueva. Afirmaciones fuera del objetivo no se declaran disponibles. |
| P01-B=C y decisiones técnicas residuales | REG §12.3: el diferimiento original de la pregunta de alcance se conserva. P06, mecanismo/contratos y otros detalles pendientes permanecen en sus fuentes. | No seleccionar por inferencia. No requerir otra votación de decisiones ya ratificadas; sólo pedir decisión concreta nueva si la evidencia muestra necesidad. |
| Validación de independencia de la visión | VISION §7: comprobación limitada basada en evidencia concreta de incompatibilidades. | No declarar independencia/offline ya demostrados. No inventar incompatibilidad ni nuevas funciones para M0. |

No se detecta en las fuentes consultadas una necesidad inmediata de nueva ratificación de exclusión para completar **este inventario documental**. La aplicabilidad de recursos agregados y detalles del entorno final depende de la frontera de ejecución aún no acreditada; no queda resuelta aquí. No calcular un porcentaje de cierre a partir de estas filas.

### 4. Recogida de pendientes (agrupación consultiva de IDs existentes, no nuevos gates)

Orden de lectura recomendado para evitar bifurcaciones/repeticiones; no es secuencia de ejecución ni selección de tecnologías. Cada grupo conserva los subestados de REG §12 y ST. El siguiente insumo se limita a evidencia o decisión válida ya prevista por el expediente, no a nueva auditoría general.

| Pendientes existentes | Estado / dependencia declarada | Entrega necesaria para aceptar el criterio (no autorizada por esta tabla) |
|---|---|---|
| TH-01 B / entorno / LAB | Ratificada la dirección; viabilidad UNKNOWN, P0/R3 BLOCKING, P0/P1 NOT-RUN; H §17. | Revisión independiente y evidencia de aplicabilidad del entorno, respetando las pausas. Necesaria antes de atribuir garantías al entorno final. |
| P05, B2/O4, B3, P07-C, P06 y recuperación | P05 OPEN, B2/O4 y P07-C UNKNOWN/BLOCKING, evidencia B3 insuficiente. Criterios normativos existentes, no mecanismo nuevo. | Evidencia de cumplimiento del contrato aprobado y de las precondiciones del entorno; CJ3-T8 permanece PAUSED/NOT-RUN. |
| P-01, P-03/P-04, P-08 y aplicación de contratos | Ratificaciones parciales o de dirección registradas, implementación/cobertura sin cierre. E2/E3 PARTIAL. | Reconciliación de contratos aplicables al entorno definitivo y evidencia específica; conservar alcance/fuentes exactas. |
| P-02, P09/O7, RAW1/RAW2, O8/O9 | Políticas ya registradas; cobertura OPEN/UNKNOWN o PARTIAL. H §19 conserva precedencia RAW2. | Evidencia de frontera requerida, distinguiendo historia, decisiones y cumplimiento. No volver a modificar Lúmina por ampliar producto. |
| D14/D15 y perfil de recursos | Topes base aceptados; cobertura del alcance final pendiente. | Registro de límites aceptados y evidencia correspondiente al entorno; no extrapolar garantía agregada. |
| P-10 / D16–D17 / E18–E20 | Trazabilidad 20/20 y decisiones O/P conciliadas; acta y evidencia global pendientes. | Resultados verificables del SHA final de producto, revisión de consistencia y acta del propietario. |

Los grupos pueden compartir dependencias; no sumar sus filas como número de brechas únicas ni afirmar que éstas son todas las brechas de código. La tabla recoge los pendientes ya identificados, no vuelve a evaluar su detalle.

### 5. Siguiente acción concreta sin repetir documentación

Con los 20 criterios trazados, las decisiones de base conciliadas y este registro de alcance pendiente de aceptación final, **no repetir otra matriz general A–E/D0–D3 si no aparece un delta**. Para avanzar materialmente, recuperar sólo evidencia ya archivada pertinente a un pendiente, verificar su referencia exacta y adjudicar su aplicabilidad sin reejecutar ni promover un gate. Como entrega adicional sin gasto de este corte, se completó el inventario acotado de los resultados de aceptación históricos D14/D16 de la sección 6. No ejecutar CI ni tests, no pedir nuevas compras. Si no existe una referencia verificable, registrar la ausencia y no fabricar una medición. La revisión del producto y del acta queda sujeta a requisitos/autoridades aplicables. Mantener CJ3-T8 pausado y no iniciar trabajo lab, dispositivo o Daybreak por esta nota.

**Estado conservado:** M0 INCOMPLETE; authorization NOT_EVALUATED; protected effects STOP; UNKNOWN-STOP; TH-01 B ratificada/viabilidad UNKNOWN. P05 OPEN; P07-C UNKNOWN/BLOCKING; P08 RATIFIED / IMPLEMENTATION PENDING; P09/O7 OPEN/UNKNOWN; O8 UNKNOWN; O9/E2/E3 PARTIAL. Sin nuevos PASS ni exclusiones ratificadas, sin cambios en main, STATUS, código, pruebas, workflows, gates, ramas históricas/lab, datos o dispositivo.


### 6. Recogida adicional D14/D16 — recibos históricos de CI (verificación remota, no ejecución)

Se cotejó la procedencia de los resultados históricos de recursos en los siguientes documentos del árbol base:

- `BUILD/NCS_NEXT_CHAT_HANDOFF_2026-10-22_RESOURCE_BUDGET.md` blob `78aaaf8c232f77ae2f92502cadb2d42088fa3682`, §§Pruebas y evidencia / evaluación posterior a Continuity.
- `BUILD/NCS_M0_RESOURCE_BUDGET_CONTINUITY_CHECKPOINT_2026-10-22.md` blob `b269e3e2f4730ee2ca863c57e38535b56407be3d`.
- `BUILD/NCS_M0_AGGREGATE_RESOURCE_BUDGET_GAP_ANALYSIS_2026-10-23.md` blob `abec8b1d97e6db64b79a689d113073d2559bfeda`.
- `BUILD/NCS_M0_E_MISSION_PREVIEW_RESOURCE_LIMIT_CONTRACT_GAP_2026-10-22.md` blob `ed3711f238fd97e9739ac19b1435850099f0cecd` **histórico**, reconciliado posteriormente por `BUILD/NCS_M0_E_MISSION_PREVIEW_ADMISSION_RECONCILIATION_2026-10-23.md` blob `b17a15a0853dc8f6971608b1bfaf56a6001135f0`; ST L3571–3577 y L3605–3609 conservan la precedencia.
- ST L3300–3315 (unificación de admisión persistida), conserva 4 SUCCESS y 1 PENDING al momento del checkpoint.

Se consultó el registro remoto individual de cada GitHub Actions run y se compararon ID, head_sha, status y conclusion. No se ejecutó ni relanzó ningún workflow, no se inspeccionaron todos sus steps/logs ni se deduce cobertura global. El resultado corresponde a **5 SHAs históricos**, no al HEAD documental ni a un SHA final de producto.

| SHA exacto | Runs consultados | Resultado remoto |
|---|---|---|
| `7ce3e5174e26917ecde9edeafa50b3d64d4fa10b` | 39784528919, 39784528889, 39784529019, 39784528925, 39784528971, 39784529075 | 6/6 completed/success; perfil inicial y suites históricas descritas en handoff de recursos. |
| `cd9082d8e81bf2fe2c38f849f39de7429d300ea0` | 39788783628, 39788783712, 39788783868, 39788783772, 39788783802 | 5/5 completed/success; checkpoint Continuity histórico. |
| `20b3e1b51616c93862a2cad2e502c143c35b77ef` | 39811971051, 39811971089, 39811971053, 39811971086, 39811971113 | 5/5 completed/success; refuerzo de prueba histórica sin transferir a otros SHA ni afirmar seis workflows. |
| `c105f9098faf5bf45531b5c91731499c319070ac` | 39850946153, 39850946210, 39850946069, 39850946071, 39850946294 | **4 completed/success + 1 completed/cancelled** (39850946294). Lista por SHA/event push confirma los cinco. La entrada histórica PENDING de este run ahora tiene conclusión cancelled; no es PASS ni evidencia de fallo del test. No atribuir CI completa al SHA; no relanzar sin autorización. |
| `cdbdef0d8046a95567851eeebb2e41e054112c79` | 39898264772 | 1/1 completed/success; reconciliación histórica mission preview. |

**Total: 22/22 recibos recuperados e identificados por SHA exacto, 21 SUCCESS y 1 CANCELLED.** Es conteo de metadatos de runs elegidos por las fuentes, no de criterios cumplidos ni de toda CI del proyecto. La cancelación reportada no es un hallazgo nuevo de runtime; es actualización de procedencia histórica y no bloquea por sí misma otra versión.

Además, se consultaron los jobs y resúmenes de pasos de seis runs concretos; los seis jobs y sus pasos pertinentes se registran en success según el servicio:

| Run | Job ID | Paso(s) pertinente(s) confirmado(s) |
|---|---|---|
| 39784528925 | 119844079391 | Run tests |
| 39788783628 | 119858928045 | Run tests |
| 39811971089 | 119940350708 | Run tests |
| 39784529019 | 119844074682 | Canonical continuity admission and store; Chronicle store, runtime, and public entrypoints (entre otros) |
| 39784529075 | 119844075375 | Chronicle store and post-restart observation; Chronicle owner-backed runtime and restart recovery |
| 39898264772 | 120233625839 | Run tests; Bounded temporary cleanup regression |

Los nombres de pasos provienen del job remoto. Esta delta no releyó logs completos ni afirma ejecución nueva. Referencias CLI/fixtures exactas y cobertura de casos se conservan en sus documentos históricos.

**D14: resultado documental útil.** Los límites por entrada, por documento/store y de admisión de misión tienen antecedentes de verificación separados; la brecha original de mission preview del 22-oct no debe tratarse como no investigada: la reconciliación del 23-oct y ST L3573–3576 registran los límites operativos y la cobertura histórica correspondiente. No volver a investigar los 4 MiB como si no existiera resolución histórica; no afirmar por ello que todo recurso esté acotado ni transferirlo a TH-01 B. Presupuesto agregado/entorno y cobertura de la versión final siguen pendientes según alcance.

**D16: resultado documental útil.** Preservar los 21 recibos SUCCESS con sus SHA y el CANCELLED por separado; el SHA de producto final evaluable no está establecido por esta verificación. No usar el éxito de otro SHA para rellenarlo. No forzar la reejecución de un run antiguo cancelado por completar estadísticas. Si posteriormente se identifica un SHA candidato de producto y los requisitos/autoridades para probarlo, registrar únicamente los resultados correspondientes y las diferencias de cobertura pertinentes.

**No repetir:** esta sección completa el inventario histórico acotado que se proponía en §5. La próxima entrega material requiere una nueva pieza de evidencia directamente aplicable a un pendiente del §4; si no la hay, mantener los estados y esperar hasta disponer de ella. No abrir otra matriz general ni ejecutar experimentos suspendidos. El registro y el acta final siguen pendientes; M0 INCOMPLETE, authorization NOT_EVALUATED, protected effects STOP, UNKNOWN-STOP.
