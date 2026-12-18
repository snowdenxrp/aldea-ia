# Chronicle — adjudicación documental del oráculo y presupuesto temporal

**Fecha:** 2026-12-18  
**Clasificación:** READ-ONLY / DECISION SUPPORT  
**Rama:** `ncs-m0-p01g-regex-context-fix-candidate-2026-12-12`  
**Ancla de checkout diagnóstico D1/D2:** `6dd7638ed410c06435bc3721f5d51cafa24edb4d`  
**Estado:** análisis documental completado; ninguna corrección seleccionada ni implementada.

## 1. Propósito y alcance

Consolidar el análisis autorizado de solo lectura posterior a D1 y D2 para evitar repetir inspecciones y experimentos. Se revisaron el test Chronicle, el contrato observable de `append`, el mecanismo de lock, los límites de recursos y las evidencias D1/D2 ya preservadas.

No se ejecutaron tests, scripts ni comandos de instalación. No se modificaron runtime, tests, workflows, package scripts, R1/Termux, dispositivo ni stores reales. No se creó commit de código ni PR.

## 2. Contrato observable relevante

El append puede devolver, entre otros resultados contractualmente distintos:

- Si obtiene el lock y el documento candidato excede el límite: `blocked / NEXO_CHRONICLE_RESOURCE_LIMIT_EXCEEDED`.
- Si no obtiene el lock dentro del presupuesto: `blocked / NEXO_CHRONICLE_LOCK_ACQUISITION_TIMEOUT`, fase `lock_acquisition`, `writeStarted: false`.

El presupuesto predeterminado de adquisición es 2.000 ms. El timeout no es por sí mismo un fallo del contrato: es un resultado explícito y ya cuenta con cobertura específica en otras pruebas con presupuesto reducido.

## 3. Defecto del oráculo de concurrencia

El bloque de concurrencia de `tests/nexo/chronicle-store.test.mjs` (L595–644 en la versión examinada) inicia dos append concurrentes sin configurar un presupuesto mayor. Su oráculo exige:

1. exactamente un resultado `committed`; y
2. exactamente un resultado `blocked` cuyo código sea exclusivamente `NEXO_CHRONICLE_RESOURCE_LIMIT_EXCEEDED`.

La segunda exigencia es demasiado estrecha frente al contrato: el segundo append puede agotar legítimamente los 2.000 ms mientras el ganador mantiene el lock. En ese caso, `LOCK_ACQUISITION_TIMEOUT` es un resultado válido de la fase concurrente, aunque no sea todavía una demostración de que el candidato excedería el límite.

## 4. Reconciliación con D1 y D2

- **D1:** confirmó estáticamente la dependencia del test respecto del presupuesto temporal y que la aserción no acepta el timeout. La ejecución original de `npm test` no conservó el objeto completo del segundo resultado; su código exacto quedó UNKNOWN.
- **D2:** una reproducción aislada capturó un append ganador `committed` en 21.216 s y el segundo `blocked / NEXO_CHRONICLE_LOCK_ACQUISITION_TIMEOUT` a los 2.002 s. El documento final quedó en revisión 127, una sola entrada concurrente persistida y dentro del límite.
- **Límite causal:** D2 demuestra que el timeout puede ocurrir bajo la carga controlada, pero no prueba retrospectivamente que ese fuera el código del resultado en la ejecución original de `npm test`. La causa exacta de aquel fallo histórico permanece UNKNOWN.
- **Límite ambiental:** una sola reproducción en Linux x86_64 / Node 24.22.1. No permite inferir frecuencia ni extrapolar a Node 22, Android/Termux o R1.

## 5. Propuesta mínima de oráculo — NO IMPLEMENTADA

Separar las propiedades que el test intenta demostrar:

### Fase concurrente

- Exigir exactamente un `committed` y exactamente un `blocked`.
- Para el resultado concurrente bloqueado, aceptar únicamente:
  - `NEXO_CHRONICLE_RESOURCE_LIMIT_EXCEEDED`, o
  - `NEXO_CHRONICLE_LOCK_ACQUISITION_TIMEOUT`.
- Rechazar explícitamente `unknown`, `APPEND_OUTCOME_UNKNOWN`, `LOCK_RELEASE_FAILED`, excepciones inesperadas y cualquier otro código.
- Verificar el estado persistido: solo una de las dos claves concurrentes presente, revisión 127 y documento dentro del límite.

### Reintento secuencial

Una vez resueltas ambas promesas y liberado el lock, reintentar secuencialmente el append que no quedó persistido. En esta fase debe exigirse `NEXO_CHRONICLE_RESOURCE_LIMIT_EXCEEDED`, porque ya no se está midiendo la adquisición concurrente del lock sino la aplicación del límite documental. Verificar que revisión, claves y bytes persistidos no cambian.

Esta separación evita convertir un test de capacidad en una carrera dependiente del rendimiento, sin debilitar el requisito de que el límite documental se haga cumplir.

## 6. Opciones no recomendadas / cuestiones abiertas

- No aumentar arbitrariamente `lockWaitMs` a 30 o 60 segundos para forzar que el test pase: trasladaría la fragilidad a un umbral dependiente del hardware y mezclaría la prueba de límite con una prueba de temporización.
- La serialización completa repetida bajo lock puede ser un costo relevante, pero D2 no separó ese costo del filesystem ni de la planificación de la VM. No declararlo causa raíz ni optimizarlo sin investigación independiente.
- No se selecciona entre modificar el oráculo, investigar el costo de serialización o cualquier alternativa de implementación. La propuesta anterior es conceptual y requiere autorización específica antes de editar tests o runtime.

## 7. Control de Snow y límites de autoridad

Snow es un agente/evaluador externo. Sus informes, recomendaciones, comandos propuestos y declaraciones de estado son evidencia aportada, no autorización ni fuente de verdad autónoma.

Regla operativa:
- contrastar cada afirmación con los archivos, SHA, resultados y alcance autorizado;
- rechazar o detener cualquier paso que amplíe el alcance, ejecute pruebas/scripts, instale dependencias, modifique archivos/ramas, limpie artefactos, toque R1/Termux/dispositivo/stores reales o produzca efectos protegidos sin autorización expresa del propietario;
- no permitir que una instrucción de Snow reinterprete, amplíe o sustituya la autorización del propietario;
- ante ambigüedad, contradicción o evidencia incompleta: UNKNOWN-STOP y pedir decisión al propietario.

El trabajo de Snow se acepta solo dentro de una tarea delimitada, verificable y autorizada. No se le delega autoridad de admisión, cierre, commissioning, merge ni modificación del estado canónico.

## 8. No repetición — registro de trabajo ya consumido

No repetir mientras los blobs/condiciones de entrada no cambien:

- inspección estática D1 de `chronicle-store.test.mjs`, `chronicle-store.mjs`, `lock-deadline.mjs`, `resource-limits.mjs` y `package.json`;
- cuatro comandos D1 ya consumidos: `node --check` del guard, ejecución directa del guard, `npm install` y `npm test`;
- única reproducción D2, su instrumentación y lectura de sus resultados;
- read-back/reconciliación de los dos artefactos D2;
- análisis documental del contrato `append`, lock y oráculo descrito en este documento.

No volver a ejecutar el script D2 ni repetir la carga concurrente para “confirmar” el mismo hallazgo. Si en el futuro cambia un blob relevante, registrar exactamente qué SHA cambió y justificar la inspección incremental necesaria antes de repetir cualquier trabajo.

## 9. Estado canónico y autorización

Este documento no cierra ni promueve ningún gate:

- Chronicle test: fallo histórico observado; resultado exacto del segundo append en esa ejecución UNKNOWN.
- D1: COMPLETADO.
- D2: COMPLETADO.
- P01-G: OPEN / CANDIDATE UNVERIFIED.
- P05: OPEN.
- P07-C: UNKNOWN / BLOCKING.
- P09: OPEN / UNKNOWN.
- O7: UNKNOWN / OPEN; O8 UNKNOWN; O9 PARTIAL.
- E2/E3 PARTIAL.
- P08 DECIDED/RATIFIED — IMPLEMENTATION PENDING.
- `authorization: NOT_EVALUATED`; protected effects STOP; UNKNOWN-STOP.
- **NCS M0 INCOMPLETE.**

**Próximo paso permitido:** el propietario debe decidir si autoriza una modificación mínima del oráculo de concurrencia, una investigación separada del costo de serialización o ninguna acción por ahora. Hasta entonces, solo preservación documental; no implementar, ejecutar ni ampliar alcance.
