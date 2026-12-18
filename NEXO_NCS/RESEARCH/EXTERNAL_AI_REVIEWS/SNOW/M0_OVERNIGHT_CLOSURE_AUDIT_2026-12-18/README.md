# NCS M0 — Misión nocturna de auditoría adversarial de cierre
**Fecha:** 2026-12-18  
**Tipo:** investigación documental y análisis estático de solo lectura  
**Rama de misión:** `ncs-m0-overnight-closure-audit-2026-12-18`  
**Base declarada:** `ncs-m0-p01g-template-interpolation-fix-2026-12-05`  
**Estado:** instrucciones de investigación; no constituye autorización de cierre ni de implementación.

## 1. Propósito

Realizar una auditoría integral, adversarial y orientada a evidencia de todos los bloqueos y criterios todavía abiertos de NCS M0. El objetivo no es encontrar argumentos para declarar M0 cerrado, sino determinar con rigor:

1. qué criterios de M0 están realmente satisfechos;
2. cuáles siguen abiertos o bloqueados;
3. qué evidencia verificable falta para cada uno;
4. qué contradicciones entre fuentes, informes, ramas, commits, blobs, pruebas y decisiones pueden resolverse;
5. qué decisiones corresponden exclusivamente al propietario;
6. cuál es la ruta mínima, ordenada y segura hacia un cierre demostrable de M0.

Snow actúa como investigador/evaluador, no como autoridad de admisión, propietario ni aprobador. La adjudicación final corresponde al propietario y al evaluador principal de NCS. **No se permite declarar M0 cerrado, cambiar gates ni convertir una propuesta en decisión ratificada.**

## 2. Límites obligatorios

La misión es estrictamente M0 y de solo lectura.

- No modificar código, tests, workflows, configuraciones, permisos, ramas canónicas, PRs ni `main`.
- No ejecutar código del proyecto, tests, scripts, aplicaciones, syscalls, pruebas de filesystem, benchmarks ni experimentos operativos.
- No tocar R1, POCO/Android, Termux, stores reales, datos persistentes, bootstrap, locks activos, memoria Lúmina ni efectos protegidos.
- No realizar cleanup, recovery, reaping, readmission, commissioning ni operaciones que puedan cambiar estado.
- No seleccionar ni recomendar como decisión adoptada SQLite, WAL, flock/fcntl/OFD, renameat2, dirfd/openat2, generaciones, tombstones, journals ni otra primitiva. Se pueden comparar familias solo si ayuda a describir requisitos ya documentados, sin elegir mecanismo.
- No reabrir decisiones ratificadas salvo evidencia concreta de contradicción, alcance mal entendido o cambio posterior de autoridad.
- No repetir inventarios, pruebas, CI o auditorías existentes si los SHAs/blobs relevantes no han cambiado. Reutilizar la evidencia exacta y explicar su alcance.
- No usar una rama de investigación como sustituto del estado canónico del producto.
- No copiar un STATUS histórico/archivado sobre el STATUS canónico.
- No pedir credenciales ni acceso adicional para sortear restricciones.

Los únicos cambios permitidos son los artefactos de investigación nuevos en la rama de esta misión, sin alterar ni sobrescribir entregas previas. Si Snow no tiene permiso para escribir esa rama, entregar los archivos como adjuntos independientes y comunicarlo; no intentar escribir en otra rama.

## 3. Navegación y precedencia de fuentes

Antes de investigar, recuperar y verificar los documentos obligatorios desde el repositorio y refs reales:

1. `NEXO_NCS/STATUS.md` de la rama canónica activa.
2. El handoff exacto que STATUS señale como vigente.
3. `NEXO_NCS/README.md`, `NEXO_NCS/MASTER/README.md`, la directiva estratégica y `NEXO_NCS/CORE/README.md`.
4. `NEXO_NCS/OPERATIONS/NON_REPETITION_PROTOCOL.md`, verificando expresamente su estado de integración. El propio archivo recuperado contiene una declaración histórica de propuesta en PR #111; no asumir que es normativamente integrado sin comprobar la precedencia actual.
5. Los BUILD, DECISIONS, pruebas, revisiones y handoffs citados por STATUS y por el handoff vigente.
6. Los nueve informes de la misión M0 Closure Intelligence de 2026-12-17, sus hashes, manifiestos y rama de entrega.
7. GRAND MISSION 02: informe principal y los cuatro fragmentos, incluyendo sus hashes y el checkpoint documental.
8. Evidencia técnica anterior que STATUS declare reutilizable, verificando igualdad de SHA/blob antes de reutilizarla.

Para cada fuente registra ruta, rama/ref, commit SHA, blob SHA, fecha/versión si existe y condición (canónica, propuesta, archivada, histórica, supersedida o no verificada). No mezclar evidencia de distintos snapshots como si perteneciera a un mismo árbol.

**Advertencia ya observada:** el STATUS consultado contiene deltas históricos y precedencias posteriores. No tomar el primer párrafo ni una entrada antigua como estado actual sin reconstruir la cadena de precedencia. El protocolo de no repetición también requiere comprobar su estado de integración, no asumirlo.

## 4. Puntos de partida conocidos que deben verificarse, no aceptarse ciegamente

### 4.1 GRAND MISSION 02 — B2/B3

La adjudicación recibida indica:

- La ruta retry de Continuity contiene una segunda eliminación recursiva por nombre sin volver a validar propiedad/identidad: defecto de flujo de control documentado.
- La manifestación de la carrera en R1 no está demostrada; no llamarla exploit reproducido.
- B2 continúa NO DEMOSTRADO: validar token no prueba que el objeto alcanzado por el borrado sea el objeto exacto atribuido a la operación. Una segunda lectura de token no elimina por sí sola TOCTOU.
- B3 continúa AUSENTE/NO DEMOSTRADO: un lock ausente no demuestra instalación nueva ni historia segura. No hay prueba suficiente de BLOCKED durable, independiente del proceso, tras muerte/fallo.
- Los cuatro fragmentos profundizan requisitos y oráculos, pero no seleccionan ni aprueban mecanismo.
- La precisión del fragmento 01 sobre condiciones específicas para que un sucesor sea destruido debe preservarse; no exagerar la carrera.
- La comparación entre el checkpoint archivado y blobs de especificaciones conserva una discrepancia UNKNOWN, aunque ciertos documentos se hayan verificado en la rama canónica.

Comprueba cada punto contra los fragmentos y el informe fuente. Registra exactamente qué es defecto estático, qué es escenario condicional, qué está probado en R1 y qué no.

### 4.2 Decisiones y límites P07

Verificar sin reabrir innecesariamente:

- P07 V2.2 + V2.3 y APP-OWNER.
- Separación de R-OBJ y R-NAME.
- C3/G2: desplazamiento temporal de nombre protegido o cambio de nlink cuenta como afectación aunque se restaure.
- O6/G5: salida de BLOCKED exige expediente y decisión manual expresa del propietario.
- D4: residuos ambiguos retenidos indefinidamente durante M0; sin TTL ni purga automática.
- Claim de actores y durabilidad: decisión reservada/pendiente si el estado canónico más reciente así lo confirma. Precisar RAW, PRIVILEGED, COVERED y UNCLASSIFIABLE, sin inventar cobertura.

No confundir una decisión contractual ratificada con implementación, verificación dinámica o cierre de gate.

### 4.3 Hallazgo P01-G adversarial posterior

El STATUS consultado registra un hallazgo posterior de alta importancia:

- En el guard léxico de P01-G, `canStartRegex()` puede no reconocer una expresión regular al comienzo de una sentencia después del cierre de un encabezado de control (por ejemplo, `if (...)`).
- Un contraejemplo válido podría hacer que el tokenizer trate delimitadores de regex como comentario y oculte un `import()` dinámico.
- Se documenta una reproducción aislada fiel de la lógica del tokenizer y sintaxis aceptada por Node; no se afirma que exista actualmente un importer malicioso en el árbol de producto ni que haya bypass en producción.
- El hallazgo bloquea una afirmación incondicional de no-bypass hasta corrección, regresiones top-level y template-interpolation, pruebas contra falsos positivos de división, revisión independiente designada y CI exact-SHA.

Verifica el blob exacto del guard y la vigencia del hallazgo en el HEAD actual. No repitas CI histórico para intentar cubrir un caso nuevo. No modifiques el guard ni ejecutes tests.

### 4.4 Otros gates M0

No limitar la auditoría a B2/B3. Reconciliar el estado vigente de, al menos:

- P01-G y criterios de aceptación pendientes.
- P07-C / B2 / B3 / O1–O9.
- P05 y P05-C (distinguir política ratificada de gate P05 aún abierto).
- P09 y O7/RAW-1/RAW-2.
- O8, O9, E2/E3.
- P08 (decisión ratificada frente a implementación pendiente).
- Cualquier otro gate M0 que STATUS/handoff vigente marque abierto, parcial, desconocido o bloqueante.

No asumir que esta lista es exhaustiva: el inventario definitivo debe derivarse del STATUS y handoff actuales.

## 5. Método de investigación iterativa — bucle obligatorio de discrepancias

Trabaja en ciclos documentados, no en una sola lectura.

### Ciclo 0 — Congelar el universo de evidencia
- Identifica refs y SHAs exactos.
- Construye inventario de documentos y artefactos ya existentes.
- Identifica trabajo conocido que NO debe repetirse.
- Anota limitaciones de acceso y cualquier fuente obligatoria ausente.

### Ciclo 1 — Extracción independiente de afirmaciones
- Extrae cada afirmación relevante, decisión, gate, evidencia y condición de cierre.
- Distingue hechos observados, inferencias, hipótesis, propuestas, decisiones ratificadas y claims no demostrados.
- Para cada afirmación, identifica su fuente primaria y snapshot.

### Ciclo 2 — Contradicciones
Busca deliberadamente:
- diferencias entre STATUS, handoff, BUILD, DECISIONS, informes Snow y fragmentos;
- SHA/branch/tree/blob discordantes;
- decisiones que un informe presenta como ratificadas cuando solo eran propuestas;
- pruebas/CI citadas para un SHA distinto;
- afirmaciones de PASS que exceden el alcance de la prueba;
- estados antiguos que no fueron supersedidos correctamente;
- tareas repetidas o declaradas pendientes pese a evidencia posterior;
- condiciones de cierre ausentes o ambiguas.

Cada discrepancia recibe ID estable, citas exactas, impacto sobre el gate y clasificación: RESUELTA, PARCIALMENTE RESUELTA, NO RESUELTA o FALSA DISCREPANCIA.

### Ciclo 3 — Intento activo de resolución
Para cada discrepancia:
1. Vuelve a la fuente primaria, no al resumen de otra IA.
2. Recupera el archivo/ref completo o el rango pertinente.
3. Comprueba el SHA/blob y la precedencia temporal.
4. Contrasta la afirmación con la evidencia independiente disponible.
5. Formula la mejor explicación alternativa y trata de refutar tu primera conclusión.
6. Si es resoluble documentalmente, registra la resolución y sus límites.
7. Si depende de decisión del propietario, entorno no disponible, ejecución prohibida o evidencia ausente, conserva UNKNOWN/BLOCKED y especifica exactamente qué falta.

No conviertas repetición de una afirmación por varios informes en corroboración independiente.

### Ciclos 4+ — Revisión adversarial y estabilidad
Repite los ciclos 1–3 sobre el registro consolidado. Haz al menos tres pasadas completas de consistencia y continúa mientras aparezcan discrepancias nuevas o cambios de conclusión. Detén cuando dos pasadas consecutivas no produzcan discrepancias nuevas ni cambien la clasificación; deja constancia del alcance y de las limitaciones. No fabriques actividad para prolongar la misión durante toda la noche.

Si una discrepancia no puede resolverse dentro de los límites de solo lectura, no fuerces una resolución: explica qué actor, autoridad, entorno o evidencia sería necesario. UNKNOWN es un resultado válido.

## 6. Oráculos y criterios de cierre por gate

Para cada gate abierto/parcial/desconocido, producir una ficha con:

- ID/gate y definición exacta del claim.
- Criterio de aceptación observable, no circular.
- Amenaza/actor/entorno dentro del claim y exclusiones explícitas.
- Estado actual y razón.
- Evidencia positiva reutilizable (rutas, SHAs, blobs, tests, CI, revisiones).
- Evidencia negativa/contraejemplos.
- Oráculo que falta y cómo se demostraría sin ejecutarlo ahora.
- Dependencias y decisiones reservadas al propietario.
- Qué no repetir.
- Condición objetiva para cambiar a PASS/CLOSED.
- Riesgo de afirmar más de lo demostrado.

Para B2/B3, mantener separados:
- R-OBJ vs R-NAME.
- APP-OWNER/rol/lifecycle vs token.
- identidad de objeto vs identidad de nombre.
- check vs operación destructiva y ventana TOCTOU.
- muerte del proceso vs reinicio vs recuperación del filesystem vs pérdida de energía.
- estado local al proceso vs estado durable e independiente.
- existencia/ausencia del lock vs prueba de AVAILABLE.
- actor cooperativo vs actor RAW mismo-UID vs privilegiado vs no clasificable.

No proponer una garantía más fuerte que la cobertura demostrable.

## 7. Entregables esperados

Entregar un paquete compacto, trazable y sin duplicar informes:

1. **Executive adjudication:** estado M0 real, sin cierre artificial.
2. **M0 gate matrix:** todos los gates abiertos/parciales/bloqueantes, con criterios y dependencias.
3. **Evidence ledger:** afirmación → fuente → ref/commit/blob → alcance → veredicto.
4. **Discrepancy register:** cada contradicción, intentos de resolución, resultado y razón.
5. **No-repeat ledger:** trabajo reutilizado, SHA/blob que permite reutilizarlo y condición de reapertura.
6. **B2/B3 oracle specification:** oráculos faltantes, sin seleccionar mecanismos.
7. **Owner decision docket:** solo decisiones realmente pendientes del propietario, redactadas como preguntas concretas con opciones y consecuencias, sin presumir respuesta.
8. **Closure dependency graph:** orden mínimo de dependencias para el cierre M0; distinguir bloqueos técnicos, documentales, de autoridad y de entorno.
9. **Next-action plan:** una siguiente acción ejecutable por prioridad, con límites.
10. **Integrity manifest:** hashes SHA-256 de cada entregable y registro de los refs/SHAs fuente.

Cada conclusión crítica debe tener evidencia primaria. Los informes previos de Snow no son evidencia primaria del código o de la decisión citada.

## 8. Formato de cada hallazgo

Usa este formato:

- ID:
- Claim:
- Classification: FACT / INFERENCE / HYPOTHESIS / PROPOSAL / RATIFIED DECISION / UNKNOWN.
- Status: RESOLVED / OPEN / BLOCKED / PARTIAL / HISTORICAL-SUPERSEDED / UNKNOWN.
- Primary source:
- Exact ref / commit SHA / blob SHA:
- Evidence:
- Counter-evidence / alternative explanation:
- Reconciliation attempts:
- What is proven:
- What is not proven:
- Gate impact:
- Owner authority required:
- Reopen condition:
- No-repeat instruction:

## 9. Prohibiciones de adjudicación

No usar las expresiones PASS, CLOSED, SAFE, PREVENTED, DURABLE, CI-VERIFIED o M0 COMPLETE sin satisfacer y citar el oráculo exacto que las autoriza. No confundir:
- diseño con implementación;
- implementación con prueba;
- test local con CI;
- CI con validación del entorno R1;
- un SHA cercano con el SHA exacto;
- decisión ratificada con gate cerrado;
- ausencia de evidencia con evidencia de ausencia;
- informe de investigación con autorización.

No esconder fallos o contradicciones en un resumen. No omitir un hallazgo porque contradiga un informe previo de Snow.

## 10. Entrega y comunicación

- Trabajar toda la noche si hay trabajo verificable pendiente, pero no perseguir un objetivo de duración. Priorizar calidad y trazabilidad.
- Guardar solo los entregables de investigación en la rama de esta misión y en una carpeta nueva bajo `NEXO_NCS/RESEARCH/EXTERNAL_AI_REVIEWS/SNOW/M0_OVERNIGHT_CLOSURE_AUDIT_2026-12-18/`.
- No sobrescribir las nueve entregas de la misión anterior ni los archivos de GRAND MISSION 02.
- Antes de terminar, volver a leer los entregables guardados desde Git y verificar hashes y presencia remota.
- Comunicar cualquier archivo que no se haya podido subir; no declarar subida verificada sin read-back.
- No integrar la rama de misión a la rama canónica ni modificar STATUS/handoff canónico. La integración y adjudicación se harán después de la revisión del propietario.

## 11. Pregunta que debe guiar toda la misión

**¿Qué evidencia verificable falta para cerrar cada gate de M0, qué bloqueos pueden resolverse documentalmente ahora, qué requiere trabajo técnico autorizado y qué depende de una decisión expresa del propietario?**

La misión se considera documentalmente completa solo cuando el inventario de gates y discrepancias es exhaustivo respecto de las fuentes recuperadas, los intentos de resolución están trazados, dos pasadas consecutivas no producen cambios y todos los UNKNOWN/BLOCKED restantes tienen una causa concreta. Esto NO significa que M0 esté cerrado.

---
**Estado de seguridad al inicio:** M0 INCOMPLETE; conservar `authorization: NOT_EVALUATED`, protected effects STOP y UNKNOWN-STOP salvo evidencia normativa posterior que cambie legítimamente esos estados. No inferir cierre ni autorización a partir de esta misión.
