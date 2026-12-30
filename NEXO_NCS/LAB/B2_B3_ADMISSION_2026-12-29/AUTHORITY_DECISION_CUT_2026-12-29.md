# Autoridad independiente: corte de decisión y dependencias de cierre

2026-12-29 · Investigación documental incremental · Sin selección de mecanismo

## 1. Resultado de la conciliación

TH-01 B obliga a demostrar que el dominio Termux no tiene autoridad efectiva sobre el estado y las decisiones confiables. No obliga por sí mismo a demostrar detección de toda restauración global no declarada. La separación local, la evidencia de un evento y el ancla monotónica externa son tres obligaciones distintas. Confundirlas conduce a investigar tecnologías que no resuelven el bloqueo inmediato.

Se verificaron los siguientes puntos remotos y se releyeron las fuentes indicadas, sin repetir los ensayos anteriores:

| Fuente | Revisión / blob | Apartado |
|---|---|---|
| Plan mínimo Snow, NCS_M0_MINIMUM_SAFE_CLOSURE_PLAN_2026-11-10.md | 3875ca36c8b7cfd8a26db393c2c6297b1f0e3fbc / 4bd82da146779a4507a71b047afde8442340f23d | L8, L11–13, T-02/T-03/T-07 |
| T02, NCS_M0_T02_EXTERNAL_MONOTONIC_ANCHOR_OPTIONS_2026-11-12.md | 3875ca36c8b7cfd8a26db393c2c6297b1f0e3fbc / bd8f0aee2406f7cfc7af731d6c9fb6a03aa6d16b | §2–4 |
| Auditoría NCS_M0_CLAUDE_ADVERSARIAL_CLOSURE_AUDIT_2026-12-28.md | 2019cdd593585ce894e86e021d043f7b1352922d / 3b734f55b9688575403ee855ff90d9312caa08e4 | §12.6, §13, §14.3–4, §15.2, §19–21 |
| M0_ACCEPTANCE_MATRIX_RC5_2026-12-29.md | 9ae714616f504e8bafb34107aefba64546c7585a / 150e198711f644a1a6309139d18466e3f0cb211b | A03, B06, C09/C10/C12, D17 y aplicabilidad |
| FRESHNESS.md | 5fba232e6e53f7e99d2fd64604c53bc711a04061 / 9f6cd10954b95a666c1dba04b45e24dc416ea32d | Próximas obligaciones |
| O0_R3_ANTIGRAVITY_REVIEW_2026-12-29.md | 5fba232e6e53f7e99d2fd64604c53bc711a04061 / e25e925baa6aaa48fde5ad47b783d90bc1a29091 | Intento de resolución y próxima acción |

A-08 A conservó D-RB-04 A como requisito ratificado NO SATISFECHO, fuera del claim restringido histórico. TH-01 B amplió el alcance frente a T-TERMUX y conservó expresamente la exclusión de restauración global no declarada y la moratoria. No se deduce ni incumplimiento nuevo ni satisfacción del ancla a partir de una frontera local. La matriz RC5 exige resolver las brechas dentro del alcance, no contiene autorización para cambiarlo. La adjudicación final de alcance corresponde al propietario; si existiera una fuente posterior contradictoria, reconciliar antes de promover el cierre. D-RB-09 es registro externo de incidente, no ancla; A-04/A-06 requieren sus propias evidencias. No se reabre T02/A-07 ni se elige forma de ancla.

## 2. Discriminador para elegir qué investigar y cuándo parar

| Pregunta | Evidencia necesaria | Evidencia actual / decisión |
|---|---|---|
| Q1. ¿Puede una frontera local impedir que Termux defina unilateralmente estado y decisiones confiables? | Identidad efectiva separada, control exclusivo de código, datos, validación y publicación, entradas delimitadas y procedencia independiente, incluidas las capacidades relevantes. | Diseño abstracto §14.3/H0; P0 sólo fuente. UNKNOWN. Es la primera dependencia material. |
| Q2. ¿Se puede dar fe de un intento concreto sin depender de quien lo declara? | Identidad del actor, objeto, intento, resultado, ventana y cobertura verificables con controles positivos; oráculo O0 completo existente. | O0-R3 bloqueante; informe Antigravity ya filtró las familias consideradas. Un registro del estado inalterado no acredita el evento. |
| Q3. ¿La semántica de continuidad y exclusividad se cumple dentro de la autoridad? | Evidencias separadas para B2/O4, B3/P05-C/P07-C, vigencia, recuperación y correspondencia de efectos; resultados ligados al candidato exacto y entorno. | Ensayos sintéticos útiles, no implementación ni evidencia integrada. FRESHNESS acotó el orden de decisiones. No repetirlo para responder Q1/Q2. |
| Q4. ¿Se detecta rollback coherente fuera de la capacidad local definida por TH-01 B? | Ancla monotónica realmente independiente del ámbito restaurable, constatación previa a admisión y diseño autorizado. | D-RB-04 A sigue no satisfecha. No incorporarla por inferencia a Q1 ni confundirla con registro externo de incidentes. Restore conocido o sospechado sigue STOP. |

Corte lógico: incluso si una autoridad separada ofrece un estado auténtico respecto a Termux, eso no demuestra que un evento externo haya ocurrido ni que la autoridad resista una restauración coherente de todos sus datos. A la inversa, un testigo de un evento aislado no autoriza una transición. Cada conclusión necesita evidencia de su propia afirmación. La propiedad Q3 no se deriva de Q1. F-TH-01…08 y todos los predicados vigentes se conservan.

## 3. Filtrar diseños antes de preparar inversión

Tres clases abstractas, no tecnologías seleccionadas:

- Almacenamiento privado de afirmaciones decididas por un cliente no confiable: insuficiente para Q1. No hay separación efectiva de la decisión.
- Frontera que posee código decisor, identidad, estado y publicación confiables, manteniendo fuera planificación y experiencia de usuario: candidata condicional para Q1. Debe reconciliar A-01 y demostrar F-TH-01…08. No requiere trasladar todo Nexo por definición, ni acredita una nueva arquitectura.
- Frontera local más ancla fuera del ámbito restaurable: podría abordar además Q4 si satisface sus requisitos. Es una ampliación de evidencia separada, no un requisito de selección automática de la segunda clase.

El candidato de host para Core JS sin modificaciones conserva la carga de evidencia de paridad P1. Una reimplementación no se beneficia de los recibos de RC5 como si fueran propios; requeriría una decisión separada y equivalencia nueva. Ninguno de los tres constituye permiso para implementar, migrar datos o activar efectos.

## 4. Siguiente corte mínimo

1. Reutilizar el paquete de revisión R1/R2 ya preparado en §21 de la auditoría, sin reconstruir anexos. Esperar revisión externa independiente si está disponible; no atribuirla a Sol ni a este documento.
2. Establecer si existe nueva evidencia de capacidad o de un recurso permitido para Q1/Q2. Si no existe, mantener UNKNOWN; no construir ni ejecutar otro ensayo equivalente, ni buscar un observador que rebaje el oráculo O0. No gastar Astra en reconstruir AOSP, T02, las campañas de concurrencia o el argumento de indistinguibilidad.
3. Si aparece una alternativa material no evaluada, preparar únicamente la pregunta residual exacta con capacidades verificadas, contrato, premisas y controles; entonces considerar Astra como revisor de resolución, no como recuperador de contexto. La carencia de recurso o evidencia física no se solventa con más razonamiento. En particular, no iniciar P1 integrado ni elegir host hasta confirmar el orden de trabajo conforme H0/H2/R3.
4. En ausencia de avance material en Q1/Q2, pasar Sol a una línea independiente de utilidad ya identificada: delta de cobertura D14/D16 ligado a RC5 y a regresiones obligatorias, sin rehacer las 10 ejecuciones de CI ni los ensayos anteriores. No reiterar esta conciliación si no cambian sus fuentes. Cualquier modificación o nueva ejecución se propone por separado.

**Disposición:** no hay nuevo PASS ni bloqueo cerrado técnicamente. Se ha separado una obligación histórica de rollback global de la ruta inmediata de evidencia local; se recomienda no asignar ninguna misión a Astra todavía si falta evidencia material. Autoridad local independiente UNPROVEN; O0-R3 UNKNOWN/BLOCKING; P0-00…09 y P1 NOT-RUN. B2/B3 abiertos, D14/D16 pendientes de aceptación global. M0 INCOMPLETE · authorization NOT_EVALUATED · protected effects STOP · UNKNOWN-STOP.

Publicación exclusivamente documental en laboratorio B2/B3. RC4, RC5, main, matriz de aceptación, rama P0 y contratos/gates quedan sin cambios. No se ejecutaron pruebas, CI, build, instalación, acciones sobre dispositivo, ni efectos protegidos.
