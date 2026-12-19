# NCS M0 — distribución controlada de trabajo a IAs externas

**Fecha:** 2026-12-18  
**Rama de preservación:** `ncs-m0-p01g-regex-context-fix-candidate-2026-12-12`  
**HEAD comprobado antes de esta nota:** `53a145c8fac2771deb0358f71be83570c902940e`  
**Estado M0:** INCOMPLETE  
**Naturaleza:** plan de asignación; no es autorización de implementación ni promoción de gates.

## 1. Principio de autoridad

Qwen, DeepSeek, Snow y cualquier otra IA externa son fuentes de análisis/evaluación, no autoridades del proyecto. Sus resultados son datos no confiables hasta que se contrasten con los documentos canónicos, el SHA/blob exacto y el alcance autorizado por el propietario. Ninguna IA puede admitir evidencia por sí sola, cambiar gates, declarar M0 cerrado ni ampliar permisos.

No concederles acceso de escritura al repositorio, ramas, CI, dispositivo, R1/Termux o stores reales. Entregables de investigación: texto/documentos independientes para revisión; no código ni commits.

## 2. Distribución propuesta

### Qwen — revisión del oráculo Chronicle (solo lectura)

**Objetivo:** revisión independiente de la corrección mínima del test Chronicle, sin repetir D1/D2 y sin ejecutar pruebas.

**Base exacta:**
- Rama: `ncs-m0-p01g-regex-context-fix-candidate-2026-12-12`
- HEAD comprobado: `53a145c8fac2771deb0358f71be83570c902940e`
- Archivo: `tests/nexo/chronicle-store.test.mjs`
- Blob corregido: `cef642f262b4456f2a3c39626781ba359c611650`
- Implementación del oráculo: commit `f7f7fbb8deab5a38dfcdbc83cc2ca56482f7be61`
- Handoff: `NEXO_NCS/HANDOFF/NCS_NEXT_CHAT_2026-12-18_CHRONICLE_ORACLE_ADJUDICATION.md`

**Preguntas limitadas:**
1. ¿Las aserciones aceptan exactamente un resultado `committed` y uno `blocked`, y solo los dos códigos de bloqueo contractuales?
2. ¿Se identifica dinámicamente la operación ganadora y se demuestra que solo esa operación quedó persistida?
3. ¿El reintento secuencial de la operación perdedora exige el límite documental y demuestra que los bytes no cambiaron?
4. ¿Existe una ruta lógica de falso positivo o falso negativo en el oráculo, demostrable desde el código del test y el contrato disponible?
5. ¿Qué afirmaciones no pueden concluirse sin ejecutar el test?

**Límites:** no ejecutar comandos/tests; no repetir D1/D2; no modificar archivos; no proponer cambios de runtime; no declarar PASS. Si no encuentra defecto, indicar explícitamente qué propiedades verificó y qué queda sin verificar.

**Entrega:** dictamen con rutas, líneas, SHA/blob, razonamiento reproducible, contraejemplo concreto si existe y clasificación (defecto demostrado / riesgo no demostrado / sin hallazgo).

### DeepSeek — búsqueda de delta adversarial P07-C B2/B3

**Objetivo:** determinar si existe evidencia o contraejemplo nuevo y específico que no estuviera en su análisis previo. No rehacer la arquitectura general de filesystem ni repetir los hallazgos ya registrados.

**Base documental obligatoria:** leer primero STATUS y el handoff vigente; después la reconciliación P07-C B2/B3 en STATUS y los expedientes citados allí. Comparar cada posible hallazgo con el historial previo de DeepSeek, incluido el resultado anterior limitado a observaciones sobre HPKE.

**Preguntas limitadas:**
1. ¿Apareció una superficie, caller, transición o primitiva no cubierta previamente que cambie la demostración de B2 (identidad del objeto afectado frente a sustitución/TOCTOU)?
2. ¿Apareció una evidencia nueva que cambie B3 (estado durable tras muerte del owner y lectura independiente)?
3. Para cada supuesto hallazgo, ¿cuál es el SHA/blob nuevo y por qué no es una reformulación de K1–K3, O1–O9 o del análisis previo?
4. Si no hay delta verificable, ¿puede confirmar que no debe reabrirse el trabajo?

**Límites:** solo análisis documental/read-only; no ejecutar código, pruebas, syscalls, experimentos de filesystem, cleanup o readmission; no seleccionar mecanismos; no tocar R1/Termux, dispositivo, stores, ramas, CI ni PR. No repetir la arquitectura low-level ya entregada. No inventar un contraejemplo hipotético como si fuera evidencia observada.

**Entrega:** matriz de delta (hallazgo previo / evidencia nueva / SHA y blob / impacto en B2 o B3 / reproducibilidad / conclusión). Si no existe delta, entregar `NO DELTA — NO REOPEN`.

## 3. Snow — ejecución ya asignada

Snow ya recibió la tarea acotada de ejecutar una sola vez el test Chronicle modificado en el SHA y blob indicados en el handoff. No asignar otra ejecución ni repetir D1/D2. Su informe queda pendiente de recepción y corroboración.

## 4. Otras IAs

- Gemini: no repetir D2/P03/P04/P05 ni auditorías generales ya cubiertas.
- Claude y otros agentes: no asignar trabajo hasta identificar un gap independiente y comprobar que no existe una entrega previa equivalente.
- No activar una ronda general de “auditoría M0 completa”; las tareas deben ser atómicas y ligadas a un gap concreto.

## 5. Protocolo de recepción y adjudicación

1. Recuperar el entregable íntegro, no solo su resumen.
2. Identificar qué versión exacta de cada archivo/documento consultó el agente.
3. Separar hechos observados, inferencias, hipótesis y recomendaciones.
4. Comparar contra STATUS, handoff y expedientes ya preservados.
5. Rechazar como delta cualquier repetición o afirmación sin SHA/blob/evidencia.
6. No incorporar propuestas de cambio de código sin autorización separada.
7. Actualizar los documentos canónicos y verificar el read-back remoto antes de declarar guardado.

## 6. Estado que no cambia por esta asignación

La distribución de trabajo no modifica gates ni autorización:
- P01-G OPEN / CANDIDATE UNVERIFIED.
- P05 OPEN.
- P07-C UNKNOWN / BLOCKING.
- P09 OPEN / UNKNOWN.
- O7 UNKNOWN/OPEN; O8 UNKNOWN; O9 PARTIAL.
- E2/E3 PARTIAL.
- P08 DECIDED/RATIFIED — IMPLEMENTATION PENDING.
- `authorization: NOT_EVALUATED`; protected effects STOP; UNKNOWN-STOP.
- **NCS M0 INCOMPLETE.**

**Siguiente acción:** recibir el resultado de Snow; en paralelo, el propietario puede enviar a Qwen y DeepSeek las instrucciones separadas de las secciones 2. No promover ningún gate hasta la adjudicación con evidencia.
