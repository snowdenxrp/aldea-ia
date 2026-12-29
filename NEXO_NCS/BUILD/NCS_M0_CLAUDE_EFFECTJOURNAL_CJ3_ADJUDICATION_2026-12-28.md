# NCS M0 — Adjudicación de Claude CJ3: recuperación de effectJournal
Fecha local: 2026-12-28. Revisión documental de la tercera intervención entregada por Kevin. No es una autorización operacional.

## 1. Procedencia y alcance exacto

- Original sin edición: `NEXO_NCS/RESEARCH/EXTERNAL_AI_REVIEWS/2026-12-28_CLAUDE_EFFECTJOURNAL_CJ3.md`; adjunto del propietario «NCS M0 recuperacion effectJournal.md», 13 618 bytes, SHA-256 `c7fe43bfae6b7581e4193340d0a11d4ea91f9bb70f3eada15fa53b57db5db681`, Git blob `147f7908dff01662e6e47b517b9f054de02bb5df`.
- Claude indica `49f5a74`, resuelto a `49f5a74180dc7722fb1ef42e9bbc608431c15fb3`, árbol `643607478f15ab84d4a327562dac56cd635bcdfc`. HEAD base rama auditoría `47c0bee21ab140dc08de4d0588e2c1d59b4d5497`, árbol `2639404ddd811b249ab9b90bf84fbe4142d71294`. HEAD laboratorio TH-01 B P0 `2019cdd593585ce894e86e021d043f7b1352922d`, árbol `4e9c2a3175e2ce59c31660fea372fe4c022ce52d`. Árboles remotos completos, no truncados. Los 16 blobs siguientes son idénticos en los tres árboles (15 fuentes/fixture de reconstrucción + prueba de Chronicle). La equivalencia es por archivos enumerados, no de todos los árboles ni de ejecución.
- Contexto previo: `NEXO_NCS/BUILD/NCS_M0_CLAUDE_ADVERSARIAL_CLOSURE_AUDIT_2026-12-28.md` §§11.5–11.9 (W-N6, matriz A–E, tests y obligaciones) y §15 (diseño H0–H3/P0/P1). No repetir investigación previa sin delta.
- Esta entrega **NO** es la revisión externa R1/R2 del laboratorio Java: ese paquete permanece separado en `NEXO_NCS/RESEARCH/EXTERNAL_AI_REVIEWS/NCS_M0_TH01B_P0_R1_R2_REVIEW_PACKET_2026-12-28.md` de la rama `ncs-m0-th01-b-p0-lab-source-2026-12-28`. No imputar aprobación del laboratorio, selección de tecnología, build, CI o instalación a esta revisión.
- Método: lectura estática dirigida de fuentes remotas y oráculos existentes, no reproducción de tests, no laboratorio, no modificación de código, gates, STATUS ni main. CONFIRMED sólo significa propiedad de fuente bajo sus precondiciones; NOT-RUN no es PASS.

| Blob verificado en los tres árboles | Git blob |
|---|---|
| `src/nexo/application/chronicle-append.mjs` | `898c5af1e93734666e2924a675503739ed17e9bf` |
| `src/nexo/core/owner-backed-runtime.mjs` | `a7a014489209273ce78d0103afa785728d4c467c` |
| `src/nexo/core/continuity-owner.mjs` | `6d1fa37745ca57e5ab5093b9cdcabf1ff5495261` |
| `src/nexo/core/continuity-store-internal.mjs` | `440870f546b2ce8e4c497b348945ca3b71253872` |
| `src/nexo/core/chronicle-store.mjs` | `59d2fdebbcd6ddfb3bbe9524d8da7f52397b4e3a` |
| `src/nexo/adapters/chronicle-effect.mjs` | `6daf742eb0048724557151a728bf807613a854e9` |
| `src/nexo/adapters/chronicle-observation.mjs` | `82c7531fcb143f38a5f121ffcc5b5ab44a9d419f` |
| `src/nexo/core/continuity-snapshot.mjs` | `56cbd1753f1fa3fb67c3592e5a5664b58d96c4c3` |
| `src/nexo/core/continuity-contract.mjs` | `6ea25fa828ca7ceb9c82984e2a7e768888b2cd8a` |
| `src/nexo/core/continuity-operations.mjs` | `cc295e3bf9fe1c0c4ae7e0de172d0d22e8d9b3c5` |
| `src/nexo/runtime.js` | `30095725e6676fb3dddfd510fbf1915c22694c50` |
| `src/nexo/orchestrator.js` | `9f87a53fee59163c05dde30c8260cfe9b46208fa` |
| `src/shared/effect-adapter.mjs` | `fd9dbbb55a5be8fff389f5e9f645920967e10415` |
| `tests/nexo/restart-reconstruction.test.mjs` | `a8ebd45332f26b006fc1a7bebdccaeef05179084` |
| `src/nexo/mission-memory.mjs` | `7154c1a2632328e14ca873f24f90b7c650f33956` |
| `tests/nexo/chronicle-runtime.test.mjs` | `96704027abe6dbde308ce9b86a4597985afe3069` |

## 2. Delta prioritario: CJ3-RACE (B2 de Claude, no B2/O4 del gate)

**SOURCE-CONFIRMED: ventana causal en el código. EXECUTION: NOT-RUN.** Carrera relevante incluso entre participantes cooperativos con almacenes íntegros e identidad idéntica; no presupone atacante T-TERMUX ni B2 de liberación del lock.

1. La aplicación abre stores/owner y crea su propio adapter por invocación; una misma misión con identidad y contenido correctos alcanza el runtime (chronicle-append:309–339,390–406). No se observa exclusión de operación completa en dicha ruta.
2. P1 publica PREPARED en revisión r y recibe confirmación exacta siguiente (owner:494–509; runtime:286–341). La exclusión del store cubre CAS, no la duración del despacho (store-internal:479–550 y liberación posterior).
3. P1 aún no entra en append. P2, sobre los mismos stores, lee PREPARED; runtime:182–239 elige reconciliar existente **sin despachar**. El verifier lee Chronicle; si no hay clave, devuelve `not_applied` y evidencia de ausencia a esa revisión Chronicle (chronicle-observation:68–97). No hay comprobación de que ya no pueda despachar P1.
4. Owner:752–827 valida la obligación y vuelve a leer revisión de Continuity; si sigue r, el CAS publica `reconciled_observed` con `reconciliation.status=not_applied` (834–862), avanzando a r+1. La observación era cierta en aquel instante, pero **no certifica que un efecto no pueda ocurrir después**. El estado no es settlement de applied.
5. P1 conserva un recibo PREPARED válido en forma. runtime:343–353 y shared/effect-adapter:389–411 sólo comprueban la identidad/recibo, no su vigencia frente a la nueva revisión; executeFresh:321–340 invoca el handler, que llama al append real (chronicle-effect:59–83). Si se cumplen condiciones normales del lock/deadline y escritura, Chronicle publica una entrada.
6. P1 intenta lineage con expectedRevision r (runtime:369–405), pero owner:540–556 detecta r+1. Retorno esperado UNKNOWN, dispatchAttempted true, sin outcome confirmado. Un P3 que lea `reconciled_observed` no es reevaluado en la ruta inspeccionada (runtime:235–239: `NEXO_CHRONICLE_EXISTING_OBLIGATION_UNRESOLVED`), sin redispatch.
7. Consecuencia esperada: un efecto aplicado y un registro de ausencia histórica que no se reconcilia nuevamente por esta ruta. No es prueba de doble append, de promoción autoritativa ni de bloqueo perpetuo de cualquier mecanismo futuro. No afirmar que la observación original mintió; la insuficiencia es causal. No confundir independencia de la carrera respecto de TH-01 con demostración en dispositivo R1.

La comprobación de revisión previa a CAS protege contra un cambio *ya publicado en Continuity*, no contra el despacho todavía autorizado por el recibo previo. Un lock del archivo Chronicle tampoco resuelve por sí solo el intervalo en el que no existe entrada.

### Cobertura preexistente y oráculo nuevo

`tests/nexo/chronicle-runtime.test.mjs` (blob de tabla): 1343–1370 usa Promise.all y exige al menos un completed, <=1 dispatch, una entrada y replay completado sin cambios; **no fuerza** que el segundo termine la reconciliación mientras el primero esté suspendido antes del append. 1402–1433 prueba PREPARED+append ya efectuado seguido de reopen con 0 redispatch; 1435–1451 replay; 1452–1478 PREPARED ausente de Chronicle conserva bloqueo/0 dispatch y deja reconciled_observed. Estas últimas pruebas no tienen un dispatcher vivo que pueda publicar después. Reutilizar esos controles; no afirmar ausencia de T8 en todos los tests del repositorio (no se inspeccionó exhaustivamente).
 
**CJ3-T8 propuesto, NOT-RUN:** únicamente tras autorización separada, en rama/fixture aislados y árbol fijado. Usar dos owners reales y adapters del contrato Chronicle sobre dos archivos nuevos en un directorio temporal; sincronización determinista (no sleeps ni mera repetición de Promise.all) después de la confirmación de P1 y antes del append real. Registrar r, resultado de P2 y readback independiente de ausencia/journal en r+1 mientras P1 siga bloqueado. Reanudar P1; registrar count del handler, resultado de append, conflicto de lineage y ambos stores leídos independientemente. P3 con misma identidad debe registrar resultado y count. Confirmación del caso: r+1 conserva `reconciled_observed/not_applied`, exactamente una entrada Chronicle coincide con la identidad y payload, no existe outcome confirmado, P3 no despacha y no repara esa divergencia. Control positivo: observar sólo después de append y recuperar applied sin redespachar. Control de alcance: un solo dispatch, dos stores propios, sin alteración de JSON, UID adversarial ni fallos sintéticos de lock; harness no es código productivo ni testimonio de crash o durabilidad. Si el escenario no alcanza todos los cortes o el plazo vence, UNKNOWN; no convertirlo en refutación. No ejecutar o publicar harness por esta adjudicación.

**Obligación propuesta CJ3-F1 (no gate):** no concluir no-aplicación de modo irreversible mientras un despacho habilitado pueda materializarse. La evidencia negativa suficiente debe estar causalmente después de la terminación o cercado efectivo de la capacidad de despacho para esa identidad; si no se prueba, mantener incertidumbre recuperable sin autorizar redispatch. Separar exclusión, captura de evidencia, recuperación segura, y progreso de la misión. No seleccionar diseño (fencing, sesión, locks, etc.) por inferencia, ni alterar protección M0.

## 3. Adjudicación A–E y límites

| ID Claude | Adjudicación / delta |
|---|---|
| A1 / B1 | Defensa estática ya documentada §11.6: con PREPARED íntegra, recuperación del owner no redespacha; puede observar applied aun antes de lineage, luego outcome. Refuta redespacho automático en ese caso, no todos los fallos de proceso. |
| A2 / C1 | Re-admisión condicional a ausencia de esa obligación y misión/paso canónicamente planned, dependencias y contratos válidos, sin outcome bloqueante. Owner no consulta executions/Chronicle antes del nuevo PREPARED (runtime:243–353; owner:430–505). No atribuir origen de desaparición a crash. Chronicle intacto deduplica la misma clave y contenido (store:324–327). Dispatch distinto de nueva entrada y de efecto protegido. Conservar §11.6. |
| A3 / B3 | writeEnvelope:195–211 y escritura Chronicle no demuestran fsync/orden frente a energía; distinguir commit visible/readback de persistencia física. No se encontró eliminación normal de PREPARED sólo por caída en los tramos inspeccionados; no es refutación universal de pérdida por crash, corrupción o I/O. UNKNOWN durabilidad e historial auténtico. |
| A4 | runtime.js legacy usa adapter.execute; callback opcional de persistencia no es contrato canónico. No se ha demostrado caller de producción que exponga esta ruta para efectos protegidos; no certificar inexistencia global. |
| B2 | CJ3-RACE, ventana nueva y prioritaria §2. No confundir con B2/O4 histórico. |
| C2 | Delta de precisión: con executions íntegro del primer append y pérdida selectiva de PREPARED antes de outcome, la reconstrucción usa attempts y journal, no executions como veto de dispatch. Si el primer handler resultó committed y el segundo already_present, chronicle-effect:78–83 conserva storeStatus en details; shared adapter:384–386 lo conserva en resultado. Owner:564–607 compara result íntegro después del handler y devuelve NEXO_EXECUTION_RESULT_MISMATCH si difiere. Una PREPARED nueva queda sin lineage nuevo; un siguiente intento entra a recuperación por observación aplicada (runtime:204–239), potencialmente completando con executions antiguo, no con discrepancia como veto durable. Es secuencia condicional a estado válido y resultado exacto; ningún fixture ejecutado ni alteración real demostrada. No repetir auditoría W-N6. |
| D1 / D2 / D3 | Snapshot acepta arreglos vacíos con versión/esquema/forma válidos; contract:111–128 vincula cada prepared a misión/paso, no demuestra completitud inversa. Corrección de referencia Claude L108–201: archivo real tiene 130 líneas. CAS:479–534 acepta candidato válido sin invariante histórico explícito; no equivale a que todo caller pueda publicarlo. Ruta ausente se bloquea, init Continuity separado (app:296,324–330); forma válida presente sin historia requiere distinguir historial auténtico. Canonical rechaza excesos, no poda demostrada; ni tombstone de pérdida en seams revisados ni prueba de pérdida por límites. Legacy mission-memory:1–19 reconoce settled/reconciled como descartables, incluso reconciled_observed que la ruta revisada no resuelve; tensión ya documentada §11.6, no evidencia de evicción canónica. |
| E1 / E2 | El veto del replan legacy depende de journal y condiciones adicionales; no se demuestra conexión de su sucesor a efecto protegido. Owner-backed sólo admite chronicle_append (runtime:167–180), no inferir exclusión global a partir de un entrypoint. |
| E3 | Mismo contenido y nuevo missionId significa nueva clave; append dedup por clave y no por contenido. La admisión de otra misión con igual texto no demuestra por sí misma una obligación equivalente ni un bypass (puede haber registros legítimamente repetidos). POLICY-UNKNOWN: definir identidad semántica de obligación y relación de sustitución/admisión primero, sin adoptar dedup por contenido por defecto. |

T1/T2/T4: principalmente reuso de §11.7, diferencia entre simulated reopen y crash real. T3/T5/T7: investigación de completitud/autenticidad ya en §11.6/TH-01 B, sólo fixtures conceptuales. T6 legacy: diferir salvo caller relevante. T9: depende de política de identidad. Todos los T1–T9 de Claude son propuestas tabulares, no archivos de tests ni resultados. Prioridad nueva T8, luego C2 sólo si se requiere prueba tras resolver amenaza y diseño. No ejecutar batería completa para aparentar progreso.

## 4. Continuidad y estado

M0 INCOMPLETE; authorization NOT_EVALUATED; protected effects STOP; UNKNOWN-STOP. No promoción de P05, B2/O4, B3, P07-C, P08, P09/O7, O8, O9, E2/E3 ni modificación de decisiones o commissioning. TH-01 B ratificada, viabilidad UNKNOWN; laboratorio P0 R1/R2 sigue separado y pendiente de su evidencia. La protección fail-closed no es sinónimo de recuperación ni disponibilidad. Una frontera distinta de UID no elimina por sí misma CJ3-RACE cooperativa.

Recomendación: registrar CJ3-T8 como próximo experimento aislado prioritario **pendiente de autorización explícita del propietario**, sin código productivo, sin suite completa/CI, sin datos reales, Android, efectos protegidos, main o gates. Mantener R1/R2 de P0 como línea separada, sin confundir entregables. Si se acepta, primero fijar branch/base y definir harness/oráculo; ejecutar sólo con permiso correspondiente. Si P0 ya tiene autorización en otro hilo, continuar sus pasos previamente aprobados, sin esta entrega como sustituto de la review Java. No repetir lectura de los 16 blobs sin cambio, §11 ni la carrera B2/O4 histórica. Este checkpoint se publica como documentación; STATUS permanece intacto y la relación se agrega al handoff y al índice del expediente, sin redefinir gates.
