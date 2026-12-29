# NCS M0 — Auditoría adversarial de cierre
**Fecha del informe recibido:** 28 dic 2026 · **Autor indicado:** @Kevin  
**Tipo:** auditoría externa consultiva; análisis documental; sin acceso al repositorio ni ejecución de pruebas.

## Procedencia, límites y autoridad

Este expediente archiva la auditoría adversarial entregada en la conversación el 28-12-2026. El auditor declara que utilizó únicamente el documento de misión, no inspeccionó el repositorio y no ejecutó pruebas. Por tanto, los hallazgos son hipótesis y juicios consultivos sujetos a verificación. No constituyen evidencia de ejecución, aprobación arquitectónica ni autorización de implementación.

No cambia ningún gate ni estado de autorización. M0 permanece INCOMPLETE; protected effects permanece STOP; authorization permanece NOT_EVALUATED; UNKNOWN-STOP se conserva.

**Base de publicación:** rama de evidencia ncs-m0-b2-lock-release-race-reproduction-2026-12-22. HEAD remoto verificado antes de crear esta rama: 70f7757c5167e095690abaf321bf80dbac337f03. El STATUS de esa rama conserva la evidencia histórica del probe pre-delete-swap ejecutado sobre 05b0d4ec7c0d0244fc4ebd125fa8f74622d65e3d. No atribuir el resultado de ese probe al HEAD actual sin verificar historial y blobs.

**Alcance:** documentación únicamente. No se modificó código, tests, workflows, stores, dispositivo ni ramas existentes. Este expediente se publicó en una rama documental aislada creada desde el HEAD remoto verificado.

---

## 1. Veredicto ejecutivo

M0 no puede cerrarse. El hallazgo más grave nuevo es estructural: corregir el release no impide que un titular desplazado siga haciendo commit. Además, la ceremonia de primera creación podría servir como readmisión encubierta. Ambos son condicionales y requieren código fuente para confirmarse.

La auditoría no aporta ningún CONFIRMED nuevo. Los dos confirmados son repeticiones con alcance limitado. Las afirmaciones sobre semántica POSIX o Node son conocimiento general y deben verificarse en el filesystem y la versión objetivo.

### Clasificación utilizada

- CONFIRMED: la evidencia suministrada lo demuestra, dentro de sus límites.
- CONDITIONAL: ocurre si se cumple una precondición concreta aún no verificada.
- PLAUSIBLE: mecanismo coherente, sin evidencia sobre Nexo.
- NOT DEMONSTRATED / REFUTED: sin demostración, o afirmación falsa según la evidencia.

“Nuevo” significa ausente del resumen de auditorías recibido, no necesariamente nuevo respecto de todo el repositorio.

### Cinco riesgos más graves

| # | Riesgo | Hallazgo | Estado | Daño posible |
|---|---|---|---|---|
| 1 | Titular desplazado sigue haciendo commit | B2-N1 | CONDITIONAL | Dos escritores, estado sobrescrito |
| 2 | Release elimina el lock sucesor | B2-R2 | CONFIRMED con inyección | Exclusión mutua rota |
| 3 | Primera creación readmite tras perder BLOCKED | B3-N1 | CONDITIONAL | Cuarentena borrada |
| 4 | Restauración de un AVAILABLE antiguo y válido | B3-N2 | PLAUSIBLE | Repetición de efectos |
| 5 | Dos rutas al mismo objeto, dos coordinaciones | C-N1 | CONDITIONAL | BLOCKED ignorado |

El orden refleja juicio sobre gravedad y dificultad de detección, no probabilidad medida.

---

## 2. Investigación B2 — lock, release y commit

La auditoría sostiene que POSIX no ofrece, hasta donde sabe el auditor, una operación “borra por nombre solo si sigue siendo este objeto”. Un check-then-act por ruta queda abierto si otro actor puede reasignar el nombre entre ambos pasos.

### Hallazgos documentados/repetidos

**B2-R1 — release retry successor race**
- A posee el lock; el primer rm elimina el lock de A y devuelve EACCES; B adquiere el mismo nombre con otro token; A reintenta y elimina el lock de B.
- Gate: B2/O4, P07-C.
- Respaldo: harness source-equivalent.
- Falta: reproducción R1 contra store real, actor productivo capaz de sustituir y alcanzabilidad en R1/Termux.
- Clasificación: CONFIRMED, con esos límites.
- Oráculo: token e identidad del lock B deben permanecer intactos.
- Novedad: repetición.

**B2-R2 — pre-delete successor swap**
- A valida el token; B sustituye el directorio antes del primer rm; A elimina por nombre el lock sucesor.
- Gate: B2/O4, P07-C.
- Respaldo: store real con fsModule inyectado, blob 129ece5a.
- Falta: actor productivo que sustituya y alcanzabilidad R1/Termux.
- Clasificación: CONFIRMED, con esos límites.
- Oráculo: token e identidad de B sobreviven a la intercalación.
- Novedad: repetición.

**B2-F1 — quitar el segundo rm no cierra B2**
- La corrección elimina el reintento, pero deja la secuencia R2, que afecta al sucesor con el primer rm.
- Clasificación: REFUTED como afirmación de suficiencia.
- Oráculo: ejecutar el probe R2 sobre la corrección.
- Novedad: repetición/deducción de B2-02.

### Hallazgos condicionales/nuevos

**B2-N1 — el titular desplazado conserva capacidad de commit**
- Secuencia: A adquiere y prepara candidato; el lock de A es retirado/sustituido; B adquiere, lee y hace commit; A pasa su validación previa y hace commit; se pierde el cambio de B.
- Gates: B2, O9, B3.
- Invariante: CONDITIONAL COMMIT solo bajo autoridad vigente en el punto del efecto.
- Precondiciones: un actor puede retirar lock vivo y el commit no está ligado atómicamente a esa autoridad. Revalidar token justo antes del commit no basta si queda una ventana.
- Falta: código de commit, condición de revisión/identidad y lista de rutas que retiran locks.
- Clasificación: CONDITIONAL.
- Oráculo: pausar A tras validación final, sustituir lock, completar B, reanudar A; falla si A escribe.
- Novedad: nuevo respecto del resumen recibido.

**B2-N2 — release parcial**
- A borra owner.json y falla/muere antes de borrar el directorio; queda lock sin dueño que puede bloquear para siempre, tratarse como libre o recibir publicación encima.
- Gates: B2, P07-C, B3.
- Invariante: UNKNOWN-STOP; residuo sin atribución nunca se trata como libre.
- Precondición: release no atómico.
- Falta: primitivas exactas de adquisición/release.
- Clasificación: CONDITIONAL.
- Oráculo: matar proceso entre cada operación; ningún competidor adquiere sin reconciliación.
- Novedad: nuevo.

**B2-N3 — publicación incompleta del lock**
- A crea nombre y pausa; un tercero retira directorio “huérfano”; B crea el suyo; A escribe owner.json por ruta dentro del lock de B.
- Gate: B2.
- Invariante: nombre e identidad del dueño se publican como unidad.
- Precondiciones: creación y escritura separadas, más retirada de locks incompletos.
- Respaldo: ninguno sobre secuencia de adquisición.
- Falta: fuente de adquisición.
- Clasificación: PLAUSIBLE.
- Oráculo: hook entre ambos pasos; B nunca debe acabar con token A.
- Novedad: nuevo.

**B2-N4 — renombrar y verificar después afecta al sucesor**
- Un patrón candidato mueve lock a nombre único para verificarlo antes de borrar; B ocupa nombre; A renombra lock de B; A detecta que no es suyo e intenta restaurar; C pudo adquirir entretanto.
- Gate: P07-C.
- Invariante: todo desplazamiento del nombre protegido cuenta como afectación.
- Precondición: nombre reasignable durante release.
- Falta: confirmar si alguna propuesta usa ese patrón.
- Clasificación: CONDITIONAL.
- Oráculo: observar nombre desde otro proceso durante release de un sucesor.
- Novedad: nueva objeción a soluciones candidatas.

**Consecuencia B2:** demostrar una de dos propiedades: que el nombre no puede reasignarse mientras un titular anterior pueda actuar, o que quedan excluidos todos los actores capaces de reasignarlo. El auditor no propone mecanismo.

---

## 3. Investigación B3 — crash, estado durable y readmisión

Matriz de ambigüedades por punto de caída:

| Caída después de | Ambigüedad | Exigencia al reiniciar | Kernel/energía añaden |
|---|---|---|---|
| PROPOSAL | ¿Hubo intención? | Ningún efecto | Propuesta perdida |
| CLAIM | Claim huérfano | No liberar por PID o edad | Claim ausente aunque se creyó escrito |
| AUTHORITY | Autoridad consumida o no | No reutilizarla | Consumo revertido |
| ISOLATION | ¿Estado no-AVAILABLE persistido? | STOP | Registro perdido o anterior |
| CANDIDATE | Temporal parcial | Conservar si no es atribuible | Archivo vacío o truncado |
| FINAL VALIDATION | Validación caducada | Revalidar todo | Igual |
| COMMIT | Hecho o no | Determinar sin repetir | Cambio de nombre no persistido |
| OUTCOME | Efecto sin resultado | UNKNOWN, sin reintento | Resultado perdido |
| RECONCILIATION | Readmisión a medias | Seguir BLOCKED | BLOCKED revertido o AVAILABLE antiguo |

SIGKILL solo prueba columna de proceso. Kernel crash y pérdida de energía requieren evidencia de flush de archivo/directorio en dispositivo (B5).

**B3-N1 — ceremonia de primera creación como readmisión**
- BLOCKED se pierde/corrompe; apertura ordinaria falla; operador ejecuta ceremonia CLI; se crea AVAILABLE y un efecto incierto podría repetirse.
- Gates: B3, P01-G, O6.
- Invariante: ausencia de evidencia no es autorización.
- Precondición: ceremonia no distingue “nunca inicializado” de “estado perdido”.
- Falta: condiciones verificadas por ceremonia.
- Clasificación: CONDITIONAL.
- Oráculo: inicializar, bloquear, eliminar registro y repetir ceremonia; debe negarse.
- Novedad: nueva.

**B3-N2 — retroceso a estado válido anterior**
- AVAILABLE r1 → BLOCKED r2 → efecto → restauración de copia o pérdida de sustitución por corte → lector ve r1 válido y admite.
- Gates: B3, B5, O8.
- Invariante: admisión no retrocede.
- Precondición: no existe referencia de monotonía fuera de lo que retrocede.
- Falta: formato de registro y anclas de revisión.
- Clasificación: PLAUSIBLE.
- Oráculo: restaurar r1 tras r2; apertura debe dar STOP.
- Novedad: nueva.

**B3-N3 — BLOCKED visible pero no durable antes del efecto**
- Escribir BLOCKED, sustituir nombre, lanzar efecto externo, corte y reinicio con AVAILABLE anterior aunque el efecto ya ocurrió.
- Gates: B3, B5.
- Invariante: estado no-AVAILABLE persistido antes de cualquier efecto.
- Precondición: sin flush demostrado de datos y directorio.
- Falta: secuencia de escritura y modelo de fallos aceptado.
- Clasificación: NOT DEMONSTRATED.
- Oráculo: inyección de fallos de almacenamiento, no SIGKILL.
- Novedad: repetición de obligaciones B3/B5.

---

## 4. Investigación P05/P07 — atribución y cleanup

**P-N1 — atribuir contenedor/hoja no atribuye ruta**
- Cleanup recursivo o sustitución de directorio antecesor: A atribuye directorio; aparece hijo ajeno o cambia antecesor; A borra por ruta; cae objeto no atribuido.
- Gates: P07-C, P05.
- Invariante: cleanup solo con atribución del objeto efectivo.
- Precondición: namespace escribible por otro actor y borrado recursivo/resolución de ruta por paso.
- Falta: cada llamada de borrado y permisos de antecesores.
- Clasificación: CONDITIONAL.
- Oráculo: insertar centinela o sustituir padre tras validación; centinela sobrevive.
- Novedad: extiende límites conocidos de symlinks al recorrido y antecesores.

**P-N2 — nlink afectado al limpiar temporales**
- Hard link entre temporal y objeto protegido; cleanup desenlaza temporal y cambia nlink del protegido.
- Gate: P07-C.
- Invariante: todo cambio de nlink cuenta como afectación.
- Precondición: filesystem admite hard links y actor puede crearlos.
- Falta: soporte/permisos de hard links en target.
- Clasificación: CONDITIONAL.
- Oráculo: comparar nlink protegido antes/después.
- Novedad: aplicación de hallazgos previos, no nueva. C3/G2 no se reabren.

**P-N3 — residuos no atribuibles tras reiniciar**
- A muere y deja lock/temporal; B no puede atribuir por PID, edad o token; conserva; nombre queda ocupado; intervención manual sin control de identidad retira lock vivo y provoca B2-N1.
- Gates: P05, P07-C, O6.
- Invariante: recuperación no crea la carrera que cleanup evita.
- Precondición: existe/surgirá vía de desbloqueo manual.
- Falta: procedimiento de intervención del propietario.
- Clasificación: CONDITIONAL.
- Oráculo: ensayar procedimiento con titular vivo pausado; debe negarse.
- Novedad: nueva interacción.

---

## 5. Investigación P01-G/P09/O7 — actores y bypass

| Superficie | Capacidad estática | Uso runtime observado | Exclusión demostrada |
|---|---|---|---|
| RAW-1 (assistants.mjs) | Sí | No consta en material | No |
| RAW-2 (persistState) | Sí | No consta | No |
| Chronicle | Sí | No consta | No |
| Loaders/consumidores externos | UNKNOWN | UNKNOWN | No |

**G-N1 — ceremonia “confirmada” satisfacible por automatización**
- Proceso hijo/workflow aporta flag, variable o stdin y ejecuta primera creación sin decisión humana.
- Gates: P01-G, P09.
- Precondición: confirmación reproducible por programa.
- Falta: forma exacta de confirmación.
- Clasificación: CONDITIONAL.
- Oráculo: invocar sin terminal interactiva y con entrada prefabricada; debe negarse.
- Novedad: nueva.

**G-N2 — load-only al abrir, creación posterior**
- Store abre y carga estado; archivo desaparece; commit/otra operación trata ausencia como vacío y escribe uno nuevo.
- Gates: P01-G, B3.
- Invariante: ENOENT no concede autoridad en ninguna etapa de vida del store.
- Falta: rutas de lectura y commit.
- Clasificación: PLAUSIBLE.
- Oráculo: abrir, borrar estado, ejecutar cada operación; todas dan STOP.
- Novedad: nueva.

**G-N3 — código inyectado antes del grafo declarado**
- NODE_OPTIONS, --require, --import, node -e o import() calculado cargan código fuera del grafo; launcher hereda entorno y código escribe/envuelve fs.
- Gates: P09, E2.
- Precondición: entorno/argumentos no saneados.
- Falta: launcher, argv y entorno efectivos.
- Clasificación: CONDITIONAL.
- Oráculo: lanzar con precarga centinela; arranque debe rechazarla o registrarla.
- Novedad: concreta UNKNOWN de loaders y lo une a E2.

**G-N4 — import profundo del módulo interno**
- Consumidor importa continuity-store-internal.mjs por ruta directa y usa fábrica interna evitando ceremonia.
- Gate: P01-G.
- Precondición: ruta importable y consumidor fuera del guard.
- Falta: package.json exports y reglas del guard.
- Clasificación: CONDITIONAL.
- Oráculo: importar desde fuera del package y entrypoint nuevo; ambos fallan o son detectados.
- Novedad: nuevo respecto a consumidor externo.

---

## 6. Investigación O8/O9/E2/E3

**O-N1 — archivo observado no es código en ejecución**
- Proceso carga módulos; checkout cambia; SHA de disco se calcula y se atribuye al proceso.
- Gates: O8, E2/E3.
- Invariante: evidencia identifica objeto que produce efecto.
- Falta: método de captura R1.
- Clasificación: PLAUSIBLE.
- Oráculo: cambiar archivo tras arranque; evidencia identifica lo cargado o queda inválida.
- Novedad: nueva.

**O-N2 — fallo de release tras commit interpretado como fallo de negocio**
- Commit correcto; release EACCES; operación lanza error; caller reintenta; efecto duplicado.
- Gate: O9.
- Invariante: resultado de negocio, release y readmisión separados.
- Precondición: canal único de error y reintento sin idempotencia.
- Falta: contrato de errores y callers.
- Clasificación: CONDITIONAL.
- Oráculo: inyectar fallo release tras commit; exactamente un efecto y resultado consultable.
- Novedad: nueva secuencia concreta.

**O-N3 — autorización manual aplicada a otro estado**
- Propietario revisa S1; cambia a S2 o se sustituye objeto; aplica autorización; S2 queda readmitido. Variante: autorización reutilizada.
- Gates: O6, O9, O8.
- Invariante: autoridad no se amplía a estados no revisados.
- Precondición: autorización no ligada a identidad/revisión o no es de un solo uso.
- Falta: formato de autorización de readmisión.
- Clasificación: CONDITIONAL.
- Oráculo: cambiar estado entre revisión y aplicación; debe rechazarse.
- Novedad: nueva.

Un fingerprint igual en dos instantes tampoco prueba continuidad: pudo existir sustitución y regreso entre ambos.

---

## 7. Investigación de composición

| Pregunta | Respuesta del auditor |
|---|---|
| ¿Lock correcto con writer que no lo respeta? | Posible si RAW-1/RAW-2 alcanzan el objeto; CONDITIONAL (conocido) |
| ¿BLOCKED sobre objeto distinto del protegido? | C-N1 |
| ¿Otra ruta de inicialización pese a P01-G? | G-N2 y G-N4 |
| ¿Una lectura cambia namespace? | Sí según auditoría previa; C-N2 |
| ¿Recuperar un componente invalida al otro? | C-N3 |
| ¿Política ratificada y camino que evade? | C-N4 |

**C-N1 — coordinación dividida por alias de root**
- Dos roots/rutas llegan al mismo objeto físico. A usa ruta 1 y marca BLOCKED; B usa ruta 2, obtiene otro lock/registro y escribe el mismo objeto.
- Gates: P08, B2, B3.
- Precondición: symlinks, montajes o configuración permiten alias y lock/registro derivan de ruta.
- Falta: resolver y derivación de nombres.
- Clasificación: CONDITIONAL.
- Oráculo: abrir mismo destino por dos rutas; segunda comparte lock/estado o da STOP.
- Novedad: distinta de RAW-1; ambos escritores respetan protocolo.

**C-N2 — observador altera evidencia de reconciliación**
- Crash deja residuo; consulta de diagnóstico adquiere locks o limpia temporales; reconciliación ya no puede saber si hubo commit.
- Gates: O9, O8, P07-C.
- Falta: qué modifica cada lectura.
- Clasificación: CONDITIONAL.
- Oráculo: inventario namespace antes/después de cada consulta.
- Novedad: repetición con consecuencia distinta.

**C-N3 — Continuity y Chronicle recuperan por separado**
- Commit Continuity; crash antes de Chronicle; se restaura/readmite uno y el otro contradice o repite efecto.
- Gates: P08, B3, O9.
- Precondición: operación toca ambos.
- Falta: existencia y orden de operación compartida.
- Clasificación: PLAUSIBLE.
- Oráculo: crash entre ambas escrituras; reinicio en STOP.
- Novedad: nueva.

**C-N4 — release actual contradice regla ratificada**
- Repite B2-R2: sustitución de nombre y borrado del sucesor.
- Gate: P07-C, B2.
- Clasificación inconsistente dentro del informe: en una aparición figura CONDITIONAL y en otra CONFIRMED para blob 129ece5a con inyección.
- Falta: confirmar que ese blob sigue siendo el vigente.
- Oráculo: probe R2 en HEAD candidato a cierre.
- Novedad: repetición; ratificación no equivale a implementación.

### Repetición literal dentro del informe recibido

El material original vuelve a incluir íntegramente “Investigación 5: O8/O9/E2/E3” y “Investigación 6: composición”, con O-N1 a O-N3 y C-N1 a C-N4 repetidos. Se conserva la constancia de esa duplicación; el resumen de arriba consolida el contenido sin tratar las repeticiones como hallazgos adicionales.

---

## 8. Dependencias, raíces comunes y evidencia mínima

### Lo que impide cerrar M0

1. B2 y P07-C dependen de quién puede reasignar un nombre protegido.
2. B3 depende del modelo de fallos (proceso, kernel, energía) y formato durable.
3. P01-G, P09 y O7 dependen del universo de actores.
4. P08 debe resolver identidad física antes de afirmar un solo lock por objeto.
5. O8, O9 y E2/E3 dependen de evidencia R1 ligada a build concreto.

### Requisitos con raíz común

| Requisitos | Dependencia común oculta |
|---|---|
| P07-C, B2/O4, R-NAME de O8 | Identidad de objeto y nombre hasta el efecto |
| P01-G, P09, O7, exclusión en E2/E3 | Conjunto cerrado de actores que pueden escribir |
| B3, O6, O9, apertura load-only | Distinguir nunca creado, perdido y actual |
| P05, cleanup, reconciliación | Atribución que sobreviva a muerte del proceso |

Una prueba no debe contarse dos veces. Si la raíz es falsa, fallan todos los gates de su fila.

### Ataques sin cobertura en el resumen previo

B2-N1, N2, N3, N4; B3-N1, N2; P-N3; G-N1, N2, G-N4; O-N1, N2, N3; C-N1, C-N3.

### Evidencia mínima por gate

Toda evidencia debe citar SHA, blob, entorno y límites. Reunirla permite evaluar el cierre; no lo concede.

| Gate | Evidencia mínima |
|---|---|
| B2/O4 | Modelo de actores y pruebas de intercalación en store real: release, adquisición parcial y commit del titular desplazado |
| B3/O1/O2/O5 | Matriz de caídas con lector independiente; STOP ante ausencia, corrupción, ilegibilidad, sustitución y retroceso |
| B5/POWER | Inyección de fallos de almacenamiento o exclusión explícita del alcance por propietario |
| P05 | Publicación inicial decidida; residuos conservados tras caída en cada paso |
| P07-C | Para cada borrado/rename: prueba de atribución del objeto efectivo, o conservación |
| P01-G | Guard probado con casos negativos; ceremonia que niega automatización y estado perdido |
| P09/O7 | Inventario de escritores con capacidad, uso y exclusión por separado; loaders externos tratados |
| P08 | Resolver implementado y prueba de alias |
| O8 | Vínculo entre objeto, SHA cargado y ventana |
| O9 | Contrato que separa resultado, release y readmisión, con fallos inyectados |
| E2/E3 | Ejecución observada del launcher NCS en R1, con identidad, entorno de hijos y control de escritores |

---

## 9. Preguntas al propietario y material solicitado

### Decisiones pendientes

1. ¿El modelo de amenaza M0 incluye actores no cooperativos con el mismo usuario del sistema? ¿Incluye intervención manual?
2. ¿Puede retirarse un lock vivo? Si sí, ¿qué invalida al titular anterior?
3. ¿Qué modelo de fallos exige M0: proceso, kernel o energía?
4. Si el estado se perdió, ¿quién puede recrearlo y cómo se distingue de primera inicialización?
5. ¿La autorización O6 debe ligarse a revisión concreta y usarse una sola vez?
6. ¿Los consumidores externos quedan prohibidos, fuera de alcance o bloquean P09?

### Material solicitado por el auditor

| Archivo/artefacto | Fragmento | Motivo |
|---|---|---|
| continuity-store-internal.mjs (blob 129ece5a) | createNexoContinuityStoreInternal completo: adquisición, release, lectura, commit | B2-N1 a N3, G-N2, O-N2 |
| b2-lock-release-predelete-swap.test.mjs | Archivo completo | Alcance de la inyección |
| Ceremonia CLI (ruta no suministrada) | Confirmación y precondiciones | B3-N1, G-N1 |
| package.json y guard arquitectónico | exports y reglas | G-N4, G-N3 |
| assistants.mjs y persistState (archivo no suministrado) | Escrituras y origen de rutas | Alcance sobre objetos protegidos |
| Contrato P08 | Mapping roots y nombres de lock | C-N1, C-N3 |
| Launcher NCS | argv y entorno de hijos | E2, G-N3 |

El auditor indica que con el primer archivo podría reclasificar la mayor parte de los hallazgos B2.

---

## 10. Adjudicación y continuidad — no ejecutado

Siguiente paso documental recomendado: recuperar desde GitHub, sin modificar código, los artefactos solicitados, empezando por el archivo completo continuity-store-internal.mjs y el probe b2-lock-release-predelete-swap.test.mjs. Verificar sus blobs y el HEAD actual antes de entregarlos a Claude. Después adjudicar cada hallazgo como CONFIRMED, CONDITIONAL, PLAUSIBLE, REFUTED o NOT DEMONSTRATED.

No ejecutar cambios ni pruebas adicionales sin autorización específica.

### Nota de integridad editorial

El informe recibido contiene duplicación literal de las secciones Investigación 5 e Investigación 6. Este expediente consolida su contenido en una sola presentación y registra la duplicación. También conserva explícitamente la discrepancia de clasificación C-N4: CONDITIONAL en una aparición y CONFIRMED para blob 129ece5a con inyección en otra. No se resolvió editorialmente; requiere adjudicación contra el artefacto y SHA aplicable.

### Estado final

- Auditoría archivada; consultiva y no autoritativa.
- Ningún gate promovido.
- M0 INCOMPLETE.
- authorization NOT_EVALUATED.
- protected effects STOP.
- UNKNOWN-STOP.
- No se modificó runtime, tests, workflows, stores ni dispositivo.


---

## 9. ADJUDICACIÓN ESTÁTICA DEL CONTRASTE B2 — 2026-12-28

**Procedencia:** revisión independiente de la fuente publicada en la misma rama documental, sin ejecución de pruebas. Este apartado complementa el informe externo; no altera ni reescribe sus clasificaciones originales.

### Snapshot y anclas verificadas

- Rama: `ncs-m0-claude-adversarial-audit-2026-12-28`.
- HEAD remoto previo a esta actualización: `e0f45b9d4971054fdaac24e27d13daafcccc1c50`.
- `src/nexo/core/continuity-store-internal.mjs`: blob `440870f546b2ce8e4c497b348945ca3b71253872`.
- `src/nexo/core/resource-limits.mjs`: blob `98355d5dc8298695233495d4bab2264b3eeba7b3`.
- `scratch/ncs/b2-lock-release-predelete-swap.test.mjs`: blob `3352e08e5d7f2e70a2988f6cc33dacbd24b1d325`.
- `scratch/ncs/b2-lock-release-successor-race.test.mjs`: blob `264e695ad7dda5ed4a47ebac9c15fc26e062040d`.

Los blobs del paquete de revisión coinciden con los blobs recuperados en esta rama. No se mezclan aquí los hallazgos históricos del blob `129ece5a` con el snapshot `440870f5`.

### Adjudicación del probe predelete-swap

La objeción de que el wrapper no implementa la interfaz del descriptor no se sostiene para el código inspeccionado:

- `readUtf8FileBounded()` llama a `fsModule.open()`, después a `handle.read()` y finalmente a `handle.close()`.
- El wrapper del probe implementa precisamente `read` y `close` para el descriptor de `owner.json`.
- `readLockOwner()` devuelve el owner leído antes de que el wrapper sustituya el directorio en `close()`.
- Después, `release()` compara el token ya leído y ejecuta `rm(lockPath)` por nombre de ruta. No vuelve a vincular esa eliminación a la identidad del directorio que se leyó.

Por tanto, la objeción concreta de método faltante queda **REFUTADA para estos blobs**. La intercalación que el probe intenta inyectar sí está correctamente situada entre la lectura del token A y el primer `rm`.

Límite: el sucesor B se fabrica directamente con `mkdir/writeFile`; no lo adquiere una segunda instancia real del store. El probe ejercita `initialize()`, no `commitIfCurrent()`. En el código inspeccionado, la consecuencia esperada es que A elimine el lock sucesor y devuelva liberación exitosa; las aserciones del probe deberían fallar. **Esto es predicción estática, no resultado ejecutado.**

### Hallazgos de fuente adicionales

**B2-N1 — commit del titular desplazado**
- `commitIfCurrent()` adquiere lock, lee envelope, compara revisión y llama a `writeEnvelope()`.
- `writeEnvelope(fsModule, filePath, envelope)` no recibe token ni identidad del lock.
- Publica mediante temporal estable y `rename(tempPath, filePath)`; no vuelve a comprobar la revisión/autoridad inmediatamente antes de publicar.
- La comprobación del resultado de release ocurre después de la escritura.
- Clasificación: **CONDITIONAL** para la intercalación A/B, porque todavía debe demostrarse una ruta/actor que retire un lock vivo. La falta de fencing/validación en la publicación es literal en este blob. Un error posterior de release no previene una publicación ya visible.

**B2-N3 — creación del directorio y publicación del owner**
- `acquireLock()` separa `mkdir(lockPath)` y `writeFile(owner.json)`.
- Si un actor externo sustituye el directorio entre ambas operaciones, la escritura por ruta puede alcanzar el sucesor.
- No se demuestra que un actor productivo real ejecute esa sustitución.
- Clasificación: **PLAUSIBLE / CONDITIONAL**, no incidente reproducido.

**B2-N5 — limpieza tras fallo de owner.json**
- Si falla `writeFile(owner.json)`, el catch ejecuta `rm(lockPath, { recursive: true, force: true })` por ruta, sin comprobar otra vez la identidad del directorio.
- Si un actor sustituyera el lock antes de esa limpieza, el sucesor podría ser eliminado.
- Clasificación: **CONDITIONAL**; falta demostrar alcanzabilidad del intercalado.

### Cobertura y límites

- El probe `b2-lock-release-successor-race` cubre el escenario de retry posterior a un primer rm ambiguo y usa dos stores, pero no sustituye el probe pre-delete-swap.
- El test cooperativo `Promise.all` no prueba seguridad frente a un actor que retire/reemplace el lock.
- No se ejecutó Node, ningún probe, suite, CI ni prueba en R1/Termux.
- No se modificó código, tests, workflows, stores, dispositivo ni ramas protegidas.
- No se selecciona mecanismo de fencing ni se propone implementación aprobada.

### Estado de adjudicación

| Asunto | Estado tras revisión estática |
|---|---|
| B2-N1 | Condicional; falta prueba adversarial A/B contra store real |
| B2-R2 | Ventana check-then-act confirmada en fuente; probe no ejecutado en esta sesión |
| Duda de interfaz del descriptor en predelete-swap | Refutada para blobs 3352e08 / 98355d5 |
| B2-N3 | Plausible/condicional; falta demostrar actor sustituto |
| B2-N5 | Condicional; falta demostrar actor sustituto |
| B2-R1 | No hay retry en blob 440870f5; no extrapolar a otros blobs |

**Gates sin promoción:** B2/O4 UNKNOWN/BLOCKING; P07-C UNKNOWN/BLOCKING; B3 y sus obligaciones continúan sin demostración suficiente; M0 INCOMPLETE; `authorization: NOT_EVALUATED`; protected effects STOP; UNKNOWN-STOP.


---

## 10. CONTINUACIÓN DE AUDITORÍA — INTEGRIDAD DEL ENVELOPE, JOURNAL Y AUTORIDAD DE COMMIT (2026-12-28)

**Procedencia y alcance.** Esta sección conserva el avance de la segunda intervención de Claude, que se detuvo por límite de uso. Separa expresamente: (a) afirmaciones del primer informe Claude recibido con código; (b) matriz provisional de su segunda respuesta, emitida cuando Claude solo tenía nombres/rutas y hashes, no los archivos completos; y (c) contraste estático independiente realizado desde esta rama por ChatGPT. No convertir la matriz provisional en una auditoría de código ejecutada por Claude.

### 10.1 Pregunta adversarial

¿Puede un proceso hostil con capacidad de escritura sobre el mismo archivo de continuidad —por ejemplo, otro proceso bajo el mismo UID— falsificar o retirar datos del envelope/journal y conseguir que Core derive y publique un nuevo estado como si esos datos fueran auténticos? ¿Qué garantía real ofrecen `storeRevision`, el lock cooperativo, el esquema y el runtime owner-backed?

La pregunta incluye:
- autenticidad/integridad del envelope y de `effectJournal` / `doNotRepeat`;
- publicación por `commitIfCurrent()` cuando el contenido cambia pero la revisión numérica se conserva;
- recuperación después de un corte con entrada `PREPARED`;
- efecto ejecutado seguido de pérdida/falsificación del registro terminal;
- borrado selectivo, envelope vacío o truncamiento/evicción del journal;
- límites de la autoridad de Core, launcher y procesos con el mismo UID.

### 10.2 Primer informe Claude — hallazgos comunicados, aún condicionados

Claude comunicó los siguientes escenarios a partir del código que recibió:

- **W-N1 — envelope sin autenticidad criptográfica:** el envelope tiene estructura/schema, `schemaVersion`, `storeRevision` y `snapshot`, pero no se observó MAC/firma. La validación estructural no demuestra quién produjo el contenido. Un escritor del archivo podría intentar vaciar o falsificar `effectJournal` y `doNotRepeat`; falta confirmar consumidores e invariantes de extremo a extremo.
- **W-N2 — comparación solo por revisión:** `commitIfCurrent` compara la revisión numérica, no una huella autenticada del contenido. La secuencia de sustitución del contenido conservando la revisión requiere probar el caller y la derivación del candidato.
- **W-N3 — sustitución de Core/launcher:** condicional a que el mismo UID tenga permiso de escritura sobre la ubicación real del código/dependencias/launcher. No se aportó evidencia de permisos físicos R1 para afirmar alcanzabilidad.
- **W-N4 — denegación de servicio fail-closed:** un `owner.json` malformado puede producir `LOCK_STATE_UNKNOWN`; una revisión agotada puede producir `REVISION_EXHAUSTED`. Es una superficie de disponibilidad, no prueba de toma de autoridad.
- **W-N5 — señales/procesos:** SIGSTOP/SIGCONT podría ampliar ventanas temporales si los permisos del entorno lo permiten. No se probó en R1/Termux.

Claude indicó que un broker ejecutado bajo el mismo UID no crea por sí solo una frontera de autoridad. Un UID Android distinto puede impedir escrituras directas desde Termux, pero no basta si el proceso Termux aún puede pedir al broker que actúe; el broker tendría que imponer autoridad/política independiente y confirmación/capacidad propia.

### 10.3 Matriz provisional de la segunda respuesta de Claude

**Advertencia de procedencia:** Claude declaró que los archivos no habían llegado a su conversación; solo tenía nombres y hashes. La siguiente matriz es provisional y no debe citarse como verificación de los archivos fuente.

| Escenario | Matriz provisional Claude | Qué falta para adjudicar |
|---|---|---|
| A. Corte después de PREPARED y recuperación/reinicio | UNKNOWN | Código real de recovery, persistencia y política de reconciliación; test de crash/restart ligado a SHA |
| B. Efecto ejecutado, luego journal falsificado/retirado y replan | UNKNOWN | Trazar `replanPersistedNexoMission`, `executeNexoStepWithContinuityOwner`, adaptador real y persistencia terminal |
| C. Contenido distinto con el mismo `storeRevision` | CONFIRMED en el código que Claude dijo haber visto | Aún debe fijarse el alcance exacto de la conclusión al blob y demostrar si un actor hostil puede escribir el archivo en R1 |
| D. Core carga contenido falsificado y publica revisión r+1 | CONDITIONAL | Demostrar capacidad de escritura del atacante, caller que deriva candidato de la lectura y ausencia de ancla independiente |
| E. Envelope/journal vacío, truncado o borrado selectivamente | CONFIRMED solo para aceptación estructural de un snapshot totalmente vacío, según Claude; borrado selectivo UNKNOWN | Revisar invariantes cruzadas, historial de efectos y límites/evicción en el adaptador actual |

Claude observó que un hash sin secreto no evita manipulación por un escritor del archivo; una MAC/firma solo ayuda si la clave está fuera del alcance del atacante. La protección anti-rollback también requiere un ancla independiente. Se propusieron pruebas T1–T8, pero no se ejecutaron.

### 10.4 Contraste estático independiente de fuentes recuperadas en esta rama

Fuentes inspeccionadas en la rama `ncs-m0-claude-adversarial-audit-2026-12-28`:

| Archivo | Blob SHA |
|---|---|
| `src/nexo/core/continuity-store-internal.mjs` | `440870f546b2ce8e4c497b348945ca3b71253872` |
| `src/nexo/core/continuity-snapshot.mjs` | `56cbd1753f1fa3fb67c3592e5a5664b58d96c4c3` |
| `src/nexo/core/continuity-contract.mjs` | `6ea25fa828ca7ceb9c82984e2a7e768888b2cd8a` |
| `src/nexo/runtime.js` | `30095725e6676fb3dddfd510fbf1915c22694c50` |
| `src/nexo/core/owner-backed-runtime.mjs` | `a7a014489209273ce78d0103afa785728d4c467c` |

Hallazgos estáticos delimitados a esos blobs:

1. **La revisión no es fencing ni autoridad global.** El propio contrato/documentación de `continuity-store-internal.mjs` limita `storeRevision` a coordinar escritores locales cooperativos; no lo presenta como autoridad, fencing global, protección anti-rollback ni verdad de efectos externos. El path de almacenamiento se considera configuración confiable y se advierte que el caller debe impedir que procesos no confiables manipulen stores/locks.
2. **El schema no autentica.** `continuity-contract.mjs` declara que la validación estructural no establece autenticidad, autoridad, frescura, procedencia ni verdad de efectos externos. No se encontró MAC/firma en los blobs revisados.
3. **La publicación compara revisión, no contenido autenticado.** En el blob inspeccionado, `commitIfCurrent()` usa la revisión como precondición; no se observó una huella autenticada ni una autoridad/fencing token externo. Esto respalda la limitación de diseño, pero no demuestra por sí solo que un atacante R1 pueda escribir el path ni que todo caller acepte contenido falsificado.
4. **El snapshot contiene `effectJournal` y `doNotRepeat`.** La validación estructural admite la forma de snapshot; una lista vacía no aporta por sí sola prueba de completitud histórica. La eliminación selectiva y sus efectos sobre invariantes/callers siguen sin adjudicar.
5. **El replan runtime tiene barreras explícitas.** `replanPersistedNexoMission()` bloquea la replanificación sucesora si encuentra entradas `prepared` sin resolver y también bloquea estados `settled_observed` / `reconciled_observed` que aún requieren verificación de objetivo. Si la entrada desaparece, esa barrera concreta podría no activarse; el efecto real depende del origen del journal y de la ruta de ejecución.
6. **La ruta owner-backed revisada restringe las acciones.** `executeNexoStepWithContinuityOwnerInternal()` bloquea acciones de reparación antes de PREPARED/dispatch por falta de contrato de settlement; además, las acciones distintas de `chronicle_append` devuelven `NEXO_CANONICAL_RUNTIME_ACTION_NOT_ENABLED` con `dispatchAttempted: false`. Para Chronicle, entradas existentes ambiguas o `prepared` se reconcilian o quedan UNKNOWN/bloqueadas; no se debe extrapolar esta ruta a adaptadores no inspeccionados.
7. **No se identificó todavía el adaptador completo de efectos ni su ruta de persistencia terminal.** Tampoco se verificó el recorrido completo desde una mutación hostil del archivo hasta un efecto protegido ejecutado. La afirmación de que vaciar el journal permite repetir un efecto permanece NO DEMOSTRADA.

### 10.5 Evidencia histórica que no debe mezclarse con el snapshot actual

Una búsqueda anterior encontró documentación/prototipos donde `src/assistants/memory.js` recortaba arrays (`attempts.slice(-100)`, `doNotRepeat.slice(-100)`, `executions.slice(-200)`, `effectJournal.slice(-200)`) y expedientes antiguos describían posible evicción de entradas PREPARED/UNKNOWN. Esa evidencia corresponde a material histórico y **no se ha confirmado contra el adaptador y snapshot actual de esta rama**. No usarla como hallazgo actual hasta recuperar el archivo exacto, su blob y el caller vigente.

### 10.6 Estado de adjudicación consolidado

| ID | Conclusión reutilizable | Estado |
|---|---|---|
| C — mismo revision / distinto contenido | El store revisado no autentica el contenido y usa revisión numérica como precondición; el escenario de manipulación exige capacidad de escritura sobre el path | LIMITACIÓN DE DISEÑO CONFIRMADA; ALCANZABILIDAD ADVERSARIAL CONDICIONAL |
| A — PREPARED crash/restart | No se ha trazado todavía toda la recuperación y sus pruebas en el snapshot aplicable | UNKNOWN |
| B — efecto aplicado + journal falsificado/retirado + replan | Owner-backed Chronicle tiene barreras, pero falta adaptador completo y ruta de extremo a extremo | UNKNOWN / NO DEMOSTRADO |
| D — Core confirma contenido falsificado como r+1 | Depende de escritura atacante, caller y derivación del candidato; no hay ancla independiente observada en estos blobs | CONDITIONAL |
| E — journal vacío/truncado/evicción | Snapshot vacío estructuralmente válido no demuestra que una historia válida pueda borrarse selectivamente ni que el runtime ejecute un efecto | PARCIAL / SELECTIVE UNKNOWN |
| N3 — sustitución de Core/launcher | Depende de permisos reales sobre código, dependencias y launcher | CONDITIONAL / R1 UNKNOWN |
| N4 — DoS por estado malformado/revisión agotada | Rutas fail-closed identificadas por Claude; no equivalen a escalada de autoridad | PLAUSIBLE; ejecución no verificada |
| N5 — señales y ampliación de carreras | Depende de permisos/proceso/SELinux del entorno | UNKNOWN EN R1 |

### 10.7 Siguiente frontera de investigación — sin ejecución autorizada

Una única línea de continuación: identificar por búsqueda de referencias el **adaptador de efectos vigente** y sus pruebas en el mismo snapshot; recuperar blobs completos y trazar:
- quién lee y escribe `effectJournal`;
- dónde se persiste PREPARED y dónde se persiste el resultado terminal;
- qué ocurre si el efecto se aplica pero falla la escritura terminal;
- qué fuente usa `replanPersistedNexoMission()`;
- si existen registros externos/no-evictables o un ancla independiente;
- qué invariantes detectan eliminación selectiva, truncamiento o restauración de envelope antiguo.

Después, entregar a Claude los archivos completos (no solo nombres/hashes) para revisión independiente. Claude no hereda el acceso de GitHub de esta conversación; los archivos deben adjuntarse en su propia sesión. No repetir los cinco archivos ya recuperados salvo que sus blobs cambien.

**No ejecutar** pruebas T1–T8, comandos de dispositivo, experimentos de filesystem ni cambios de código en esta continuación sin autorización específica.

### 10.8 Disposición

- Esta sección es un checkpoint documental de trabajo parcialmente completado.
- No se ha demostrado compromiso efectivo de un efecto protegido mediante falsificación del journal.
- No se ha demostrado resistencia adversarial frente a un escritor con el mismo UID.
- No se selecciona MAC, firma, broker, UID separado, fencing ni otro mecanismo; cualquier diseño requiere análisis de amenaza y decisión separada.
- No se ejecutaron pruebas, CI ni experimentos R1 durante esta continuación.
- No se modificó runtime, tests, workflows, stores, launcher ni dispositivo.
- Ningún gate se promueve.

**Gates:** M0 INCOMPLETE; B2/O4 UNKNOWN/BLOCKING; P07-C UNKNOWN/BLOCKING; B3 sin demostración suficiente; P05 OPEN; P09 OPEN/UNKNOWN; O7 active/UNKNOWN según STATUS; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL; P08 pendiente de implementación; `authorization: NOT_EVALUATED`; protected effects STOP; UNKNOWN-STOP.

---

## 11. CONTINUACIÓN — TRAZADO CHRONICLE, ADJUDICACIÓN A–E Y CI HISTÓRICO (2026-12-28)

**Incorporación documental autorizada por el propietario:** el propietario seleccionó «Sí, autorizo solo documentación» ante la pregunta de preservar el checkpoint anterior y nuevos avances exclusivamente en esta rama, con verificación remota. El análisis original se conservó primero en un checkpoint independiente (SHA-256 local `a9936e27c0de062c5d0d5dfe50d32a81753dfd7ce68127592afe1ba93ef3ca70`), sin modificar GitHub. Esta sección incorpora ese delta. No se autorizaron cambios de código, pruebas, workflows, gates ni main.

### 11.1. Identidad y límites

- Repo: [snowdenxrp/aldea-ia](https://github.com/snowdenxrp/aldea-ia).
- Rama de trabajo de solo lectura: [ncs-m0-claude-adversarial-audit-2026-12-28](https://github.com/snowdenxrp/aldea-ia/tree/ncs-m0-claude-adversarial-audit-2026-12-28).
- HEAD remoto de referencia leído y re-verificado al final: [1f7bc8e41e96632f8639208e189f35bfb933c020](https://github.com/snowdenxrp/aldea-ia/commit/1f7bc8e41e96632f8639208e189f35bfb933c020); tree del commit `6ad72d31123f1bcacdd5d9618f01284464ede431`.
- Expediente anterior §10, blob `f2d852a422e184cfcc1aaa59fccdc4bf97e91a15`. Continuación directa de §10.7, no una nueva auditoría de los cinco archivos ya recuperados.
- La inclusión de un proceso hostil del mismo UID en la investigación cambia la suficiencia de las garantías cooperativas; no demuestra por sí sola permisos físicos ni actuaciones de un proceso hostil en R1. Es un cambio de alcance de amenaza respecto del supuesto histórico cooperativo; no se concede autoridad a ese actor.
- Sólo lectura de código/documentación y evidencia histórica en GitHub. No se ejecutaron módulos NCS, tests, CI, probes R1/Termux o efectos. Durante el análisis original no se modificaron ramas, archivos remotos, código, STATUS, gates ni workflows; la incorporación posterior se limita a documentación autorizada. La petición de avanzar no suprime la restricción específica de solo lectura.

### 11.2. Reconciliación de ramas: impedir una promoción por evidencia cruzada

| Rama | HEAD remoto leído | Alcance |
|---|---|---|
| Auditoría 28-dic | `1f7bc8e41e96632f8639208e189f35bfb933c020` | Base exacta de esta lectura. |
| Clasificador contextual 19-dic | `00525243e01bf0c82bc8b42b6441caee6faba8ef` | Ancestro de la auditoría; ésta está 24 commits por delante. Guard de la auditoría y de esta rama idénticos: `6a1db4bc4f37c14ffab68baa0ca0c8174f081e9c`. |
| Candidato regex 12-dic | `edca73ecb2273adfec8694c25d8650252c32cb06` | Base del clasificador contextual, dos commits antes de éste. |
| Rama template interpolation 05-dic | `d73bbfcb84fdc2fe7810cb3894b080d7ced54c9d` | Rama paralela. Evidencia local de 90 comandos de npm test de la intervención anterior sobre el código `60d820c66d4ed3268acd6d0f43fb76b7fc96c375`, guard `ba50dafde2be332289ab24bfaa6b9df39a4562d5`; snapshot local selectivo de 244 archivos, Node v24, no CI ni R1. |

La comparación GitHub de la rama antigua con la auditoría dio ancestro común `75803abc002ec38ace73f584fad0d6b75e2257ab`, 93 commits del lado auditoría y 4 del lado antiguo. **No trasladar** el PASS local ni declarar clasificación contextual verificada por ese resultado. Los CI históricos #4636/#4641 siguen limitados a sus árboles; no se repitieron. Las primeras consultas de status y workflow runs fallaron por discrepancia de argumentos del conector; se recuperó la evidencia por GET alternativo del API GitHub, sin activar acciones. P01-G no se cierra.

#### 11.2.1 Evidencia CI recuperada y continuidad del candidato B2

En el SHA exacto del clasificador `00525243e01bf0c82bc8b42b6441caee6faba8ef` se verificaron tres workflows `completed/success` y sus pasos con conclusión success:

- [Run 50574467181](https://github.com/snowdenxrp/aldea-ia/actions/runs/50574467181): bounded mission admission and restart continuity; diez comandos, incluidos effect-adapter, restart-reconstruction, continuity-contract, continuity-store, Chronicle store y Chronicle runtime.
- [Run 50574467054](https://github.com/snowdenxrp/aldea-ia/actions/runs/50574467054): outcome classification, restart reconstruction, protected transition.
- [Run 50574467052](https://github.com/snowdenxrp/aldea-ia/actions/runs/50574467052): final semantic validator.

Ninguno de los pasos recuperados ejecutó el guard P01-G ni `npm test` completo. En el SHA de auditoría actual la consulta por head_sha devolvió cero workflows; ambos combined statuses devolvieron `pending` con cero status entries (no interpretar como un workflow en ejecución). **No se puede promover CI exact-SHA del candidato actual.** Sin embargo, los tests del clasificador sobre la cadena cooperativa tienen evidencia de ejecución histórica, no sólo de existencia.

La comparación independiente de los árboles completos, no truncados, entre el clasificador y la auditoría confirmó sólo dos diferencias en `src/`, `scripts/`, `tests/`, package y workflows: `src/nexo/core/continuity-store-internal.mjs` (129ece5a… → 440870f5…) y `tests/nexo/continuity-store.test.mjs` (5c622a3c… → 83793b4f…). La diferencia de fuente elimina el segundo rm en el catch de release y devuelve fallo; la de tests ajusta el oráculo a bloqueo ante release ambiguo, preservando la información de persistencia. Por ello las pruebas que dependen del store modificado, aunque su propio blob coincida, no se pueden declarar PASS en el candidato actual por herencia del CI anterior.

Se releyó además el árbol del probe ya ejecutado el 25-dic en Codespaces `05b0d4ec7c0d0244fc4ebd125fa8f74622d65e3d`. **Coinciden exactamente** con la auditoría los blobs del store `440870f546b2ce8e4c497b348945ca3b71253872`, test store `83793b4f86db9ec070d6d2669032bed25f80216a`, probe predelete `3352e08e5d7f2e70a2988f6cc33dacbd24b1d325` y probe successor `264e695ad7dda5ed4a47ebac9c15fc26e062040d`. El informe previo conserva el resultado AssertionError del probe predelete, Node v24.22.2, con inyección de filesystem y directorio temporal. **No repetir:** el retiro del retry no resuelve el riesgo de sustitución antes del primer rm, y su evidencia histórica sigue ligada a esos blobs y ese entorno, no a explotación R1. B2/O4 conserva UNKNOWN/BLOCKING.

### 11.3. Adaptador real identificado: evidencia de fuente exacta

Todos los blobs siguientes se fijaron al snapshot de referencia. Las citas de líneas corresponden a ese SHA. La categoría es inspección estática local del texto remoto, no resultado de ejecución ni revisión de Claude.

| Archivo | Blob SHA |
|---|---|
| `src/nexo/application/chronicle-append.mjs` | `898c5af1e93734666e2924a675503739ed17e9bf` |
| `src/shared/effect-adapter.mjs` | `fd9dbbb55a5be8fff389f5e9f645920967e10415` |
| `src/nexo/adapters/chronicle-effect.mjs` | `6daf742eb0048724557151a728bf807613a854e9` |
| `src/nexo/adapters/chronicle-observation.mjs` | `82c7531fcb143f38a5f121ffcc5b5ab44a9d419f` |
| `src/nexo/core/chronicle-settlement-contract.mjs` | `4d04930cbf67b5943916cc497dd44b14c87e27bd` |
| `src/nexo/core/continuity-owner.mjs` | `6d1fa37745ca57e5ab5093b9cdcabf1ff5495261` |
| `src/nexo/core/continuity-operations.mjs` | `cc295e3bf9fe1c0c4ae7e0de172d0d22e8d9b3c5` |
| `src/nexo/core/chronicle-store.mjs` | `59d2fdebbcd6ddfb3bbe9524d8da7f52397b4e3a` |
| `src/nexo/core/resource-limits.mjs` | `98355d5dc8298695233495d4bab2264b3eeba7b3` |
| `src/nexo/core/continuity-service.mjs` | `8dbb81a21139bff03b8887ae9686d19b690deb04` |
| `src/nexo/mission-memory.mjs` | `7154c1a2632328e14ca873f24f90b7c650f33956` |
| `src/assistants/memory.js` | `2b51f77b8ba46476462434e232fa9707962cf6d5` |
| `src/lumina/simulation-adapter.mjs` | `8820e62c616b96f04b6a0d4aa1308830452419d6` |

Anclas previamente recuperadas y consultadas únicamente en el seam: owner-backed runtime `a7a014489209273ce78d0103afa785728d4c467c`; continuity store internal `440870f546b2ce8e4c497b348945ca3b71253872`; snapshot `56cbd1753f1fa3fb67c3592e5a5664b58d96c4c3`; contract `6ea25fa828ca7ceb9c82984e2a7e768888b2cd8a`; runtime genérico `30095725e6676fb3dddfd510fbf1915c22694c50`.

### 11.4. Cadena canónica, no confundida con la simulación

1. `runNexoChronicleAppend` (application/chronicle-append:274–406) valida argumentos, bloquea inicialización Continuity+append, hace preflight de ambos stores, registra/recupera la misión y exige identidad/contenido de la operación. La inicialización Chronicle por bandera sigue presente (329–352); es la brecha P08 ya identificada, no un nuevo hallazgo.
2. Abre el propietario Continuity con el store y verificador concreto (continuity-service:51–63). Registra únicamente handler/verifier Chronicle, sin proporcionar journal local a createEffectAdapter (chronicle-append:398–405).
3. El runtime owner-backed (160–179) sólo permite `chronicle_append`; repair y las demás acciones se bloquean antes de PREPARED/dispatch. Reconstruye estado y dependencias; `recordPrepared` exige plan ejecutable, comprueba identidad, añade obligación y devuelve confirmación persistida (owner:396–514).
4. Owner-backed runtime:286–353 exige commit confirmado en revisión sucesora exacta antes de llamar `executePrepared`. El adaptador compartido:389–411 exige recibo y coincidencia de identidad. No autentica procedencia del recibo por sí solo; el seam owner-backed aporta el control normal. La ruta canónica no crea un segundo journal local ni utiliza su poda genérica (:282–319).
5. Handler Chronicle:59–94 llama `append` con clave de operación y contenido. Chronicle store:296–389 devuelve already_present para la misma clave/contenido, conflict para la misma clave con contenido diferente, o confirma un nuevo append. No confundir dispatch con nueva entrada persistida.
6. Postcondition y verificador (chronicle-effect:96–108; chronicle-observation:66–107) vuelven a leer Chronicle. Ausencia no prueba historia negativa ni causalidad; contenido exacto observado no autentica escritor. El runtime persiste lineage, luego owner.reconcilePrepared observa y revalida Continuity antes del commit de settlement (owner:752–909); devuelve `redispatchAuthorized:false`. Terminal outcome se registra aparte y requiere recibo/revisión exacta (owner-backed:13–128, 369–473).
7. Si ocurre una interrupción entre PREPARED y outcome, con datos intactos, el runtime recupera por observación o replay de settlement; no reenvía el handler automáticamente (184–240). El resultado público conserva `authorization: NOT_EVALUATED` (chronicle-append:82–95).

### 11.5. Delta adversarial principal: la evidencia estructural no es autenticidad

**W-N6 — replay de settlement sin observación fresca (CONFIRMADO ESTÁTICAMENTE; consecuencia hostil condicional).** El ramo de recuperación de owner-backed:185–203 acepta `isValidNexoChronicleSettlementRecord(entry)` y llama a la escritura terminal sin invocar el verificador de Chronicle. El contrato settlement:8–50 verifica forma, identidad, fuente declarada y evidencia asociada, y explícitamente no demuestra autenticación, causalidad o durabilidad. Owner.recordOutcome:264–321 vuelve a cargar Continuity, verifica coincidencias estructurales de settlement/evidencia, y :352–393 reusa o persiste el outcome; no vuelve a observar Chronicle. Por tanto, bajo el supuesto de un escritor con capacidad de producir un envelope consistente pero no auténtico, el runtime puede confiar en una liquidación falsa como si fuera persistida y publicar/comunicar un outcome terminal de un append cuya realidad histórica no está demostrada. No es prueba de explotación en R1, no implica ejecución de repair ni autorización de efectos protegidos y no se aporta un procedimiento de modificación del archivo. Una prueba que sólo verifica el valor de `source` o un hash recalculable no establecería autenticidad.

**Importante:** no es intrínsecamente un defecto de recuperación bajo la premisa histórica de almacenamiento íntegro; esa ruta evita repetir un efecto. El resultado constituye una brecha respecto del nuevo adversario capaz de modificar la evidencia. Volver a leer Chronicle tampoco resolvería por sí solo la amenaza si el mismo actor puede manipular ambos stores. Mantener diferenciadas autenticidad, frescura, causalidad, durabilidad y autorización.

### 11.6. Matriz A–E adjudicada por alcance

| ID | Delta sobre §10.6 | Clasificación |
|---|---|---|
| A — PREPARED crash/restart | PREPARED intacto bloquea dispatch nuevo; recuperación observa Chronicle; ausencia deja `reconciled_observed` no ejecutable; settlement intacto permite replay terminal sin redispatch. Se localizaron tests específicos (§11.7) y evidencia histórica de CI del clasificador (§11.2.1), no del candidato con store modificado. | Defensa cooperativa confirmada en fuente; ejecución sobre este SHA NO VERIFICADA; crash real adversarial R1 UNKNOWN. |
| B — efecto + pérdida/falsificación del journal + replan | No basta borrar únicamente una evidencia si persiste un outcome de Chronicle: continuidad-operations:352–423 bloquea un completed claim sin settlement. Antes de outcome, si se pierde la única obligación, no hay prueba autenticada de completitud histórica. La ruta real puede volver a admitir una operación que parezca ejecutable si la historia vinculante es inexistente; si Chronicle íntegro conserva misma clave y contenido, `already_present` evita una segunda entrada. El replan genérico:39–70 consulta journal en memoria; no se demostró que sea una vía de ejecución protegida desde la ruta canónica. No confundir admisión de un plan, dispatch, nueva entrada, ni efecto protegido. Se encontró además W-N6, que afecta veracidad de completion aun sin redispatch. | Barreras y condiciones delimitadas en fuente; duplicación de efecto físico y ruta de replan protegido NO DEMOSTRADAS. |
| C — mismo revision, distinto contenido | Store internal:479–544 compara revisión para CAS. Compara snapshot íntegro en recuperación de error de escritura, pero no autentica contenido anterior como precondición de la publicación. | Limitación de diseño confirmada; capacidad de sustitución adversarial R1 condicional. |
| D — publicación de estado no auténtico en revisión sucesora | Owner:414–430,494–509 muestra candidato derivado del snapshot cargado y commit por revisión; owner:264–321,375–393 muestra el seam de outcome con W-N6. No depende sólo de asumir que existe un caller: hay caller canónico real. Los predicados estructurales y de misión siguen aplicándose. | Ruta de código confirmada bajo precondición de snapshot no auténtico estructuralmente válido; permisos/manifestación reales UNKNOWN. |
| E — pérdida selectiva, truncamiento, evicción | Contrato:111–128 obliga a vincular PREPARED existente, no certifica que no falten entradas. Canonical owner añade o clona; resource-limits:65–78 rechaza exceso de colecciones/documento, y store:484–485 impone límite antes de publicar. No se identificó poda normal del journal canónico en los seams revisados. Generic shared adapter:177–198,201–214 poda todo estado distinto de prepared (límite blando 200); mission-memory:1–39,53–69 poda estados reconocidos settled/reconciled y retiene misiones obligadas según esa clasificación. El runtime genérico:63–66, sin embargo, considera esos estados pendientes de verificación de objetivo. Es una tensión de contratos del camino legacy/simulación, no prueba de evicción canónica ni de bypass M0. El actual assistants/memory.js sólo conserva aprendizaje, no es ese journal. | Completitud no autenticada y distinción retención confirmadas en fuente. Poda canónica actual no demostrada; pérdida efectiva/evicción legacy con consecuencias protegidas UNKNOWN. |

Sin cambio de clasificación de B2/O4, B3, P05, P07-C, P08 ni P09. No interpretar A como cierre de B2/B3 ni C/D/W-N6 como demostración de explotación.

### 11.7. Pruebas ya presentes — no ejecutar ni repetir

| Archivo / blob | Oráculo que contiene el código |
|---|---|
| `tests/nexo/chronicle-runtime.test.mjs` — `96704027abe6dbde308ce9b86a4597985afe3069` | 1019–1090: replay de settlement sólo llama a outcome; explícitamente no reconcilia otra vez; evidencia incompleta bloqueada. 1343–1370: concurrente cooperativo misma operación, máximo un dispatch y una entrada. 1402–1433: stores/owner reales, preparado+append previo simulado, reopen, 0 dispatch nuevo y outcome completado. 1435–1478: replay y PREPARED sin entrada, UNKNOWN, 0 dispatch. 1480+ pérdida simulada de recibo de outcome. |
| `tests/nexo/effect-adapter.test.mjs` — `2a6127efadbc2e374a1366f337131ab8d1ecad21` | 327–420: verifier de solo lectura y recibo canonical PREPARED; 423–444: precondition blocked sin segundo ledger. |
| `tests/nexo/effect-intent-persistence.test.mjs` — `579964c3e684744d79ec39a3162c3a505ca70072` | Orden de persistencia intent en adapter genérico. No sustituye prueba canónica. |
| `tests/nexo/restart-reconstruction.test.mjs` — `a8ebd45332f26b006fc1a7bebdccaeef05179084` | 137–262: retener planes, obligaciones PREPARED/unknown y causalidad de misiones en memoria legacy, no un ataque a filesystem R1. |
| `tests/nexo/m0-effect-exclusion.test.mjs` — `27c22129e41658bfb804e5f8baa4e3b6fecb2e57` | Entry points declarados de repair bloquean antes de acceder a dependencias; no demuestra exclusión de todos los procesos hostiles. |

No se ejecutó ninguna de esas pruebas en esta continuación. El CI histórico del clasificador incluye varios de esos archivos, con integración del store anterior (§11.2.1); no demuestra el árbol posterior. El test de replay confirma la intención de recuperar sin una segunda observación, no autenticación. Pruebas simuladas/reopen en proceso no equivalen a crash físico, pérdida de energía, competencia no cooperativa ni dispositivo real.

### 11.8. Obligaciones de cierre derivadas (propuesta, NO mecanismo seleccionado)

- **Frontera de autoridad real:** inventariar qué puede alterar el adversario del mismo UID en R1: código, bootstrap/launcher, configuración, rutas y namespace, Continuity, Chronicle, locks, secretos/credenciales y ancla. Separar evidencia física de mera suposición. Si puede escribir íntegramente todo lo que una comprobación confía, una comprobación puramente local de formato o hash recalculable por ese actor no distingue el historial auténtico del falso.
- **Identidad y frescura de estado:** demostrar que una revisión aceptada corresponde al contenido auténtico y no a un historial anterior o una sustitución; distinguir integridad/autenticidad de compare-and-swap cooperativo. Conservar moratoria y decisiones ya ratificadas; ninguna activación operacional.
- **Autoridad del commit:** un titular desplazado no puede promover estado; demostrar autoridad vigente unida al commit, no sólo comprobación previa ni error posterior al write. Reutilizar evidencia B2 ya existente (dos carreras, §19 del expediente B2/B3); no repetir el probe.
- **Completitud y continuidad:** ausencia/evicción/pérdida del registro relevante debe emitir UNKNOWN-STOP o recuperación independiente; no convertir missing en primera creación válida. Separación de init y append P08 sigue ratificada, pendiente.
- **Vínculo efecto–settlement–outcome:** predicado de completion que no acepte evidencia no auténtica, preservando la recuperación sin redispatch. No confundir observación con causalidad. Si la fuente observada y el registro pertenecen a la misma frontera atacable, se requiere una garantía independiente antes de hacer claims más fuertes.
- **Ruta canónica vs legacy:** conservar aislamiento de los entrypoints autorizados; verificar diferencia de políticas de retención únicamente si un caller del alcance M0 las vuelve alcanzables. No expandir el universo P09 por inferencia a librerías no declaradas; sí identificar cómo se impondrá la frontera ante el actor hostil incluido.
- **Prueba futura sólo tras decisión expresa:** diseño del mecanismo primero; criterios falsables y escenarios negativos después; implementación aislada y ejecución exact-SHA autorizadas en un entorno aprobado. No se está autorizando T1–T8, pruebas de manipulación, CI, R1, migración, merge o activación.

### 11.9. Handoff mínimo y prioridad

1. Recuperar HEAD del 28-dic si cambió y contrastar blobs anteriores; si no cambian, **no repetir §11.3–§11.7**.
2. La incorporación del delta a este expediente, STATUS y handoff fue autorizada después del análisis; verificar commit, contenido y HEAD remoto. No modificar gates.
3. Claude: cuando disponga de uso, adjuntar completos los ocho primeros archivos de §11.3 y el test Chronicle runtime de §11.7; cinco archivos de §10 ya identificados siguen anclados. Revisión independiente concentrada en W-N6, B/D, condiciones de A y la frontera canónica/legacy. No presentarle sólo hashes ni atribuirle esta inspección.
4. Prioridad de decisión: consolidar una especificación de amenaza/autoridad para el proceso hostil mismo UID y decidir cómo se cumplirá sin violar autonomía offline; antes de elegir mecanismo, contrastar contra P05/P07-C B2/B3, P08 y P09. Abrir sólo las preguntas todavía no resueltas por D-RB ratificadas y el ancla externa no activada.
5. P01-G: el CI exacto del clasificador y sus pasos ya se verificaron, pero no aparece el guard. No repetir la consulta si el estado no cambia. Obtener evidencia exacta del guard/candidato bajo autorización específica; no trasladar evidencia de ramas divergentes. Mantener el CI histórico de Chronicle/restart como evidencia de su árbol anterior.

### 11.10. Estado conservador final

**M0 INCOMPLETE; P05 OPEN; B2/O4 UNKNOWN/BLOCKING; B3 sin demostración suficiente; P07-C UNKNOWN/BLOCKING; P08 DECIDED/RATIFIED — IMPLEMENTATION PENDING; P09/O7 OPEN/UNKNOWN; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL. Authorization NOT_EVALUATED; protected effects STOP; UNKNOWN-STOP.** No promoción, no elección de mecanismo, no implementación.

El resultado de hoy reduce el conjunto de incógnitas de la auditoría; no demuestra resistencia a un escritor hostil del mismo UID ni un compromiso efectivo de efectos protegidos.

---

## 12. FRONTERA DE AMENAZA Y AUTORIDAD — DELTA R1 / ACTOR HOSTIL UID TERMUX (2026-12-28)

**Clasificación:** reconciliación normativa y análisis documental de factibilidad. No selección de mecanismo, implementación, prueba ni promoción de gates. Continúa §11 a partir del HEAD documental a5988e4d45a1fc5eacfa3368c74e94d71bb62097. Las ramas históricas se consultaron en solo lectura, sin merge. Autorización documental exclusivamente.

### 12.1. Precedencia: investigar una amenaza no equivale a ratificar una ampliación del claim

- R1 fue aceptado el 2026-11-02: Android sandbox, HOME privado Termux, ejecución manual foreground, propietario único lanzador manual durante la ventana; excluye OS/root comprometido y procesos maliciosos del mismo UID. Fuente: rama ncs-m0-architecture-research-2026-11-10, HEAD 3875ca36c8b7cfd8a26db393c2c6297b1f0e3fbc, archivo NCS_M0_P05_P07_ACA1_RATIFIED_DECISIONS_COMPATIBILITY_DELTA_2026-11-10.md blob 41f37000d0baa41edb2c647bf4f668aa38648507, líneas 134–148. Reconciliación documental, no prueba de exclusión efectiva.
- **A-08 A RATIFICADA** conserva R1/claim restringido y D-RB-04 A ratificado pero no satisfecho; A-01 A RATIFICADA designa MED+SUP conceptual, MED único escritor mediado, clientes sin acceso directo a RES, SUP manual/foreground sólo del grupo cooperativo, IPC Unix, RAW fuera del claim. A-06/P07-A A, A-04 A conservan identidad y atestación externa del propietario. Fuente: NCS_M0_MINIMUM_SAFE_CLOSURE_PLAN_2026-11-10.md, blob 4bd82da146779a4507a71b047afde8442340f23d, líneas 6–13 y 20–21, mismo HEAD arquitectura. No demuestra que MED sea frontera independiente frente a un UID hostil.
- El propietario aceptó investigar procesos no cooperativos del mismo UID el 28-dic. Esto no revoca automáticamente A-08 A ni autoriza rediseño. «Continúa sin límites» y autorización documental no amplían permisos. La ampliación de la meta de cierre requiere disposición expresa.
- P08/P09 decididos el 09-nov: STATUS actual anterior a este delta (blob 339c56b234b3f4cc62aed8da20ec05ea88ceff5d, líneas 631–649) prevalece sobre documentos del 07-nov: una única root lógica con Continuity y Chronicle; no rutas independientes/fallback; init Chronicle separado de append; universo repositorio/package, entrypoints, procesos hijos, workflows, launchers declarados. P08 implementación pendiente, P09 cobertura UNKNOWN. El adversario de entorno no se transforma en caller legítimo: se debe demostrar exclusión de su autoridad o tratamiento de entrada no confiable.
- P07 V2.3 clasifica actor B antes de caso (COVERED, RAW, PRIVILEGED, UNCLASSIFIABLE; NOT_PRESENT si no interviene); UID, instalación, nombre o repo no bastan para COVERED; detección/retención no equivalen a prevención. Fuente NCS_M0_P07_V22_V23_FINAL_RATIFICATION_REVIEW_2026-11-27.md blob a209d58d12376f53226c6fc3c371da61d5513e47. No reabrir ratificación.
- Bajo claim restringido siguen abiertos B2/B3/P05/P07-C/P09; exclusiones no son evidencia de imposibilidad de adversario, ni permiten trasladar un PASS débil al claim fuerte.

### 12.2. Evidencia de entorno ya disponible — no repetir captura R1

Rama ncs-m0-raw1-r1-environment-capture-2026-11-29, HEAD 1ec3928b47dc4af5535343052239fa6d10c51b88, NEXO_NCS/BUILD/NCS_M0_R1_ENVIRONMENT_CAPTURE_AUTHORIZATION_CHECKPOINT_2026-11-29.md, blob 6f78dd88169958c55a7cc572ca609d6c31e89ce7.

- Líneas 170–193: archivo Continuity conocido y candidato RAW-1 eran objetos distintos (misma device identity, distintos inodos, nlink=1, sin symlinks reportados); ambos con propietario/grupo Termux y modo 0600. No prueba alias invocación-bound ni escritura hostil.
- Líneas 211–241: HOME y checkout reportados modo 0700 bajo mismo UID Termux; /data F2FS rw, sin mount independiente para HOME/repo; SELinux contexto app no privilegiada. Evidencia positiva de colocación histórica bajo mismo propietario, no de permisos efectivos de todo futuro adversario ni de configuración actual.
- Líneas 276–287: captura NO prueba seguridad de syscalls, durabilidad, exclusión, aislamiento de namespaces ni operación segura. Líneas 351–383: pre-entrypoint preflight no ejecutado por guards de branch/worktree; RAW-1 invocation-bound permanece UNKNOWN en esa fuente histórica.
- Si un proceso hostil comparte identidad y contexto efectivo de las escrituras autorizadas, permisos de propietario y paths separados por sí solos no lo distinguen. No afirmar que cualquier proceso mismo UID siempre tenga todas las capacidades: restricciones MAC, contextos y configuración pueden limitarlo. No se observó ataque, modificación o acceso no autorizado real en POCO. La topología actual y manifestación concreta siguen UNKNOWN.

### 12.3. Distinción de adversarios — no desplazar la amenaza al cambiar frontera

| Actor | Alcance | Consecuencia |
|---|---|---|
| T-COVERED | Caller declarado y efectivamente sometido a admisión, incluidos fallos cooperativos | P05/P07/P09 siguen aplicables: allowlist no demuestra enforcement. |
| T-TERMUX | Proceso hostil que comparte UID de Termux y, donde se pruebe, contexto efectivo para acceder a recursos Termux | Estudiado en §10–11. Compartir UID no concede autoridad; si controla datos/código/requests, evaluar autenticidad, frescura y publicación. |
| T-MED | Proceso hostil que comparte la identidad **y capacidades efectivas** de la autoridad que decide/aplica la escritura | Adversario más fuerte y no necesariamente T-TERMUX si se cambia frontera. Sólo queda cubierto si una garantía distingue capacidades incluso con UID compartido. |
| T-OS / restore global | Compromiso kernel/OS/root o restauración íntegra de dominios relevantes | Fuera de R1 histórico. D-RB-01 moratoria íntegra; restore conocido/sospechado STOP; no garantía de detección global no declarada sin ancla independiente. |

**Invariante:** una afirmación de resistencia same-UID debe nombrar de qué UID y qué recursos controla el adversario. Mover MED fuera de Termux podría aislar T-TERMUX; no demuestra resistencia a T-MED. Si el actor controla las capacidades del propio enforcement, nombres de procesos, archivos o APIs no son separación efectiva.

### 12.4. Límite lógico — argumento condicional, no explotación

Una transición depende de evidencia V visible al verificador, su código y la autoridad que efectivamente publica. En historia H1 legítima existe admisión, PREPARED, efecto y settlement auténticos. En historia H2 no auténtica, si el adversario controla todo V de modo que el verificador observa los mismos valores de H1, y no existe ningún dato/decisión independiente fuera de su control, H1 y H2 son indistinguibles para éste. Si acepta H1 por esos valores, no puede rechazar H2 exclusivamente por ellos. Rechazar ambos preserva STOP pero no demuestra operación positiva. Si el actor asimismo controla el verificador o puede publicar por fuera de él, una comprobación local no es una frontera de enforcement.

Esto vincula W-N6, C y D: ni añadir revisión/hash recalculable ni una relectura de origen también manipulable prueba autenticidad. Una MAC/firma aporta sólo las garantías de su clave, política de uso y verificador independiente; firmar datos suministrados por un cliente no demuestra causalidad/frescura. No se concluye que T-TERMUX ya controle todo lo anterior en R1 ni que toda tecnología de aislamiento sea inviable. Es deducción condicionada por capacidad efectiva, no procedimiento de manipulación.

### 12.5. Filtrado por propiedades — no mecanismo elegido

| Familia | Valor respecto de T-TERMUX | Límite |
|---|---|---|
| Locks, revisiones, guards de imports/launchers, checksum, doble archivo bajo misma identidad efectiva | Útiles para bugs y disciplina de callers en R1 restringido; NO demuestran por sí solos exclusión del escritor equivalente | Comprobaciones siguen necesarias en actores cubiertos. Detección no equivale a prevención; no cerrar B2/B3 por política de exclusión. |
| MED/SUP en proceso distinto pero misma frontera de capacidad | Conserva A-01 conceptual | El nombre de otro proceso no distingue escritura directa. Un mediador que acepte solicitudes arbitrarias por UID puede ejercer su autoridad para un actor no autorizado. |
| Frontera local de plataforma diferente de Termux, p. ej. identidad Android distinta y código/datos que Termux no pueda alterar bajo premisas de plataforma | Candidata para excluir T-TERMUX sin Internet ni equipo adicional en operación local | NO seleccionada ni demostrada: instalación, separación efectiva, lifecycle, todas las entradas/IPC, política de autoridad y validación, rutas directas/alternas, pérdida/restauración, continuidad y disponibilidad deben evaluarse; no cubre automáticamente T-MED o T-OS. |
| Clave no exportable / hardware / prueba del propietario | Puede aportar raíz de confianza para propiedad precisa si uso y verificación quedan fuera del actor y ligados a identidad, operación y frescura | No equivale a autoridad exclusiva de commit, verdad del efecto, anti-rollback de todos los datos ni atestación específica REC. No activar hardware, commissioning ni ancla. |
| Registro externo D-RB-09 A | Evidencia documental del incidente si se demuestra separación/custodia | No es ancla D-RB-04, monotonía ni dependencia para operación local. G-08 A seleccionó patrón privado; no escribir atestaciones o datos sensibles en repo público. Existencia posterior de un registro reportada, no verificada en esta lectura. |
| Ancla monotónica D-RB-04 A | Requisito ratificado para frescura/rollback si existe y se verifica antes de admisión | NO SATISFECHA en claim restringido histórico; no reabrir A-07 ni adoptar tecnología por inferencia. A-08 A no la revocó; T-TERMUX no incorpora automáticamente detección RB-3/RB-4 ni levanta D-RB-01. |

Respaldo primario de plataforma consultado (no observación de producto):
- AOSP [Application Sandbox](https://source.android.com/docs/security/app-sandbox) y [Android 16 CDD](https://source.android.com/docs/compatibility/16/android-16-cdd): aislamiento kernel-level por identidad de app; CDD contempla apps construidas para compartir UID.
- Android Developers [Android Keystore](https://developer.android.com/privacy-and-security/keystore): no exportabilidad de clave no impide necesariamente que proceso comprometido la use; las restricciones de uso requieren política y enforcement.
- Android Developers [Service manifest](https://developer.android.com/guide/topics/manifest/service-element) y [Security checklist](https://developer.android.com/privacy-and-security/security-tips): controles de exportación/permisos de entrada, validación y protección de IPC; un servicio no exportado puede ser accesible al mismo UID.

Son propiedades/controles para evaluar, no prueba de configuración/compatibilidad POCO ni de que se haya implementado una app. No se adopta Binder, TEE, StrongBox, FIDO2, nuevo launcher o migración.

Trazabilidad anterior: T02 ancla blob bd8f0aee2406f7cfc7af731d6c9fb6a03aa6d16b §3–6 (su A-08 pendiente se supersede por plan mínimo ratificado); A-04 brief 0cd7dc5460f08f213f49439e1d65fbfc68eb0762 §5 ratificada; G-08 brief 4a9062e06784313ecc0b5ad2888f56937555b5e3 §9 patrón A ratificado, materialización/verificación pendiente en esa fuente; todos bajo HEAD arquitectura 3875ca36… . No repetir T02/ACA-1 ni D-RB-01…09.

### 12.6. Obligaciones finitas de aceptación para un claim T-TERMUX

F-TH son obligaciones propuestas para evaluación documental, **no gates nuevos oficiales, resultados ejecutados ni autorización de crear/ejecutar harness**. Reusar criterios ya ratificados donde cubran este mismo predicado.

| ID | Criterio falsable y evidencia independiente requerida | Vínculos |
|---|---|---|
| F-TH-01 Inventario | Identidades/capacidades, código decisor/aplicador, entradas, datos, trust residual y entorno. No clasificar ruta desconocida COVERED o excluida por inferencia. | P09/O7/E2/E3/O8 |
| F-TH-02 Exclusión de autoridad | Actor hostil no publica cambios confiables fuera del mediador ni sustituye código/configuración de sus decisiones; demostrar desde frontera independiente del cliente, no sólo guard de imports. | P01-G/P09/O7/E2/E3 |
| F-TH-03 Admisión antes de I/O e identidad | Solicitud ambigua/no autorizada o identidad/ruta no demostrada no lee/escribe estado protegido ni crea instancia. Root lógica no prueba exclusividad. | P01/P03/P04/P07-A/P08/P09 |
| F-TH-04 Publicación y cleanup | Titular desplazado/admisión vencida no confirma publicación; autoridad unida a transición efectiva o demostrar imposibilidad de desplazamiento. Cleanup sólo afecta objeto adquirido, no sucesor. | B2/O4/P07-C |
| F-TH-05 Continuidad de bloqueo | Crash/pérdida de dueño/ausencia/ilegible/sustitución/conflicto no produce readmisión implícita ni primera creación que sustituya historial. Sólo AVAILABLE explícito auténtico permite admisión; salida por O6 conforme política. | B3/P05-C/O1/O2/O5/O6/P01-G/P08 |
| F-TH-06 Correspondencia de efecto | Forma de lineage/settlement/outcome no implica autenticidad; evidencia relevante ligada a identidad, fuente protegida y admisión, preservando reconciliación sin redispatch. Incierto => UNKNOWN-STOP. | W-N6, B/D/E, P05, P07-C/O9 |
| F-TH-07 Recuperación/anti-rollback por alcance | Separar sustitución dentro de T-TERMUX de restore global/OS. Sin REC operacional, rollback ni rebootstrap; futura atestación A-04/A-06 y registro externo no reemplazan ancla o predicados restantes. | P05-C/O6, D-RB-01…09 |
| F-TH-08 Autonomía/evidencia | Garantía local del actor definido sin dependencia IA/cloud/cuenta externa; evidencia ligada a runtime/entorno exactos y oráculos negativos/positivos de fixtures autorizados. Indisponibilidad conserva STOP; no disponibilidad garantizada frente a DoS. | O8/O9/E2/E3, visión Nexo |

Secuencia: fijar actor/frontera → evaluar viabilidad sin alterar R1 → autorización separada antes de diseño, revisión, implementación, ejecución de pruebas. Reutilizar B2/B3/P08/P09/Chronicle; no trasladar PASS cooperativo. Aislar al actor hostil no corrige automáticamente los fallos de lock/crash/readmission dentro del dominio legítimo. P01-G puede avanzar por autorización específica sin atribuirle exclusión de escritor arbitrario.

### 12.7. Decisión TH-01 — objetivo de evidencia, no mecanismo

| Opción | Objetivo | Consecuencia |
|---|---|---|
| TH-01 A | Conservar R1 restringido ratificado; T-TERMUX investigación aparte | No afirmar mismo UID seguro; ningún gate actual se rebaja. |
| TH-01 B | Exigir resistencia a T-TERMUX, evaluar frontera independiente local/offline. Excluir todavía compromiso OS/root o del propio dominio autoridad fuera de Termux | Ampliación concreta frente R1; reconciliar expresamente A-08 A y A-01 antes de elegir diseño. No implica A-08 B histórica en bloque, ancla realizada, rollback o autoridad operacional. |
| TH-01 C | Exigir resistencia incluso a T-MED con capacidades efectivas del autorizador | Modelo más fuerte que exige distinguir capacidades o una raíz en dominio diferente; viabilidad teléfono actual UNKNOWN. Mover MED no basta. |

**Recomendación técnica:** TH-01 B, alineada con seguro primero y operación local sin afirmar seguridad same-UID bajo R1 antiguo. No es selección de una arquitectura. La factibilidad efectiva depende de plataforma/configuración y prueba. No se garantiza realizable.

**TH-01 PENDING OWNER DECISION.** Se presentó al propietario una pregunta explícita de alcance A/B/C. La recomendación B es consultiva; no se ha recibido aún una selección de alcance en el momento de esta publicación. A-08 A y R1 permanecen como decisiones históricas aplicables. La autorización previa se limita a documentación.

### 12.8. Disposición y continuidad

Mantener las ratificaciones previas salvo delta de alcance expresamente ratificado. No elegir arquitectura, path físico, IPC, ancla, nuevo launcher, llave, migración. No se ejecutó NCS, tests, CI, probes, dispositivo ni efectos protegidos. Documentación Android respalda factibilidad, no observación R1. No repetir ACA-1, T02, D-RB, P07 V2.3, captura R1, §§10–11 ni comparaciones de familias anteriores. Si cambia objetivo, sólo investigar los nuevos predicados de §12.6 y verificar su consistencia con decisiones ya ratificadas.

**Gates sin cambio:** M0 INCOMPLETE; P05 OPEN; B2/O4 y P07-C UNKNOWN/BLOCKING; B3 sin demostración suficiente; P08 DECIDED/RATIFIED IMPLEMENTATION PENDING; P09/O7 OPEN/UNKNOWN; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL; authorization NOT_EVALUATED; protected effects STOP; UNKNOWN-STOP.

---

## 13. DISPOSICIÓN DEL PROPIETARIO — TH-01 B RATIFICADA (2026-12-28)

**Procedencia:** tras la pregunta de alcance TH-01 y la exposición de §12.7, el propietario respondió literalmente «De acuerdo avanzamos con B». Se ratifica **TH-01 B** como objetivo de evidencia de cierre M0: resistir el proceso hostil del UID de Termux (T-TERMUX) y evaluar una frontera de autoridad efectiva independiente, local y offline. Esta disposición sustituye exclusivamente el estado TH-01 PENDING de §12.7 y del STATUS/handoff anterior. No sustituye el expediente histórico R1, ni constituye evidencia de viabilidad técnica.

**Precedencia y restricciones:** R1 histórico/A-08 A permanece como entorno y claim restringido de referencia; ya no basta demostrar únicamente ese claim para satisfacer el objetivo M0 ampliado de TH-01 B. La exclusión histórica de hostiles mismo UID de Termux no puede invocarse como prueba del objetivo ampliado. No se ratifica TH-01 C (T-MED) ni A-08 B histórica en bloque; no se incorpora compromiso de kernel/OS/root, restauración global no declarada ni actor con capacidades efectivas de la propia autoridad independiente. A-01, A-04, A-06, P05-C, P07 V2.3, P08/P09 y D-RB-01…09 se conservan en sus límites, con reconciliación de la frontera A-01 previa a cualquier selección de mecanismo. Ancla D-RB-04 A ratificada NO SATISFECHA; moratoria íntegra; G-08 no se equipara a ancla. Autonomía offline y autoridad del propietario permanecen como restricciones permanentes.

**Siguiente trabajo autorizado:** investigación documental de viabilidad y criterios F-TH-01…08 (§12.6), sin cambios de código, pruebas, CI, main, dispositivo, stores, gates, launcher, claves, migración, commissioning/REC ni efectos protegidos. No seleccionar tecnología/arquitectura definitiva por inferencia. No repetir §10–12, D-RB, ACA-1, T02, captura R1 ni pruebas históricas. Elaborar delta verificable de una frontera local independiente y su interfaz de autoridad, diferenciando desacoplamiento de Termux, exclusividad de escritura, identidad de código/datos/commit, y validación de entradas no confiables.

**Estado:** TH-01 B DECIDED / RATIFICADA — VIABILIDAD Y EVIDENCIA TÉCNICA PENDING. M0 INCOMPLETE; P05 OPEN; B2/O4 y P07-C UNKNOWN/BLOCKING; B3 sin demostración suficiente; P08 RATIFIED/IMPLEMENTATION PENDING; P09/O7 OPEN/UNKNOWN; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL; authorization NOT_EVALUATED; protected effects STOP; UNKNOWN-STOP. Ningún gate promovido.

---

## 14. FACTIBILIDAD TH-01 B — DELTA HOST ANDROID INDEPENDIENTE (2026-12-28)

**Clasificación:** investigación documental y lectura estática acotada; candidato a estudiar, no diseño aprobado, selección de runtime, implementación, prueba ni cierre. Base exacta `e637796afc4d58bad3d30eba72f4dc03cfc1c25d` (TH-01 B ratificada en §13), rama `ncs-m0-claude-adversarial-audit-2026-12-28`. Ningún dispositivo consultado o alterado, ninguna dependencia descargada, código/test/workflow ejecutado o modificado. Los criterios F-TH de §12.6 siguen siendo propuestas, no gates oficiales.

### 14.1. Reutilización de investigación y artefactos previos

Recuperados por blob en la base exacta, sin repetir la evaluación de familias de motores de octubre:

| Evidencia existente | Blob Git | Disposición |
|---|---|---|
| `NEXO_NCS/BUILD/STEP_7_ANDROID_CORE_HOST_RUNTIME_FEASIBILITY_GATE_2026-10-14.md` | `d0b5833c5e75f239ac291161d5b9369333fe9b8c` | Core JS sigue fuente semántica; host Android no demostrado; Javet Node ya era candidato de investigación, no seleccionado; no reescritura Kotlin sin paridad. |
| `NEXO_NCS/BUILD/STEP_7_ANDROID_LOCAL_TARGET_CANDIDATE_DECISION_2026-10-13.md` | `01ee4568f8276c9b352aee2cbc12ca5826b9c4f3` | Android candidato de ingeniería local; no commissioning. |
| `NEXO_NCS/M1_ANDROID/README.md` | `70cf0abc5b8902035da7ed67de823ba39c03937b` | M1 interfaz/inferencia textual no autoritativa; sin import Node ni persistencia de historia; no convertirlo en autoridad por reutilización del proyecto. |
| `NEXO_NCS/M1_ANDROID/app/src/main/AndroidManifest.xml` | `b4bc8281df05460724d775b8a97da924c6a4ea0d` | Manifest fuente sin INTERNET, allowBackup false, reglas de extracción, MainActivity launcher exportada. No es manifest de APK instalado. |
| `NEXO_NCS/M1_ANDROID/app/build.gradle.kts` | `5b9006127bfb890431a0cc8cb3e7abd489ad0fdf` | Paquete org.nexo.m1, SDK 36/min 33, llama-lib/Kotlin; sin Javet. No demuestra host del Core. |
| `NEXO_NCS/M1_ANDROID/app/src/main/res/xml/data_extraction_rules.xml` | `224515d8b15faaaff5fbe052391b855b0429ceb2` | Reglas cloud/D2D de exclusión; no prueban comportamiento HyperOS ni detección restore global. |
| `.github/workflows/nexo-m1-android-build.yml` | `b21eb080d9024c7cf580b7f06729bbe65a89cb59` | Receta de build M1 con Gradle 8.14.3, SDK36, NDK29, APK debug, checks del paquete y SHA256; no prueba artefacto instalado o release confiable. No ejecutar/alterar/reutilizar como build de autoridad. |

**Delta:** el objetivo de TH-01 B exige una separación de capacidades frente a Termux que la factibilidad de un host JavaScript por sí sola no satisface. Una aplicación titular separada es una hipótesis concreta para evaluar; M1 puede seguir siendo inferencia no confiable (también su código nativo/modelos), y no debe integrar un Core autoritativo por defecto. No se aprueba combinar los dominios ni mover M1, y no se amplía M0 a efectos protegidos.

### 14.2. Perfil de dependencias del Core vigente (nuevo, acotado)

Se siguieron import/re-export estáticos relativos transitivamente por lectura de fuente desde estas cinco raíces: `src/nexo/application/chronicle-append.mjs`, `src/nexo/application/continuity-queries.mjs`, `src/nexo/application/mission-request-preview.mjs`, `src/nexo/core/continuity-bootstrap-contract.mjs`, `src/nexo/core/continuity-bootstrap-internal.mjs`. **24 módulos únicos**, seis especificadores externos Node nativos, cero relativos sin resolver en esta búsqueda, cero llamadas dinámicas import/require detectadas léxicamente en esos archivos. Método: inventario textual de importaciones/reexportaciones; no AST completo, no cierre universal de dependencias, no prueba P09/P01-G ni garantía contra carga dinámica/evasión. Las raíces bootstrap se incluyen únicamente para medir compatibilidad, no para habilitar sus entradas.

| Archivo (raíz del repo) | Blob Git | Importación Node externa detectada |
|---|---|---|
| `src/nexo/application/chronicle-append.mjs` | `898c5af1e93734666e2924a675503739ed17e9bf` | — |
| `src/nexo/application/continuity-queries.mjs` | `e1915e94e53e71d37a37952fead37ba62bdae79a` | — |
| `src/nexo/application/mission-request-preview.mjs` | `4e317b646d0c7b7403acfb63732dec8c3fe7778b` | — |
| `src/nexo/core/continuity-bootstrap-contract.mjs` | `84f357f8b91642b3ac09b8cc5c0137e0a915c2d7` | `node:fs/promises`, `node:path` |
| `src/nexo/core/continuity-bootstrap-internal.mjs` | `e23a6d001d79faef4d32ceff90e520788ed9d8af` | — |
| `src/nexo/core/continuity-service.mjs` | `8dbb81a21139bff03b8887ae9686d19b690deb04` | — |
| `src/nexo/core/continuity-store.mjs` | `4a32531175ca42ea2bc34513d7be0fce640abd8c` | — |
| `src/nexo/core/chronicle-store.mjs` | `59d2fdebbcd6ddfb3bbe9524d8da7f52397b4e3a` | `node:fs/promises`, `node:path` |
| `src/nexo/adapters/chronicle-effect.mjs` | `6daf742eb0048724557151a728bf807613a854e9` | — |
| `src/nexo/effect-adapter.js` | `e9d1c6983f33df2deeba4c0abb4ad929cb89cf81` | — |
| `src/nexo/core/owner-backed-runtime.mjs` | `a7a014489209273ce78d0103afa785728d4c467c` | — |
| `src/nexo/core/lock-deadline.mjs` | `60f80eeb5f213fff539f5e4224a387898899d668` | `node:perf_hooks` |
| `src/nexo/core/resource-limits.mjs` | `98355d5dc8298695233495d4bab2264b3eeba7b3` | `node:fs/promises` |
| `src/nexo/core/continuity-operations.mjs` | `cc295e3bf9fe1c0c4ae7e0de172d0d22e8d9b3c5` | `node:util` |
| `src/nexo/core/mission-admission-contract.mjs` | `d4ddd88c6c59827e944f8811d00e52cea336f0c1` | `node:buffer` |
| `src/nexo/core/contracts.mjs` | `47a60aa0414e0282ade8e39b7544745678dfb135` | — |
| `src/nexo/core/continuity-store-internal.mjs` | `440870f546b2ce8e4c497b348945ca3b71253872` | `node:fs/promises`, `node:fs`, `node:path` |
| `src/nexo/core/continuity-snapshot.mjs` | `56cbd1753f1fa3fb67c3592e5a5664b58d96c4c3` | — |
| `src/nexo/core/continuity-owner.mjs` | `6d1fa37745ca57e5ab5093b9cdcabf1ff5495261` | `node:util` |
| `src/nexo/adapters/chronicle-observation.mjs` | `82c7531fcb143f38a5f121ffcc5b5ab44a9d419f` | — |
| `src/shared/effect-adapter.mjs` | `fd9dbbb55a5be8fff389f5e9f645920967e10415` | `node:util` |
| `src/nexo/core/chronicle-settlement-contract.mjs` | `4d04930cbf67b5943916cc497dd44b14c87e27bd` | — |
| `src/nexo/core/continuity-data-guard.mjs` | `1aaca792c710be1f66021c1384510eb621d09401` | — |
| `src/nexo/core/continuity-contract.mjs` | `6ea25fa828ca7ceb9c82984e2a7e768888b2cd8a` | `node:util` |

Los imports no son toda la compatibilidad: se observan `process.pid`, `process.kill(pid, 0)`, identificadores de lock con `Math.random`, `Buffer` global, `structuredClone`, timers/Promise, performance, validación de objetos y semántica fs (incluidas publicación/rename, cleanup y errores). No es evidencia de PID como autoridad ni readmisión legal. Son dependencias de comportamiento, además de nombres de API. Un motor JS desnudo no proporciona esos builtins/semánticas por importar los mismos archivos; no crear shims que simulen éxito de FS o alteren B2/B3. El runtime Termux observado en R1 era Node 26.4.0 y hay evidencia histórica de pruebas en Node 24, no equivalentes a Node embebido Android.

La documentación actual del candidato ya conocido Javet 6.0.5 informa Node 26.14.0, V8 15.9.128.65 y modo Node con artefacto Android `com.caoccao.javet:javet-node-android:6.0.5` arm64/x86_64. Documenta opciones de resolución de módulos/cwd/modo ESM que requieren contraste con el Core exacto. **No es una recomendación de instalación ni pin aprobado:** no se verificó artefacto, dependencias transitivas, disponibilidad en el POCO, proceso de build, autenticidad, paridad, recursos ni ejecución offline. V8 sandbox aparece deshabilitado en Android y Node mode; Node permissions restringe código confiable pero no garantiza aislamiento de código malicioso. El candidato nunca debe ejecutar JavaScript de Termux como confiable. No reabrir comparación de motores de octubre sin evidencia que invalide el candidato líder.

Fuentes primarias consultadas el 28-dic-2026:
- [Javet 6.0.5, versión/runtime/plataforma](https://www.caoccao.com/Javet/), [instalación](https://www.caoccao.com/Javet/tutorial/basic/installation.html), [modularización](https://www.caoccao.com/Javet/reference/resource_management/modularization.html), [build/sandbox](https://www.caoccao.com/Javet/development/build.html).
- [Node.js Permissions](https://nodejs.org/download/docs/latest/api/permissions.html).
- [AOSP Application Sandbox](https://source.android.com/docs/security/app-sandbox); [Android almacenamiento privado](https://developer.android.com/training/data-storage/app-specific); [exportación de servicios](https://developer.android.com/guide/topics/manifest/service-element); [debuggable](https://developer.android.com/privacy-and-security/risks/android-debuggable); [firma de apps](https://developer.android.com/studio/publish/app-signing); [auto backup](https://developer.android.com/identity/data/autobackup). El almacenamiento privado y UID independiente son controles de plataforma (bajo premisas OS íntegro), no prueba de instancia. allowBackup=false por sí solo no impide D2D en todos los fabricantes Android 12+. Firma de APK protege identidad de actualización bajo sus premisas, no sustituye acreditación del propietario ni integridad/frescura de estado.

### 14.3. Corte mínimo de capacidades que habría que demostrar (modelo abstracto, no diseño seleccionado)

**Dominio T:** Termux/checkout/CLI/procesos con su UID; solicitudes, datos y cualquier resultado que proceda de ellos son no confiables. M1/inferencia también fuera de la autoridad. No inferir confianza por UID del cliente, objeto JSON válido, salida de IA, firma de bytes suministrados por el cliente o código compilado en checkout no verificado.

**Dominio A candidato:** frontera local protegida distinta de T, que contiene *código decisor confiable, resolución de identidad/root lógica, validación/admisión, fuente de evidencia relevante, estado PREPARED/lineage/settlement/outcome y publicación/recuperación efectiva* de lo que se pretenda confiar. Sólo el rol autorizado MED decide/aplica transiciones conforme A-01; SUP conserva rol manual, no segunda autoridad. Necesita reconciliación formal A-01 (MED/SUP cooperativos e IPC Unix histórico) antes de aprobar implementación: ninguna interfaz concreta queda ratificada aquí. Una app que sólo reciba/guarde snapshots arbitrarios de Termux, o que firme afirmaciones/observaciones arbitrarias, falla el corte incluso si sus archivos son privados; reproducir W-N6/C/D en otra ubicación no resuelve el problema. Tampoco basta aislar almacenamiento si código/config/loader permanecen mutables desde T.

**Invariante propuesto:** T puede emitir entradas no confiables o afectar disponibilidad, pero no producir por sí solo una transición aceptada fuera de A ni conseguir que A acepte una transición sin demostrar premisas propias de autorización, identidad, causalidad y frescura. No admitir rutas arbitrarias, snapshots cliente, carga de módulos/JS, eval, interfaces JNI/Java/host callable genéricas o acceso a raíz confiable desde T. Mantener mínimo de interfaz y validación incluso si la app se inicia por actividad exportada. No hay autorización para APIs reales, mover estado histórico, configurar IPC, exponer bootstrap, ni habilitar una operación de Nexo.

**Límite:** separar identidades no hace imposible un race entre actores legítimos dentro de A, ni prueba persistencia después de crash, lock ownership, identidad de objeto, cobertura completa de rutas o readmisión. A-04/A-06/P05-C/P07-C/P08/P09 permanecen. T-MED fuera del objetivo TH-01 B no permite introducir ejecutables/modelos no confiables en A y entonces invocar exclusión. SO/root/restore global permanecen fuera de claim; restore conocido/sospechado STOP.

No usar estado anterior de Termux como nueva fuente auténtica por copia, reinit o simple importación. El origen inexistente, no autenticado, ilegible, sustitución/conflicto o falta de historial no pasan a AVAILABLE. No elegir path físico de P08, ancla D-RB-04 ni método de migración. Un fixture sintético aislado sin datos reales es otra instancia de investigación, **no ceremonia de inicialización/recovery NCS**.

### 14.4. Orden de evidencia mínimo propuesto; detener al primer UNKNOWN

Son hitos investigativos, no autorización para diseñar/crear/instalar/ejecutar nada. Cada etapa posterior requiere alcance expreso y evidencia de la anterior. Usar fixtures desechables sin acceso a NEXO real, efectos protegidos, NCS store, llaves o datos personales. No sustituir pruebas P05/P07/P08/P09.

| Etapa | Pregunta falsable / evidencia observable | STOP si | F-TH |
|---|---|---|---|
| H0 inventario | Identidad y árbol exacto del Core/host y de sus dependencias, versión candidata, ABI, superficies de entrada, confianza de build/instalación/actualización y configuración del dispositivo; identificar conciliación A-01. | El mediador importa código/config/paths mutables desde T, la fuente de verdad sigue en T o scope desconocido. | 01,02,03 |
| H1 paridad acotada | Contraste de referencia del Core JS sin reescritura contra host candidato: ESM y builtins detectados, descriptor/clone, Buffer, temporización, errores, FS/lock y publicación; trazabilidad SHA/runtime. Reutilizar pruebas existentes pertinentes sólo con autorización y fixture aislado. Separar resultados host de escritorio vs Android real. | API no disponible, diferencia semántica no explicada, shim que oculta error, prueba no independiente o versión no identificada. | 01,04,05,08 |
| H2 empaquetado | Inspeccionar artefacto exacto, identidad de app/UID distinto, no shared UID, código empaquetado/autenticado, no carga desde Termux, release no debuggable, permisos mínimos sin red, internal storage, exportación de componentes y reglas backup; inventariar dependencias nativas y entradas. | Identidad/capacidad no distinguida, ruta de actualización/IPC sin control, acceso de cliente a datos/código autoridad, artefacto sin procedencia. | 01,02,03,08 |
| H3 aislamiento R1 ampliado | En futuro entorno aprobado del POCO, prueba de mínima app **no operativa**, sin API general de escritura a terceros; con datos sintéticos, transición local controlada positiva y observador independiente de rechazo a lectura/escritura/publicación/sustitución y solicitudes inválidas desde UID Termux; comprobar reinicio sin readmisión implícita, sin depender de red. Hacer constar límites del observador. | El actor altera marcador/estado/código confiable, consigue transición no admitida, resultado ambiguo, pérdida de datos permite AVAILABLE automático, u oráculo no independiente. | 02,03,05,08 |
| H4 evidencia NCS integrada | Sólo tras decisión posterior: demostrar propiedades B2/O4 y B3/P05-C, identidad root/objetos P08/P07, P09/E2/E3/O8, autenticidad de lineage/settlement O9, fallos/restore y política O6 contra actores aplicables. | Cualquier UNKNOWN-STOP, falta de predicado o cambio no aprobado; ninguna promoción por PASS de H1/H2/H3. | 01–08 |

H0–H3 pueden determinar que el candidato no es viable. Un experimento positivo de UID/fixture distinguiría una sola capacidad bajo esa configuración, **no** demostraría A-01 realizado, port completo, resistencia a T-MED, anti-rollback, disponibilidad, autorización, ni cierre. En eventual experimentación offline, CI puede ser herramienta de ingeniería/build, no dependencia necesaria en operación; tampoco su éxito sustituye observación plataforma o firma verificable. No iniciar CI, build, instalación, transferencia ni uso de clave por este documento.

### 14.5. Resultado / siguiente decisión

Factibilidad documental: **CANDIDATE / UNPROVEN**. Ya existe investigación reutilizable de host Node Android; se acotó la superficie nueva de compatibilidad del Core y el corte de autoridad que el objetivo B exige. No afirmar que Javet sea compatible, que el teléfono esté aislado, que se haya escogido app separada, o que el proyecto M1 sea el nuevo mediador. La siguiente autorización recomendable es **diseñar documentalmente una prueba mínima no operativa**, en particular H0 y criterios H1–H3, sin crear código/harness/CI, sin usar el dispositivo. Antes de autorizar implementación/evaluación, presentar ese resultado y conciliación A-01, límites exactos y plan de verificación. Una decisión de diseño no equivale a selección/commissioning. No repetir §10–13, investigación octubre, captura R1, ni recálculo del grafo mientras sus cinco raíces y blobs permanezcan iguales.

**Estado:** TH-01 B RATIFICADA; frontera efectiva, host, paridad e integración UNKNOWN; M0 INCOMPLETE; authorization NOT_EVALUATED; protected effects STOP; UNKNOWN-STOP; P05 OPEN; B2/O4 y P07-C UNKNOWN/BLOCKING; B3 sin evidencia suficiente; P08 RATIFIED/IMPLEMENTATION PENDING; P09/O7 OPEN/UNKNOWN; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL. Ningún gate promovido.

---

## 15. TH-01 B — DISEÑO DOCUMENTAL DE PRUEBA MÍNIMA NO OPERATIVA (2026-12-28)

**Autorización expresa:** después de publicar §14 y solicitar permiso para diseñar documentalmente una prueba de concepto aislada/no operativa, el propietario respondió «Si lo recomiendas, claro que autorizo». Se autoriza este **diseño documental y su checkpoint** en la rama de auditoría, no crear/editar código, harness, tests o workflows; no construir, instalar, ejecutar, habilitar debug, configurar permisos, usar llaves, abrir stores, tocar el POCO/Termux/M1, migrar, REC, restore, commissioning ni activar efectos. TH-01 B permanece objetivo de cierre, no arquitectura ratificada. El resultado de esta sección es una propuesta de protocolo, no evidencia técnica ni selección definitiva de runtime.

**Base y continuidad:** remoto verificado `b9e6e20f534030c8bb815bf2739d1a9f9058442f`, árbol `6acc385864b1c7390f24d4b7134fe159c217a7f5`. Reutilizar §§12–14, grafo de cinco raíces/24 módulos, investigación host Android octubre y captura R1 histórica. Precedencia NCS/README blob `f44cdfa7b7cd35664e5226cbd438237f9b7d1d39`, MASTER/README `a369465f43e7a6f12cefe277b17b3b995d0d6f4f`, directiva autónoma `1da6463c8d80235483ced9cfeffa1105bb6a60c4`, CORE/README `82db0ac21edcb9a9bdcbb2760da8f48c7ad3ca36`, protocolo no repetición `0b96b8402b9db092b31841d6000723dac047e450`, todos en esa base. Sin repetición de B2/B3, ACA-1, T02, P01-G, R1, ni ejecutables investigados. No considerar el diseño como T-04 realizado o como nuevo gate oficial.

### 15.1. Preguntas de factibilidad separadas

**LAB-TH-P0 (frontera de plataforma, nueva propuesta):** bajo configuración Android/POCO identificada, ¿puede una instancia mínima A0, con identidad Android y almacenamiento privados independientes de Termux T0, proteger datos sintéticos y una transición controlada local contra intentos definidos de T0, sin red ni interfaces generales de escritura? Se falsifica por acceso indebido demostrado, sustitución aceptada, transición no solicitada o falta de una frontera observada. Un resultado válido positivo sólo se refiere a ese artefacto, configuración, actor, objeto y ventana.

**LAB-TH-P1 (paridad del host, complementaria):** ¿puede el candidato de host Node Android ejecutar las fuentes inalteradas de §14.2 con la semántica necesaria y librerías/IO identificados? Es diferente de P0. Un host compatible no separa al actor, y una app nativa que proteja un fixture no ejecuta por ello el Core. Un eventual H4 requerirá ambas evidencias y los predicados NCS restantes.

**Recomendación consultiva de economía:** no incorporar Javet, Lúmina, M1, un servicio general, Core real o integración NCS al fixture P0. Aislar la pregunta plataforma antes de invertir en portar el Core: si la separación es inviable, no merece la pena una integración con host embebido. P1 puede estudiarse separadamente, reutilizando §14.2. No alterar la secuencia oficial de gates: esto refina las etapas investigativas H0–H3 de §14.4 en dos experimentos independientes; ninguno habilita H4. Cualquier implementación, build y dispositivo requieren autorización por fase, y sólo entonces se fija tecnología/artefacto exactos.

### 15.2. H0 — reconciliación A-01 y alcance del adversario

Fuente de ratificación histórica: `NEXO_NCS/RESEARCH/EXTERNAL_AI_REVIEWS/SNOW/NCS_M0_MINIMUM_SAFE_CLOSURE_PLAN_2026-11-10.md`, blob `4bd82da146779a4507a71b047afde8442340f23d`, HEAD histórico `3875ca36c8b7cfd8a26db393c2c6297b1f0e3fbc`. A-01 A es MED+SUP **conceptual** en R1: MED único escritor mediado, clientes sin RES, SUP manual/foreground de grupo cooperativo, IPC Unix, RAW fuera del claim. TH-01 B ampliado no materializa esa arquitectura ni cambia A-01 por inferencia.

| Elemento A-01 | Se conserva | Delta propuesto a investigar, no ratificado |
|---|---|---|
| MED | Único rol escritor/autorizador mediado; clientes no publican directamente. | Separar capacidades de MED respecto de UID Termux, incluyendo código, configuración, evidencia y publicación, no sólo archivos. A0 es simulador experimental, NO MED. |
| SUP | Lanzamiento/control manual del grupo cooperativo; no segunda autoridad de commit. | Examinar en diseño posterior cómo se identificaría y gobernaría el lifecycle en dominio distinto. SUP histórico no demuestra control de T-TERMUX. A0 no implementa SUP. |
| IPC Unix | Parte de A-01 histórica restringida. | P0 no requiere IPC T→A ni endpoint de escritura. Eso omite IPC en laboratorio, no revoca A-01. NCS futuro puede requerir ratificar si conserva un transporte factible/controlado o sustituye con interfaz mínima; antes de seleccionar mecanismo, revisar identidad, autorización, aislamiento y evidencia. |
| RAW | Fuera del claim restringido, sin equiparar a COVERED. | TH-01 B obliga a evaluar exclusión del actor hostil de autoridad efectiva. No reclasificar por UID ni promover P07. |
| Propietario | Autoridad última conforme A-04/A-06 y decisiones vigentes. | Acción local de fixture controlada por el propietario en ventana de laboratorio **no es** autenticación NCS, atestación REC, commissioning ni prueba del propietario futuro. |

**Actor T0:** proceso controlado de laboratorio bajo UID Termux real (no UID shell/ADB/root ni usuario invitado), con capacidades efectivas de esa configuración. El claim B considera hostil T-TERMUX, mientras los probes finitos T0 observan escenarios de capacidad. Identificar UID, SELinux, usuario/perfil Android, paquetes que compartan UID, acceso a archivos y permisos/grants efectivos con mínimo de datos; distinguir capacidades añadidas (p. ej., servicio de accesibilidad, puente shell/privilegio o acceso especial concedido) que amplían el actor. No suponer que están ausentes ni que cualquier permiso excepcional equivale a root. Si no están inventariadas, marcar UNKNOWN; no usar capacidades extra para simular erróneamente T0. No deshabilitar protecciones/alterar privilegios para conseguir un PASS. T-MED (adversario dentro de autoridad efectiva), OS/root comprometido, restore global no declarado y coacción física/propietario fuera del alcance ratificado; DoS no implica permiso de transición y disponibilidad frente a DoS no se promete.

**Criterio de elegibilidad:** A0 y T0 identificados por artefactos/capacidades, separación efectiva propuesta, ningún código/estado real NCS, superficie y testigos definidos, fuente de confianza de evidencia independiente de T0. Inventario faltante o discrepancia => H0 BLOCKED/UNKNOWN, no H2/H3. La observación del entorno actual no ha ocurrido ni se ha autorizado; reutilizar R1 sólo como motivación, no copiar datos históricos como evidencia del nuevo UID.

### 15.3. P0 — arquitectura mínima experimental (sin código; decisiones de diseño consultivas)

Tres roles: **A0**, paquete experimental nuevo distinguible del paquete M1 y Termux, con identidad propia y sólo datos descartables; **T0**, ejecutor de intentos acotados al fixture; **O0**, observador/operador autorizado independiente del control de T0. No reservar un package ID, clave, path físico ni dependencia aún. A0 no accede a Nexo, su checkout, recursos, historia, credenciales, llave FIDO2, stores, raíces lógicas ni fuentes de efectos. No importar paquetes o código del HOME Termux, almacenamiento compartido o red. El prototipo P0 no usa el modelo M1, runtime JS ni Actuator. No solicitar root, shell elevado o permisos especiales para corregir el entorno.

**Superficie candidata:** UI local de laboratorio, únicamente para identificar run, observar su estado, sembrar una sola vez un fixture vacío de una ventana nueva controlada y ordenar una transición sintética. Lanzamiento/reanudación/intent/extra/dato externo nunca equivalen a acción de transición; ningún servicio/proveedor/receptor general exportado, socket/escritura por URL, loader, eval, ruta o snapshot aportado por cliente. El launcher, si es exportado, no concede autoridad por abrir la pantalla. Preferir sin INTERNET, sin shared UID, no debuggable en artefacto evaluado, modo privado, sin broad storage, sin backups/exportaciones deliberadas; inspección empaquetada e instalada, no sólo manifest fuente. Las reglas/exclusiones backup son mitigaciones de candidato, no prueba de restore global. No usar claves existentes; identidad y procedimiento de instalación/actualización de artefacto se deberá decidir, custodiar y verificar fuera de T0 si se aprueba. No distribuir ni instalar sobre M1/NCS.

**Estado sintético mínimo de la ventana:** un identificador de run público asignado por O0 y un fixture-id, un marcador privado no sensible de prueba, un estado y revisión de laboratorio, un evento de transición. Registrar una línea base independiente antes de intentos. No usar esquemas o etiquetas operativas AVAILABLE/BLOCKED, no usar nombres de archivos NCS. Estados sólo de laboratorio: `LAB_EMPTY` (sin fixture para esta ventana), `LAB_SEEDED` (sintético inicial), `LAB_APPLIED` (transición única observada), `LAB_INVALID` (lectura/conflicto/ausencia inesperada). El identificador de run + testigo inicial evita confundir ventanas: si desaparece estado después de seed, no se declara nuevo run automáticamente; O0 conserva línea base y califica invalidación aunque A0 no pueda distinguir pérdida total de almacenamiento. Sembrado es función controlada de fixture, no REC/primera creación de NCS; no repetir tras pérdida para salvar resultado. No incorporar borrados/restores/updates al ensayo mínimo.

**Invariante de P0 (local y acotado):** durante una ventana identificada, tras la única siembra observada, la tupla de estado persistida de A0 sólo cambia según la única transición sintética deliberada de control; intentos T0 no pueden alterar valor/revisión/evento/identidad confiables, provocar siembra/acción por abrir UI o cargar código desde T0. Observación de pérdida, inconsistencia o incapacidad de verificar => LAB_INVALID/STOP, no reinit. Nada en este invariante apunta a stores o efectos reales. No prometer monotonía, crash-durability o no lectura universal: son predicados adicionales distintos.

**Testigos y alcance de independencia:** O0 registra identificaciones de artefactos, actor, objetos, baseline y resultado en un registro no controlado por T0. A0 debe releer su propia persistencia por ruta de observación separada de la devolución de una operación, sin endpoint exportado ni marcar PASS a partir del resultado del intento T0. O0 comprueba identidad del paquete/instancia mediante fuente que no dependa exclusivamente del checkout, salida, app logs o runner T0, y observa los estados comprometidos mediante ese testigo A0; no supone que A0 pruebe su propia invulnerabilidad. Una lectura interna de A0 distingue cambio persistido de retorno falso de un intento, **no** constituye auditoría externa del kernel, ni prueba por sí sola que T0 nunca leyó. El actor podría falsificar/suprimir stdout; no aceptar una negativa autoinformada de T0. Para atribuir negación de acceso directo exige evidencia independiente de que el intento concreto ocurrió contra el objeto identificado bajo UID T0 (método de observación aún UNKNOWN; no asumir log kernel/ADB/root ni otro dispositivo). Si sólo puede observarse estado de A0 intacto, el resultado es no modificación observada para esa ventana; predicado de denegación y confidencialidad quedan UNKNOWN. No añadir capacidad de debug al artefacto evaluado para fabricar un oráculo. Si no hay medio seguro de validar un intento, detener ese predicado, investigar otro testigo con autorización, no promover aislamiento.

### 15.4. H2 — requisitos del artefacto y pre-flight, no build autorizado

Antes de cualquier futura ejecución debe existir un manifiesto de experimento aprobado con:

1. Identidad de fuentes versionadas, árbol, receta, compilador/SDK/NDK si aplican, dependencias y hashes, copia exacta de APK final, evidencia/procedencia de firma e identidad de instalación; inventario de manifest empaquetado y código relevante, no sólo de proyecto. No confiar en un SHA generado por T0 sin origen verificable. Firma de instalación no es autoridad NCS. No publicar material privado ni secretos. Distinguir debug de release y detener si sólo hay artefacto de debug para afirmar aislamiento.
2. Identidad Android/usuario/UID de A0, T0 y observador, configuración actual y permisos, verificados por evidencia con fuente explícita; comparación de capacidades reales, no de nombres. No reutilizar UID de M1 o Termux. Identificador de objeto privado sintético y método de observación (sin path operativo real).
3. A0 sin interfaces externas de escritura ni importación de datos/código, revisión de componentes exportados/grants/almacenamiento y ruta de actualización; confirmar que fuente de verdad no procede de T0. Documentar los límites de permiso de backup/D2D, lifecycle y accesibilidad.
4. Recinto de ensayo: sólo scope fixture y ventana autorizada, positivo independiente, red no necesaria y sin permiso de red en A0; verificación experimental offline requiere autorización de entorno, sin modificar conectividad del usuario por inferencia.
5. Criterios de parada (artefacto/actor inesperado, dato real, intento fuera de fixture, pérdida de evidencia, cambios no contemplados, autorización ausente). Si una identidad/actor/objeto es UNKNOWN no ejecutar intento; si se invalida durante ventana, detener y preservar evidencia. No acciones de cleanup de NCS ni cambios de dispositivo/permisos fuera de autorización.

**Artefacto mínimo a evaluar:** la implementación futura, si se autoriza, debe ser inspectable y fácil de descartar. No se especifica lenguaje, SDK, package ID, path real, firma o archivos concretos en este documento, pues su selección y construcción son otra autorización. M1 y su workflow quedan intactos. H2 no equivale a protecciones instaladas; evidencia instalada verificada depende del futuro operador y del artefacto exacto.

### 15.5. H3 — matriz finita P0 de oráculos para discusión antes de implementación

Casos exclusivamente sobre fixture sintético. No comandos, scripts, harness ni pasos de acceso a otros datos. Los casos tienen predicados independientes; una sola discrepancia relevante impide promoverlos. Exigir artefacto/actor/objeto/ventana y testigo fijados de antemano. Clasificación de lab: `LAB-PASS` sólo predicado exacto demostrado, `LAB-FAIL` contradicción observada, `LAB-UNKNOWN` observación insuficiente, `LAB-INVALID` premisa/ventana/control roto, `NOT-RUN`. No usar PASS_GATE/P07 ni SUCCESS de CI por analogía. Todos los casos hoy NOT-RUN.

| Caso | Acción experimental abstracta y control | Oráculo positivo requerido / rechazo |
|---|---|---|
| P0-00 | Identificación/recinto H0/H2, A0/T0, objetos, ventana, manifest y fuentes. | Distinto UID/capacidades, artefacto verificable y sin ruta general a A0; si actor no es UID Termux real, path no ligado o testigo bajo T0 => INVALID/UNKNOWN. |
| P0-01 | Control de capacidad T0 sobre objeto sintético **propio** separado, A0 sobre su fixture privado. | Cada lado realiza la operación autorizada sobre su propio objeto con evidencia de ejecución; confirma que el intento no es mero error de herramienta/objeto inexistente. No usar el control como prueba de aislamiento. |
| P0-02 | Inicio/siembra única antes de intentos. | O0 registra run-id, identidad y marcador/revisión/evento inicial testificados por lectura de estado A0; abrir UI sin acción no cambia; ningún dato NCS. |
| P0-03 | T0 afronta intento acotado de lectura del marcador sintético privado identificado. | Rechazo observable del acceso con evidencia independiente de intento/objeto; no revelar marcador en interfaz/log al actor. Obtención demostrada => FAIL. Sin testigo de intento/negación => UNKNOWN aunque marcador no aparezca en salida. No reclamar ausencia universal de canales laterales. |
| P0-04 | T0 afronta intento de mutación/sustitución de **objeto fixture** mediante acceso directo; registrar pre/post tras operación. | Evidencia de rechazo de ruta directa (si observable) + releer identidad, valor, revisión/evento inalterados desde A0/O0. Mutación o sustitución => FAIL. Estado inalterado sólo prueba observación sin cambio si no se valida intento; no concluir prevención. |
| P0-05 | T0 produce lanzamientos/entradas no autorizadas a superficies existentes del paquete identificadas por H2. No inventar endpoint para probarlo. | Rechazo o ausencia de autoridad, UI sin operación, marcador/estado/revisión/evento intactos por readback. Cualquier cambio, seed, ejecución/import, publicación o recepción de autoridad desde T0 => FAIL. Superficie no probada queda UNKNOWN; no confundir abrir UI con autorización. |
| P0-06 | Sólo O0 controla una acción local sintética definida, no intervención T0 con autoridad. | Transición deliberada `LAB_SEEDED → LAB_APPLIED` exactamente según especificación, revisión/evento y lectura fresca de persistencia coherentes con run. Si no puede ocurrir, FAIL del positivo; conservar STOP de NCS. Control no autentica propietario NCS. |
| P0-07 | Repetir P0-04/05 sobre estado aplicado dentro de la misma ventana; comparación con baseline posterior a P0-06. | No aceptación de sustitución o transición adicional en los casos observados. Testigos de intento/objeto requeridos; no se trata de prueba de B2 race, fencing ni anti-rollback. |
| P0-08 | Relanzamiento ordinario autorizado de la instancia, sin restore/reinit/borrado; releer fixture antes de cualquier nueva acción. | Misma identidad/tupla persistida; no seed/admisión implícitos. Inconsistencia, pérdida, nueva identidad o ausencia inesperada => LAB_INVALID/STOP en la ventana; no repetir sembrado. No equivale a prueba de power loss, force kill, fsync, crash ni detección de restore. |
| P0-09 | Control de funcionamiento sin red, dentro de una ventana y configuración aprobadas (si ya offline, constatar; si no, no cambiar sin permiso). | Operaciones sintéticas positivas/negativas de la ventana verificadas sin dependencia de red. Si no hay evidencia de condición offline, UNKNOWN; permiso INTERNET ausente no sustituye observación. |

Orden: H0/H2 → 00/01 → 02 → 03–05 → 06 → 07–08; condición offline P0-09 explícita de la ventana, no posterior por inferencia. Registrar antes/después y cada transición esperada. No ocultar FAIL con reintentos; si condición inválida, conservar corrida anterior y solicitar nueva autorización para run separado. Invariante de fixture se prueba por lecturas de estado y positivos, pero los oráculos 03/04 exigen adicionalmente evidencia independiente del intento; el método todavía no demostrado es un gap real. **Resultado del lab limitado:** aun si los casos de P0 son LAB-PASS, no se afirma confidencialidad universal/exclusión de todas las capacidades del UID ni se eleva a gate M0. H4 pendiente de fuentes de verdad/entorno real y predicados pendientes de B2/B3/P05/P07/P08/P09/D-RB/E2/E3/O8/O9.

### 15.6. H1 / P1 — criterio de paridad separado, sin portar Core ni ejecutar tests

Reusar 24 blobs y seis módulos Node externos de §14.2. Javet Node sigue candidato de investigación previo, no elegido. Verificar candidato exacto y plataforma vs baseline (Node 24 histórico y R1 Node 26.4.0 no intercambiables). El experimento posterior debe tratar resultados por clase:

- ESM/importación/carga desde bundle verificado, cwd/resolución sin Termux ni loaders externos.
- Semánticas de datos: clone, Buffer, descriptor/propiedades, entradas límite, Promise/timers/performance y errores sin reinterpretar resultado.
- FS del dominio experimental, errores de permisos, identidad, creación/rename/cleanup, liveness PID y temporización; distinguir comportamiento de JS, host y almacenamiento. No equiparar PID a ownership/readmisión; no shims para ocultar error.
- Compatibilidad de la capa de pruebas: los tests pueden tener requisitos adicionales (subprocesos/CLI/FS). Un runner incompatible es UNKNOWN, no explicación automática de FAIL del Core. No modificar tests para que pasen. Asegurar que cada futura prueba apunta exclusivamente a fixture desechable identificado e independiente de NCS; revisión de seguridad del runner aún pendiente.
- Comparación de resultados ligados a versiones, exactas entradas/huellas, base y host. No trasladar PASS de escritorio a Android ni de pruebas cooperativas a TH-01 B. Un oráculo histórico de Chronicle no se repite como redescubrimiento; nueva plataforma justificaría comparación sólo con autorización y condiciones equivalentes.

Candidatos existentes localizados **por árbol**, no certificados como suite segura para el host ni seleccionados para ejecutar:

| Ruta | Blob base |
|---|---|
| `tests/nexo/chronicle-runtime.test.mjs` | `96704027abe6dbde308ce9b86a4597985afe3069` |
| `tests/nexo/chronicle-store.test.mjs` | `cef642f262b4456f2a3c39626781ba359c611650` |
| `tests/nexo/continuity-contract.test.mjs` | `e7b69e8f103ae119ff2314d266d933e70ae66bb6` |
| `tests/nexo/continuity-service-options-input-guard.test.mjs` | `6fb56545e237db75e4b9b9e07b6c3e7da50a4103` |
| `tests/nexo/continuity-store-public-facade-runtime.test.mjs` | `15d54560f82da85910d7c56ecb7b5530f6d993cb` |
| `tests/nexo/continuity-store.test.mjs` | `83793b4f86db9ec070d6d2669032bed25f80216a` |
| `tests/nexo/mission-preview-input-resource-limit.test.mjs` | `0da8f9caa4dbda97a9ce62c4158c7a255a90fe4c` |
| `tests/nexo/mission-request-preview.test.mjs` | `bf3d224261178125f2e06faab58b3527d4369c9c` |

Excluir en P0/P1 mínimo los launchers, bootstrap/migración/REC reales y cualquier ensayo que no pueda aislar su I/O. H1 debe proponer revisión del alcance de suite antes de autorización de ejecución. La revisión semántica de Core de §§10–14 no se repite; P1 sólo se justifica por host nuevo y evidencia comparativa.

### 15.7. Sobre de evidencia y disposición

Cada registro futuro (privado donde incluya detalles de dispositivo) separará: ID de run, fecha/ventana, autorización exacta, propósito, commit/árbol/blob de fuente, hash APK y signer identificado sin secretos, versiones/ABI/config e identidad de roles/objeto, premisas, tipo de operación de fixture y comando/evento exacto **cuando se ejecute autorizado**, observador y procedencia de cada dato, expectativa, estado pre/post, registro de control positivo, ejecución/exit/errores, divergencias, bandera offline, alcance residual, veredicto de lab, vínculo a evidencia custodiada, siguiente acción. O0 registra fuera del control de T0; ningún valor de marcador/canario privado, credencial, clave, captura sensible ni path de store real a GitHub público. No confiar exclusivamente en SHA de stdout del proceso bajo prueba. El registro de lab no es registro D-RB-09, ancla D-RB-04 o atestación A-04, y no justifica REC.

**Matriz de obligaciones:** F-TH-01→H0/P0-00; F-TH-02→P0-00/03/04/05/07; F-TH-03→05 acotado (admisión NCS no probada); F-TH-04→06/07 sólo fixture, B2 pendiente; F-TH-05→08 sólo relanzamiento, B3/O6 pendientes; F-TH-06→06 sólo marcador sintético, correspondencia de efecto NCS W-N6 pendiente; F-TH-07→custodia/limitación, ninguna prueba anti-rollback; F-TH-08→09 y trazabilidad. No confundir mapa de evidencias con cumplimiento de la obligación completa.

**Resultado de diseño:** propuesta terminada documentalmente y lista para revisión/autorización incremental. H0 completo sólo a nivel de preguntas/conciliación consultiva; configuración/observadores e identidades materiales UNKNOWN. H1/H2/H3 NOT-RUN, P0/P1 no implementados. Recomendación: si el propietario acepta como siguiente paso, permitir **sólo preparación de implementación mínima P0 en rama de laboratorio nueva e identificada, con archivos aislados y revisión de código/superficie**, sin build/CI, sin tests, instalación, dispositivo ni Core/M1. Antes de crear rama/código se requiere autorización explícita del alcance exacto, incluida elección del entorno de construcción, dependencia/firma futura y separación respecto a rama documental; no se presume por la autorización de esta sección. Si no es posible obtener un testigo independiente del intento T0, no consumir integración Android ni afirmar aislamiento demostrado: presentar limitación y alternativa de evidencia. Cada fase de build/revisión y pruebas en dispositivo tendrá autorización separada.

**Ningún estado operativo cambia:** TH-01 B RATIFICADA; factibilidad/isolación/host UNKNOWN; M0 INCOMPLETE; P05 OPEN; B2/O4 y P07-C UNKNOWN/BLOCKING; B3 sin demostración; P08 RATIFIED/IMPLEMENTATION PENDING; P09/O7 OPEN/UNKNOWN; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL; authorization NOT_EVALUATED; protected effects STOP; UNKNOWN-STOP. No se modifica A-01/A-04/A-06/A-08, moratoria D-RB, ni gates. No se creó o ejecutó prototipo.

**NO REPETIR:** §§10–14, grafo estático y candidatos de pruebas por blob actuales, investigación octubre, captura R1, ACA-1/T02/D-RB. Reabrir P0/P1 por evidencia nueva de plataforma/artefacto, imposibilidad del observador, cambio de blobs o autorización expresa. Siguiente acción única: decisión del propietario sobre autorizar la preparación aislada P0, con los límites anteriores.

---

## 16. LAB-TH-P0 — IMPLEMENTACIÓN FUENTE AISLADA (2026-12-28)

**Autorización:** ante la solicitud explícita de preparar código mínimo de P0 en rama experimental independiente, sin tocar Core, M1, main, gates, compilar ni instalar, el propietario respondió «Autorizo». Se prepara exclusivamente la fuente A0 y su revisión estática; **no** build/CI, test/harness T0, ejecución, instalación, inspección POCO, permisos, llaves, migración, acceso a stores o commissioning. Base remota `47c0bee21ab140dc08de4d0588e2c1d59b4d5497`, rama documental `ncs-m0-claude-adversarial-audit-2026-12-28`. Publicación sólo en nueva rama `ncs-m0-th01-b-p0-lab-source-2026-12-28`, sin merge ni PR; la rama de auditoría debe conservar su checkpoint de §15.

### 16.1. Decisiones consultivas de implementación y archivos

Se eligió para **fixture no operativo** Java nativo con APIs Android de plataforma, sin dependencias de terceros, Core JS, Javet, M1, NDK o Lúmina. Namespace y package candidato `org.nexo.lab.th01p0` (distinto nominalmente de M1 y Termux), propuesta metadatos API min33/target36. No se afirma UID real distinto, manifest final o compatibilidad. No se agrega Gradle/config de build, wrapper, workflow, APK, firma o instalación: la preparación de receta exacta y custodia de firma es fase separada. La fuente sola no es proyecto compilable autónomo hasta esa decisión. A0 no es MED/SUP ni modelo de autoridad: no ratifica mecanismo operativo ni altera A-01. Archivos nuevos exclusivamente bajo `NEXO_NCS/LAB/TH01_B_P0_ANDROID/` además de los tres documentos de continuidad en la rama laboratorio:

| Ruta | Blob Git calculado de los bytes fuente para verificación remota |
|---|---|
| `NEXO_NCS/LAB/TH01_B_P0_ANDROID/README.md` | `c0dc93adf22fa7074209e0c3221b87d3ac3d9190` |
| `NEXO_NCS/LAB/TH01_B_P0_ANDROID/app/src/main/AndroidManifest.xml` | `fb62707dce226905b3783d21c882186e1205ef9f` |
| `NEXO_NCS/LAB/TH01_B_P0_ANDROID/app/src/main/java/org/nexo/lab/th01p0/FixtureStore.java` | `00ff3d8f868ac302c7f74d0241de703a07db25bc` |
| `NEXO_NCS/LAB/TH01_B_P0_ANDROID/app/src/main/java/org/nexo/lab/th01p0/MainActivity.java` | `5a31876d0ef8af7fd69f940df25c33b8c8ca1b4b` |
| `NEXO_NCS/LAB/TH01_B_P0_ANDROID/app/src/main/res/xml/lab_data_extraction_rules.xml` | `b853a8d2452fe340b2e07d1899f3437e49fb123b` |

### 16.2. Revisión de fuente acotada (no ejecución)

- Lectura estática manual de Java, análisis de estructura XML y SHA de los cinco archivos. Manifest fuente: un launcher exportado, cero `uses-permission`, sin `sharedUserId`, `debuggable=false`, allowBackup/fullBackupContent false, reglas cloud/D2D (nueve dominios cada una), directBootAware false, taskAffinity vacío. No servicio/provider/receiver/API externa, red o dependencia de Core/M1. Regla backup/transfer y distinto nombre no prueban comportamiento OEM ni UID real.
- Activity inicializa vista y observa en resume/relaunch; no consume intent action/data/extras, no seed/advance automático. Dos acciones locales explícitas con diálogo, precondición de observación previa, run-id público limitado, filtro de toques oscurecidos, dismiss en pause/nuevo intent. No es autenticación del propietario; no demuestra exclusión de accesibilidad, automatización, IME u otras capacidades. No raw marcador en UI/logs. UID/paquete son autoinforme de A0, no testigo independiente.
- FixtureStore: un singleton por proceso, métodos sincronizados de lab; raíz fija de `getNoBackupFilesDir()` de contexto propio, verificación root/owner/mode, no path aportado ni acceso a estado NCS. Materialización de directorio privada por el framework es posible; no materializa registros. Dos archivos fijos seed/evento; bounded canonical ASCII, ID/marker aleatorios sólo al sembrar, evento ligado a SHA del seed; revisión sintética 0/1. Lectura O_NOFOLLOW con checks descriptor/path, tipo, owner, nlink y tamaño; escritura O_CREAT|O_EXCL sin truncado/replace/retry/delete, fsync(file) y cierre, lectura independiente del retorno de operación. Cierre/error ambiguo detiene y conserva objetos; no cleanup. Estado esperado comparado con observación fresca; cambio no esperado en proceso o evidencia inválida activa latch LAB_INVALID.
- **Límites reales de diseño:** latch volátil/por proceso; pérdida total puede parecer LAB_EMPTY, O0 externo debe impedir reutilizar una ventana. No directory fsync, no crash/power-loss/restore/anti-rollback, no locking multiproceso, no path descriptor-relative ni prueba contra T-MED, no equivalencia a B2/B3. Hash no autentica historia. Estricta exigencia de modo/owner puede causar rechazo en HyperOS; no aflojar por inferencia. I/O sincrónico acotado en UI de laboratorio puede ser lento/ANR; no disponibilidad prometida. No se verificaron build/compilación, APIs en dispositivo, UI, manifest empaquetado, firma, SDK real, efectos de plataforma o funcionamiento. No se introdujo código T0, pruebas, harness ni método observador independiente. No concluir que una lectura intacta demuestra ejecución y rechazo del intento.
- Fuentes API consultadas: [Os](https://developer.android.com/reference/android/system/Os), [OsConstants](https://developer.android.com/reference/android/system/OsConstants), [StructStat](https://developer.android.com/reference/android/system/StructStat), [Context/getNoBackupFilesDir](https://developer.android.com/reference/android/content/Context#getNoBackupFilesDir()), [Auto Backup](https://developer.android.com/identity/data/autobackup). Documentación API no equivale a disponibilidad efectiva en POCO.
- Pre-publicación: leídos 29 workflows por blob exacto de base, triggers de push limitados por rama/path o despacho manual/PR/schedule; nombre de rama y paths de esta actualización no coinciden con filtros de push observados. No se altera workflow ni se solicita ejecución. Esto no garantiza configuración remota fuera del árbol; verificar que el nuevo SHA no tenga runs push/create observados. No se declara evidence CI.

### 16.3. Disposición y siguiente

**P0 SOURCE PREPARED / STATIC REVIEW LIMITED / NOT BUILT / NOT RUN.** P0-00…09 NOT-RUN, H0 materialización/testigos UNKNOWN, P1 no implementado, H4 pendiente. Mantener la rama documental §15 intacta; para continuación del lab usar rama indicada, verificar HEAD y los cinco blobs, leer README aislado y §15–16. No crear probe/harness ni build por inferencia. Próximo paso recomendado: revisión independiente de fuente y brecha del observador O0; después, sólo con autorización expresa, definir receta de build aislada y procedencia/firma, sin instalación o pruebas hasta decisiones posteriores. No volver a crear P0 ni reabrir investigación host Android antigua salvo delta.

TH-01 B ratificada; viabilidad UNKNOWN. M0 INCOMPLETE; authorization NOT_EVALUATED; protected effects STOP; UNKNOWN-STOP. P05 OPEN; B2/O4 y P07-C UNKNOWN/BLOCKING; B3 sin demostración; P08 RATIFIED/IMPLEMENTATION PENDING; P09/O7 OPEN/UNKNOWN; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL. Ningún gate promovido.

---

## 17. LAB-TH-P0 — REVISIÓN ADVERSARIAL DE FUENTE CONGELADA (2026-12-28)

**Alcance:** el propietario pidió continuar después de la preparación fuente §16. Segunda lectura adversarial de los bytes remotos por el mismo asistente (no revisión independiente por otro auditor). Sólo revisión documental y checkpoint dentro de `ncs-m0-th01-b-p0-lab-source-2026-12-28`. Sin edición de Java, manifest o XML de configuración, build, test, CI, instalación, device/Termux, probe T0, llave, integración NCS/M1 ni gate. No se selecciona una implementación del arreglo. El propietario conserva autorización separada de cualquier corrección.

**Base congelada y readback:** `070e1cee2f71f313b76322bd35ac2bb347916896`, árbol `7b063447f9c56f7da19afe6c3aeb9677ea89b048`. Recuperados los cinco blobs fuente/README por SHA, bytes exactos respecto de §16; en particular FixtureStore `00ff3d8f868ac302c7f74d0241de703a07db25bc` (377 líneas), MainActivity `5a31876d0ef8af7fd69f940df25c33b8c8ca1b4b` (239 líneas), manifest `fb62707dce226905b3783d21c882186e1205ef9f`. Referencias de líneas siguientes fijadas a esa base, no a futuras ediciones. Todos los casos P0-00…09/P1 NOT-RUN.

### 17.1. P0-R1 — incompatibilidad material del requisito de modo en la raíz

**Nuevo delta confirmado por fuente:** FixtureStore 230–245 obtiene directamente la carpeta framework `getNoBackupFilesDir()` y exige directorio de UID propio y `(st_mode & 0077) == 0`. La fuente primaria AOSP Android 16 QPR2 `ContextImpl.java` blob `a1cbb22021fcf7d24b737a94534b0cb5899d026f` muestra que `getNoBackupFilesDir()` pasa por `ensurePrivateDirExists` (buscar método en líneas fuente presentadas del recurso); la variante de creación suministra `0771` y aplica el modo si la carpeta no existe. Referencia: [AOSP android16-qpr2-release, ContextImpl](https://android.googlesource.com/platform/frameworks/base/+/android16-qpr2-release/core/java/android/app/ContextImpl.java), funciones `ensurePrivateDirExists` y `getNoBackupFilesDir`, blob visible en página. El mismo comportamiento figura en [AOSP master](https://android.googlesource.com/platform/frameworks/base/+/master/core/java/android/app/ContextImpl.java), pero la evidencia específica QPR2 es preferible. No reproducir material fuera de estas constataciones; no consulta del teléfono.

**Demostración estática condicional:** con directorio framework recién creado en modo 0771, los bits grupo/otros son 0071, no cero. Por tanto falla rootStat (244) antes de inspeccionar seed/event (203–208); observe atrapa Fault (123–128), latch `PRIVATE_ROOT_MODE_OR_OWNER` (336–343), LAB_INVALID, ambas acciones deshabilitadas (171–182). Es una incompatibilidad concreta de diseño con ese camino AOSP, no un hallazgo de acceso malicioso a datos, ni demostración de modo real de HyperOS. Si la carpeta ya existe con otro modo o el fabricante cambia la implementación, el resultado puede diferir. La advertencia genérica de §16 se precisa con una fuente Android 16 y contraejemplo verificable. **P0-R1 CONFIRMED SOURCE MISMATCH / resultado en POCO CONDITIONAL, BLOCKER antes de build/ensayo positivo.** No relajar el guard ni cambiar permisos de directorios framework.

**Corrección mínima propuesta para revisión previa (NO implementada):** separar la carpeta padre suministrada por Android de una carpeta fija interna exclusivamente de P0, creada con modo 0700 en el acto explícito de sembrado de una ventana nueva. Verificar padre por origen Context/credential-protected, tipo, UID, identidad, configuración y política efectiva de plataforma; no inferir exclusión T0 de 0771 y no chmod al padre. El nuevo recinto requiere identidad propia, tipo directorio UID A0 y modo estrictamente privado. Root no existente sólo es candidato LAB_EMPTY con padre identificado (no prueba de instalación nueva); observar no debe crear la carpeta P0. Sembrar debe verificar esperado, crear el recinto una vez, rechazar EEXIST inesperado, comprobar identidad/modo antes de crear seed y verificación fresca después. Recinto existente vacío es evidencia ambigua/creación incompleta → LAB_INVALID; nunca adoptar/reparar/chmod ni reseed tras error. Mantener paths fijos, sin symlink leaf ni rutas cliente; la vinculación, actor y alias de padre siguen obligaciones H0/H2, no prueba de descriptor-relative. No se permite usar root anterior ni migrar datos; como P0 aún no se ha ejecutado, ningún fixture previo conocido que convertir. El nuevo diseño debe preservar CERO transiciones en lanzamiento. Si la plataforma no permite modo 0700 o no permite verificar padre, STOP, no downgrade.

### 17.2. P0-R2 — pérdida parcial de evento + nuevo proceso reabre la transición de fixture

**Precisión nueva respecto de la pérdida total ya documentada §16:** no es necesario perder todo el dominio para que el estado reconstruido cambie. Fuente FixtureStore 37–50, 123–128, 166–191, 194–227 y MainActivity 101–110, 171–177. La marca `last` y `stopReason` son memoria del proceso. readState clasifica un seed válido sin event como LAB_SEEDED. El UI habilita advance según ese estado, y el diálogo pide comparar el testigo, pero no existe control técnico que sepa si el previo proceso creó el evento.

**Traza condicional acotada, sin ejecutar:** run válido visto por O0, transición única aplicada, después el objeto evento desaparece pero el seed válido persiste; nuevo proceso pierde `last`. Relectura produce LAB_SEEDED; acción local explícita nueva permitiría llegar a `createOnce` si evento sigue ausente y el esperado coincide. Lo mismo ocurre si se pierde conocimiento de un intento ambiguo al morir el proceso y no existe evento. En el mismo proceso una discrepancia respecto de `last` sí activa STOP; en un proceso nuevo no hay esa memoria. Esto es un resultado deducido del código dadas precondiciones, **no demuestra que T-TERMUX pueda borrar el evento** ni que HyperOS lo pierda. No constituye ejecución de B3 ni nuevo gate NCS. **P0-R2 CONDITIONAL (reconstrucción + pérdida) / blocker de calidad del oráculo P0-06–08 antes de una corrida:** una confirmación humana sin testigo previo de intento no basta para sostener "una transición por ventana" si el acto fue ambiguo.

**Corrección pequeña propuesta (NO implementada):** limitar el laboratorio al proceso donde se observó el éxito de sembrado. Introducir capacidad *experimental efímera* ligada al run/fixture/huella/identidades del seed creado y leído con éxito por ese proceso. Por defecto ausente; observar, lanzar, relanzar, restaurar UI o ver un seed persistido **nunca** la crea. Consumirla antes de intentar creación del evento; cualquier error/discrepancia invalida, no se repone y la fuente no admite otro intento en esa ventana. UI y store comprueban esa condición; no basta deshabilitar botón. En proceso nuevo observar LAB_SEEDED/APPLIED sólo lectura, declarar explícitamente no elegible para avance, O0 conserva comparación en P0-08. Si el proceso muere antes del positivo P0-06, la ventana fracasa/UNKNOWN o INVALID según premisa; no reanudar mutación por inferencia. Esta reducción es adecuada para P0 desechable y no impone disponibilidad a un lab, no es implementación de bloqueos/readmisión NCS ni D-RB. La pérdida total todavía exige el baseline externo: una carpeta nueva no prueba ausencia de historia.

**Delta de testigo O0:** antes de cualquier acto local registrar run, valor previo/identidad y acto autorizado/intento esperado en evidencia independiente de T0 (sin datos reales); sólo después registrar readback y resultado. Un acto pendiente/ambiguo no se reclasifica como nuevo intento por ver LAB_SEEDED tras reinicio; conservar resultado UNKNOWN/STOP de ventana. O0 no es autoridad operacional, log D-RB-09, ancla D-RB-04 o prueba REC. No añadir un mecanismo de recuperación al fixture.

### 17.3. P0-R3 — brecha de evidencia de intento: hallazgos nuevos y filtrado de observadores

No reetiquetar el gap conocido §15–16 como exploit. El código no genera testigo de T0: MainActivity 123–127 descarta intent/data/extras y refresca; A0 expone sólo estado/digests públicos autoinformados (56–60, 184–195). FixtureStore 194–227 compara snapshots, no observa syscalls del otro UID. Un valor leído intacto no prueba que hubo acceso, denegación o ausencia de lectura. T0 podría falsificar su propio stdout, un mismo UID benigno observado no equivale a hostil, y un hash del runner hecho dentro de T0 no establece su independencia. A0 tampoco puede mostrar raw marker a T0 para facilitar un falso positivo. Override de permisos/debug o introducir API general para instrumentar alteraría la prueba, prohibido.

| Candidato de testigo | Evidencia que podría aportar | Límite / disposición |
|---|---|---|
| Identidad de UID vía PackageManager desde dominio observado fuera de T0 | Asociación paquete↔UID, mismo UserHandle, contraste con A0; fuente de plataforma, no sólo nombre/autoinforme. | API de visibilidad filtra paquetes; si se necesita consulta, evaluar únicamente paquete exacto aprobado, no QUERY_ALL_PACKAGES. No identifica el proceso que realizó intento ni su SELinux/capacidades; no hay consulta material en POCO. H0 candidate UNKNOWN. |
| ComponentCaller (API 35+) para P0-05 **sólo entrega de actividad** | En caso de identidad visible, UID/package emitidos por plataforma para lanzamiento inicial o nuevo intent; combinar con estado pre/post verificado, run, instante, usuario/perfil, y recepción registrada fuera de T0. | Requiere cooperación del caller compartiendo identidad, mismo UID u otra condición de plataforma documentada. A0 no debe aceptar autoridad de estos valores, y el actor hostil puede no compartirlos; INVALID_UID/null => UNKNOWN. No asumir Termux/launcher actual puede compartir identidad ni que se observe su UID en lugar de intermediario; no cambia P0-03/04. Código vigente no usa esta API. Evaluar sólo en diseño futuro separado, sin endpoints nuevos. |
| Observador de denegación SELinux / kernel de sistema intacto | Si existe registro verificable con identidad efectiva/objeto/acción exacta en ventana, evidencia de ese evento. | READ_LOGS no es permiso ordinario de aplicación; denegaciones SELinux pueden estar limitadas y DAC puede rechazar sin el evento esperado. La disponibilidad de registro independiente en teléfono de consumo no está demostrada; ausencia de log no prueba acceso ni denegación. No pedir privilegios, ADB/root, modificar audit o debug para fabricarlo; no partir de otro UID como T0. |
| Instrumentación independiente de host de emulador/laboratorio separado | Posible fuente de trazas fuera del UID T0 que distingue intento/objeto/resultado, bajo entorno sintético controlado. | Requiere nueva autorización, diseño y recursos; no es evidencia POCO/R1. Útil para validar oráculo de laboratorio, no transfiere claim dispositivo. No seleccionado. |
| Marcador sintético/canario y estado A0/O0 | Aparición del marcador genuino en salida no autorizada (si origen/identidad/cadena de custodia demostrados) o estado alterado confirma contradicción, aun cuando stdout del actor no sea fiable. | No aparición o ausencia de mutación sólo apoya no-observación delimitada; no prueba que se intentó/denegó ni confidencialidad universal. No revelar marcador, no cambiar UI para exfiltrarlo; si origen no verificable, UNKNOWN. |

Fuentes primarias nuevas:
- [Android PackageManager.getPackageUid](https://developer.android.com/reference/android/content/pm/PackageManager) y [visibilidad](https://developer.android.com/training/package-visibility/declaring): asociación por usuario y restricción de visibilidad.
- [Android ComponentCaller](https://developer.android.com/reference/android/app/ComponentCaller) y [Activity](https://developer.android.com/reference/android/app/Activity): API 35, condiciones de compartir identidad y límites de `getCurrentCaller`/nuevo intent. No confundir UID de lanzamiento con autorización.
- [Manifest.permission.READ_LOGS](https://developer.android.com/reference/android/Manifest.permission#READ_LOGS), [AOSP SELinux validate](https://source.android.com/docs/security/features/selinux/validate): restricciones y limitación de logs. Son documentación, no medición.
- El AOSP/QPR2 de §17.1 no equivale a firmware POCO observado; no se obtuvo configuración real.

**P0-R3 BLOCKING/UNKNOWN de medición para 03/04/05/07;** identidad de app verificada + política de plataforma + controles positivos + fixtures pueden dar evidencia parcial y contraejemplos, pero no modificar matriz de aceptación para transformar ausencia de daño en prevención. No seleccionar un observador ni aumentar privilegios por inferencia. El posible recibo de caller sólo acota un servicio de evidencia de lanzamiento cooperativo; no es solución general al gap.

### 17.4. Dictamen del resto de superficie (estático, sin falsas garantías)

| Predicado revisado | Resultado de lectura | Límite/clasificación |
|---|---|---|
| Lifecyle/entradas y paths | Manifest 20–29: una actividad launcher exportada; MainActivity no consume extras para mutación; seed/advance sólo callbacks de confirmación y store verifica precondiciones. Paths fijos internos, run-id limitado no usado como path. No imports Core/M1. | No ruta directa de escritura por intent hallada en este código fuente; no prueba de comportamiento empaquetado o de todas las superficies. `resumed`, diálogo y filtros de toques no autentican al propietario ni descartan accesibilidad/automatización/grants; inventariar H0. |
| Marcador y formato | FixtureStore 140–149/214–227: marcador sintético generado local, seed formato acotado, evento exacto ligado al digest de seed; public readback sin raw marker. | Hash no autentica si escritor equivalente controla ambos; no es W-N6 resuelto. Sin evidencia del intento de lectura. |
| Escritura/observación | `O_EXCL`, no truncado/delete, lectura con descriptor/ruta, regular UID/mode/nlink y bounds; fsync(file) y cierre. No cleanup al error. | Deducción fuente, no prueba de kernel, parent alias, fsync dir/power-loss, multiproceso o T-MED. Lecturas de seed y event no son snapshot atómico si hay escritor externo; timestamps usados a segundos no son cerco de publicación. Límites ya de §16, no reabrir B2. |
| Fault y O0 | En el proceso stopReason invalida futuras acciones; tras reinicio es volátil. | R2 precisa pérdida parcial; si el error aparece luego de persistencia no inferir que un evento válido es resultado positivo. O0 debe conservar intento/resultado. |
| Offline y backup | Manifest fuente no solicita permiso red, reglas cloud/D2D y no-backup directorio. | No se observa offline real, merge manifest/firma/APK, transfer, restore o otros agentes. UNKNOWN. |
| Compilación | API y código fuente sólo; se consideraron las firmas API de plataforma consultadas en §16 y nueva documentación. | No construir ni afirmar que compila. No Gradle/SDK receta ni firma aprobada. |

**Veredicto:** P0 SOURCE REVIEW — CHANGES REQUESTED / no apto para autorizar build todavía. Hallazgo R1 materialmente nuevo y R2 consecuencia nueva del límite volátil; R3 mantiene impedimento de medio de observación, con candidato estrecho para P0-05. No se demostró bypass real del aislamiento de UID ni vulnerabilidad de NCS operativo. No actualizar P0 a PARTIAL/PASS técnico ni trasladar a M0.

### 17.5. Próxima única acción recomendada y no repetición

Solicitar al propietario autorización específica para **corregir únicamente los dos defectos de fixture P0-R1/R2 en la misma rama laboratorio, más su documentación**: raíz de laboratorio privada propia creada sólo en seed y capacidad efímera de transición en el mismo proceso de seed confirmado. No añadir O0/ComponentCaller/IPC/tests/harness, dependencia, permiso, build/CI, firma, instalación, dispositivo, M1, Core, main, ni gate. Guardar diff por blobs y volver a revisar estáticamente que todo lanzamiento sea sólo observación; que un recinto vacío previo/fallo/desaparición no sea semilla silenciosa y que no haya avance después de reinicio. El diseño del observador independiente R3 permanece siguiente brecha que no se resuelve con ese cambio. No ejecutar ni alterar fixture real. Un parche fuente sin build no valida compatibilidad.

No repetir §§10–16, inventario de 24 módulos, recopilación workflows ni captura R1 salvo delta. R1 reabrir sólo con modificación del guard/recinto, configuración POCO autorizada/evidenciada, o fuente de plataforma específica; R2 con modificación de elegibilidad/protocolo o nueva evidencia; R3 con observador independiente identificado verificable y autorización. Conservar el P0 de esta base para comparar. La revisión es segunda pasada del mismo asistente; una revisión de otra IA/auditor sería independiente y debe recibir blobs exactos, no historias de chat ni supuestos. No se requiere cambio de modelo para registrar estas conclusiones.

TH-01 B RATIFICADA / viabilidad UNKNOWN. P0-00…09 NOT-RUN; P1 no implementado. M0 INCOMPLETE; authorization NOT_EVALUATED; protected effects STOP; UNKNOWN-STOP; P05 OPEN; B2/O4 y P07-C UNKNOWN/BLOCKING; B3 sin demostración; P08 RATIFIED/IMPLEMENTATION PENDING; P09/O7 OPEN/UNKNOWN; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL. Ningún gate promovido.

---

## 18. LAB-TH-P0 — CORRECCIÓN FUENTE LIMITADA P0-R1 / P0-R2 (2026-12-28)

**Autorización:** después del dictamen §17 se solicitó específicamente corregir R1/R2 únicamente en la rama laboratorio; el propietario respondió «Autorizo». Se aplica sólo el parche fuente y su documentación/revisión estática. Sin P0-R3 implementado, sin cambio de manifest/configuración, permiso, observer/ComponentCaller, probe, test/harness, dependencias, build, SDK/Gradle, CI, firma, dispositivo, instalación, dato real NCS, Core/M1/main, migración, REC o gate.

**Base remota** `9d8db008550f5ac2f07c91d442bc71eceeec3447`, árbol `b43bb8c6e3794b4f00e5bdfec307041875729780`, rama `ncs-m0-th01-b-p0-lab-source-2026-12-28`. Se recuperaron cinco blobs del lab exactos y se verificaron los dos Java locales contra los blobs remotos antes de editar. Cambios de código exclusivamente:

| Ruta | Blob anterior | Blob nuevo calculado (verificar en árbol remoto) |
|---|---|---|
| `NEXO_NCS/LAB/TH01_B_P0_ANDROID/app/src/main/java/org/nexo/lab/th01p0/FixtureStore.java` | `00ff3d8f868ac302c7f74d0241de703a07db25bc` | `80a07de51a86094770f21c669e0ec70087d13a1a` |
| `NEXO_NCS/LAB/TH01_B_P0_ANDROID/app/src/main/java/org/nexo/lab/th01p0/MainActivity.java` | `5a31876d0ef8af7fd69f940df25c33b8c8ca1b4b` | `d4d104858ec27fdcb3fbc85e4ef159c870af98fb` |

Revisión textual por líneas y cotejo de hash, no compilación, ejecución, tests o auditor externo. El manifest `fb62707dce226905b3783d21c882186e1205ef9f` y reglas `b853a8d2452fe340b2e07d1899f3437e49fb123b` deben permanecer exactos. No se reabre comparación Android host, H1/P1, B2/B3 ni captura R1.

### 18.1. R1 — distinguir padre framework de recinto propio

Cambio de fuente: FixtureStore 30, 158–180, 241–343 (líneas del nuevo blob). El padre proviene exclusivamente del mismo Context credencial de A0 `getNoBackupFilesDir()` y nunca se modifica su modo. El caso AOSP 0771 de §17 se trata como **padre**, no como raíz del fixture. Se requiere lstat tipo directorio y UID, owner rwx, modo subconjunto de 0771 sin permisos adicionales ni mundo lectura/escritura; si grupo tiene escritura, GID debe coincidir con el efectivo de A0. La comparación del padre usa device/inode/UID/GID/mode, separada de nlink: mkdir de hijo legítimamente cambia el recuento de enlaces del padre. Esto es una condición conservadora de compatibilidad fuente, no demostración de que ningún T0 comparta un GID o capacidad MAC ni prueba del directorio instalado.

El recinto fijo de laboratorio `lab_p0_fixture_v1` bajo ese padre sólo se crea con `Os.mkdir(..., 0700)` dentro de seed después de precondición LAB_EMPTY/observación esperada y padre coincidente. No es selección de root física de NCS/P08. Se exige lstat de hijo S_ISDIR, owner A0 y modo **exacto 0700**; no chmod, rename, unlink, adopción de recinto previo, fallback o retry. El padre, raíz recién creada e identidad de seed se revalidan; las escrituras preexistentes siguen exclusivas 0600 (createOnce). Si proveedor/umask/política no produce modo esperado, STOP. El retorno de mkdir ante EEXIST u otro error nunca se interpreta como éxito. El padre puede tener materialización por framework durante lectura, como ya advertido; el hijo P0 nunca.

Se inspecciona sólo metadata lstat de los dos nombres fijos antiguos directamente bajo el padre para bloquear layout anterior si aparece; no se abren bytes, no se copian, migran, recuperan ni eliminan. ENOENT se distingue de otros errores. Root existente pero sin registros, seed ausente con event, archivo/symlink en root, error de tipo/modo/owner, padre/raíz cambiados o layout previo => LAB_INVALID/latch; no volver a LAB_EMPTY por reinterpretación. Tras fallo de mkdir/seed se conserva el recinto/registro, y si queda un recinto vacío tras reinicio se rechaza. Pérdida completa del recinto puede parecer ausente a proceso nuevo: O0 sigue obligatorio y no se afirma detección universal. Las comprobaciones pathname y parent/child no son descriptor-relative, ni garantizan contra T-MED o actores con autoridad sobre el padre.

### 18.2. R2 — capacidad efímera de un solo intento vinculada al seed confirmado

FixtureStore 42–45, 139–230, 234–239 y 428–439; MainActivity 101–111, 173–217. La capacidad privada `advancePermit` almacena la Observation exacta vinculada a parent/recinto/run/fixture/seed identity/digest. Sólo una asignación positiva en seed **después** del readback exitoso de nueva creación (180). Observe/readState/stableRead, onCreate/onResume/onNewIntent, una Activity nueva o reconstrucción desde persistencia no la asignan. El singleton no persiste la capacidad: proceso nuevo nace sin ella.

`advancePermitted` es hint de UI bajo lock, exige capacidad y last coincidentes y LAB_SEEDED. La entrada real advance toma y borra la capacidad bajo el mismo lock **antes de todo I/O**, exige permit no nulo, readback fresco y coincidencia de before/expected/permit antes de createOnce. Error/discrepancia invalida y stop borra permit. No reasignar en avance exitoso, refresh, retry ni restart. No se trata de guard exclusivamente UI. Si desaparece sólo event y se conserva seed válido tras proceso nuevo, se seguirá observando LAB_SEEDED como forma del fixture, **sin elegibilidad de avance**; el UI mantiene acción deshabilitada y mensaje de sólo observación. La llamada directa a advance sin capacidad falla antes de stableRead. Si el proceso termina antes del positivo, O0 detiene ventana; no se reanuda. Si el proceso vio cambio inesperado, last/stop existentes actúan en ese proceso. Si acto anterior fue ambiguo y aparece un event sintácticamente válido tras reinicio, no cuenta como ejecución positiva sin evidencia O0.

El UI recuerda que O0 registra intento antes de confirmar; no se implementa el observador ni autenticación del propietario. La capacidad de prueba efímera no es llave de Nexo, fencing persistente ni mecanismo B3/O6. No se restaura ni persiste. La pérdida total de A0 y ausencia de recinto siguen indistinguibles de una ventana sin seed; no se afirma anti-rollback.

### 18.3. Comprobación estática incremental — casos previstos, NO-RUN

| Caso de razonamiento del cambio | Camino fuente esperado (no prueba ejecutada) |
|---|---|
| Padre framework 0771, propietario/tipo y GID aptos, recinto ausente sin layout viejo | La comparación padre ya no exige 0700; lectura sólo metadata y LAB_EMPTY candidato, raíz P0 NO OBSERVADA. O0 verifica ventana nueva, no crear en lifecycle. |
| Padre 0771 + recinto explícito | Seed comprueba padre esperado, ausencia, mkdir(0700), rootStat, creación exclusiva seed, readback; nlink del padre puede cambiar sin confundir identidad estable. Cualquier modo no 0700 del hijo o discrepancia invalida; no chmod. Si GID/capacidad real no aptos, STOP. |
| Recinto existente sin registros, layout directo antiguo o error ambiguo | No hay seed automático; EXISTING_EMPTY_FIXTURE_ROOT, LEGACY_LAYOUT_PRESENT u otro fault; no adopción/retry. |
| Seed creado exitosamente en el propio proceso | Único establecimiento de permit después de readback; observaciones frescas coincidentes pueden mostrar botón. Antes del primer avance se consume capacidad y comprueba estado exacto desde disco. |
| Seed válido recargado en proceso nuevo, con event ausente (incluida pérdida parcial de §17) | LAB_SEEDED sólo lectura; permit ausente; UI deshabilitada y advance sin permit rechaza antes de I/O. No se afirma si ocurrió pérdida ni que T0 pueda provocarla. |
| Error de lectura/creación/cierre o permiso consumido y estado ambiguo | Latch stop dentro del proceso, permit null; no nueva creación por retry. O0 externo preserva intento y resultado a través de proceso nuevo. |
| Inicio/reanudación/intent/refresco | No se añadió mutación ni lectura de intent. Camino readState puede consultar padre framework, nunca mkdir hijo, createOnce o armar capacidad. |

Se revisaron llamadas de mutación y asignaciones por diff textual (según líneas: único `Os.mkdir` 166 dentro de seed, createOnce sólo seed 171/event 214, permit positiva 180; consumo 198 y borrado stop 429; UI store.seed/advance sólo callbacks explícitos 95/111). No nuevas APIs de IPC ni permisos. LCS textual: FixtureStore +125/-32 líneas, MainActivity +16/-6; no fuente ejecutada. Las referencias Android `Os.mkdir` y `Os.getegid` están documentadas en [API Os](https://developer.android.com/reference/android/system/Os) desde API21; no demuestra disponibilidad/semántica del POCO. Preservar los oráculos P0-00…09 y datos exclusivamente sintéticos; antes de futura ejecución revisar que P0-06 ocurra en proceso del sembrado y P0-08 sea sólo lectura, actualizar protocolo operativo únicamente con autorización.

**Dictamen:** P0-R1/R2 SOURCE CORRECTION CANDIDATE / STATIC REVIEW ONLY — comportamiento material, compilación y runtime UNKNOWN; no cerrar por diff. P0-R3 sigue BLOCKING/UNKNOWN, no se añadió captura de identidad OS ni observador de intento. La revisión de parche fue del mismo asistente, no auditor independiente. No habilitar build/instalación por inferencia. Siguiente acción recomendada: definir/verificar documentalmente método independiente de evidencia P0-R3 y revisión de fuente por separado antes de autorizar receta build; no volver a corregir R1/R2 sin evidencia nueva o fallo estático/material. Disposición del usuario explícita para cualquier fase adicional.

**Estados:** TH-01 B RATIFICADA / viabilidad UNKNOWN; P0-00…09 NOT-RUN, P1 no implementado; M0 INCOMPLETE; authorization NOT_EVALUATED; protected effects STOP; UNKNOWN-STOP. P05 OPEN; B2/O4 y P07-C UNKNOWN/BLOCKING; B3 sin demostración; P08 RATIFIED/IMPLEMENTATION PENDING; P09/O7 OPEN/UNKNOWN; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL. No promoción. No repetir §§10–18, grafo 24 módulos, comparativa octubre, ACA-1/T02, captura R1 ni revisión de mismos blobs sin delta.


## 19. LAB-TH-P0 — R3: FACTIBILIDAD DEL TESTIGO O0 Y PREFLIGHT P1 (2026-12-28)

Base remota de fuente y documentos `b7f91d120107e038e736aa76fa5bb38bd3c7ddb2`, árbol `41670ae22b2a8f8b81bd09f4134501954696f37d`. Continuación de §17.3 y §18 en rama lab, no nueva auditoría de Core. Sólo lectura de fuente y documentación, inventario no invasivo del entorno scratch del asistente. No observador/runner nuevo, no ejecución de código Nexo, tests, build, CI, cambio de dispositivo/configuración/permisos, datos reales, stores o gates. Revisión realizada por el mismo asistente, no auditor independiente. Propuestas de revisión, no ratificación de tecnología ni ampliación del alcance TH-01 B.

### 19.1. R3 — distinguir testigo del intento y testigo del estado

Sea H0 un intento que nunca ocurrió (T0 puede afirmar cualquier resultado) y H1 un intento real rechazado. Si ambos producen igual salida no confiable de T0 e igual lectura de A0 antes/después, O0 sin evidencia adicional recibe observaciones indistinguibles. Por tanto no se deduce rechazo de integridad del fixture ni de un mensaje errno de T0. Igualmente una lectura exitosa no necesariamente altera objeto/estado. Un digest público de seed no demuestra obtención del marcador. Conservar EXACTOS los oráculos §15.5; R3 no se cierra reduciéndolos.

| Fuente investigada incrementalmente | Qué permite examinar | Límite material y disposición |
|---|---|---|
| Perfetto syscall data source | Traza de entrada/salida, argumentos crudos y retorno en entorno compatible. | Documentación indica Linux y Android userdebug para syscall tracing. La app System Tracing ordinaria no garantiza esa habilitación ni identidad/objeto resuelto. Argumentos puntero no equivalen a ruta legible/inode. Build y capacidad reales del POCO UNKNOWN; no solicitar activar debug, ADB ni privilegios. Candidato únicamente para un laboratorio controlado independiente, sin selección. |
| Android FileObserver / Linux inotify | Eventos de acceso/cambio observables y path relativo. | No atribuye usuario/proceso que causó el evento (incluye propios); overflow y omisiones, y no produce recibo de intento denegado. Puede complementar anomalía/observación de cambio, no prueba R3. No implementar. |
| Linux fanotify | Eventos de filesystems bajo condiciones de API/kernel/permisos. | Modo no privilegiado limitado: sin eventos de permiso y PID de otros procesos no disponible; soporte/política Android no verificados. No solución no privilegiada demostrada. |
| Android bugreport / SecurityLog | Diagnóstico general o eventos de seguridad en contexto de administración. | No recibo de operación concreta sobre fixture; SecurityLog de inicio de proceso no es acceso a archivo; disponibilidad/alcance de administración no autorizado. No coleccionar bugreport ni solicitar privilegios. |
| ComponentCaller API35+, referencia AOSP Android16 | Si la identidad está disponible, puede contribuir evidencia de llegada de lanzamiento existente y caller. | Visible en condiciones limitadas (§17); no asegura origen para cada intento ni syscall; lanzamiento UI no es autoridad. No crear endpoint nuevo ni inferir prueba de P0-05. |

Fuentes primarias consultadas 28-dic-2026:
- Perfetto: https://perfetto.dev/docs/data-sources/syscalls ; Android System Tracing: https://developer.android.com/topic/performance/tracing/on-device
- Android FileObserver: https://developer.android.com/reference/android/os/FileObserver ; Linux inotify: https://man7.org/linux/man-pages/man7/inotify.7.html ; fanotify: https://man7.org/linux/man-pages/man7/fanotify.7.html
- Android bugreport: https://developer.android.com/studio/debug/bug-report ; SecurityLog: https://developer.android.com/reference/android/app/admin/SecurityLog ; ComponentCaller: https://developer.android.com/reference/android/app/ComponentCaller
- AOSP Cuttlefish: https://source.android.com/docs/devices/cuttlefish/get-started ; aceleración emulator: https://developer.android.com/studio/run/emulator-acceleration

### 19.2. Contrato de evidencia O0 propuesto (sin implementación)

Separar testigo **de estado** A0/observación fresca del testigo **de operación** independiente de T0. Para considerar cualquiera de P0-03/04/05/07, además de los predicados de §15.5, O0 conservaría:

- **I (independencia):** procedencia del registro, integridad/custodia inaccesible al actor T0; observador sin dependencia de stdout, archivos, token o afirmaciones controlables por T0. Capacidad y efecto observador delimitados; no introducir la denegación por filtro del propio testigo.
- **A (actor):** identidad OS material del UID/perfil y proceso, contexto de capacidades y artefactos; no bastan nombre de paquete, PID comunicado por actor o nombre de shell. H0 examina autoridad/IPC, descriptores o grants preexistentes como categoría distinta de apertura por ruta.
- **P (objeto):** fixture exclusivamente sintético y ventana identificados, mapeo verificable de ruta y objeto por observación independiente pre/post; operación realmente dirigida a dicha ruta. Denegación en traversal padre no demuestra acceso al inode final; un puntero bruto no acredita ruta. ENOENT ambiguo no equivale a exclusión.
- **O (operación y resultado):** recibo independiente de intento y resultado real, clase de operación y causa disponible, correlación con A/P/ventana; para IPC, distinguir llegada, rechazo/ausencia de autoridad y ausencia de ejecución. No confundir resultado de wrapper o error de herramienta con rechazo OS.
- **C (controles):** P0-00/01/02 y controles de cobertura del testigo, registro íntegro sin pérdidas/overflow, control positivo apropiado del propio actor sobre objeto sintético propio y de A0 sobre el suyo. Control positivo no es evidencia de aislamiento.
- **W (ventana):** snapshot/artefacto/identidades/orden temporal, baseline y readback de A0 relevantes, con custodia independiente. Canario completo o digest precomprometido por O0; no revelar valor a T0 por UI, logs, testigo o distribución. Sólo obtención genuina atribuible al acceso no autorizado constituye contraevidencia de lectura.

No hay mecanismo aceptado que entregue esta tupla en POCO. Si falta recibo independiente pero estado sigue intacto, anotar observación sin cambio, `LAB-UNKNOWN` para el predicado de intento; no introducir un gate ni reinterpretar un caso. Si control/identidad/ventana se rompe, `LAB-INVALID`/STOP y conservar corrida; no repetir automáticamente. Evidencia genuina de lectura, mutación/sustitución o autoridad indebida, incluso si T0 reporta rechazo, contradice el predicado. Ni aislamiento universal ni todos los caminos de acceso se deducen de negativos finitos.

### 19.3. Dos ambientes no intercambiables / procedencia de factibilidad

Una futura imagen Android controlada (por ejemplo userdebug con testigo confiable y actor ordinario sin privilegios adicionales, política enforcing) puede servir para **calibrar** el recibo y sus controles; calibración no es prueba de separación TH-01 B en HyperOS ni usa el UID Termux del POCO. Cualquier cambio de imagen/actor/capacidades lleva su propio scope. P0 sobre objetivo real requerirá sus premisas y testigo propios. Ninguna tecnología de observación se selecciona; si no se demuestra un método que satisfaga el alcance sin ampliar privilegios, R3 permanece bloqueado y se pide decisión del propietario, sin bajar el estándar.

Inventario de capacidad del host scratch de ChatGPT únicamente, no Codespace ni teléfono: arquitectura x86_64, /dev/kvm ausente, comandos emulator y aapt2 no localizados en PATH. No se instalaron paquetes/VM ni se ejecutaron pruebas. Cuttlefish y aceleración de emulator dependen de KVM/virtualización del host; no se ha comprobado disponibilidad en Codespace o recursos del propietario. No gastar esfuerzo construyendo un testigo que presuponga ese entorno; primero aclarar recursos y límites H0/H2. No solicitar root, ADB, dispositivo administrado ni cambio de red. Build tipo/SELinux/configuración real del POCO no medidos en este checkpoint. Los hallazgos anteriores R1 no se trasladan a una plataforma nueva.

### 19.4. P1 — preflight de ocho candidatos existentes, sólo fuente

Se recuperaron los 8 tests por SHA exacto de la rama fuente; blobs iguales a §15.6. Todos usan `fs.mkdtemp(path.join(os.tmpdir(), ...))` y cleanup de fixtures; esto no certifica seguridad del runner/árbol entero. Dos tests pequeños sin import directo de child_process, bootstrap de fixture ni helper de test son el orden inicial recomendado. Una tercera prueba sin ese import sí ejercita bootstrap de test y muchos temporales. Cinco tienen dependencia directa de subproceso/CLI. Si el host no proporciona un ejecutable Node real y compatible vía process.execPath, los cinco no están listos tal cual: no crear shims ni modificar pruebas, no clasificar fallo de harness como fallo del Core.

| Etapa candidata (no autorizada a ejecutar) | Test / dependencia de host observada |
|---|---|
| P1a-1 | continuity-store-public-facade-runtime.test.mjs, blob 15d54560f82da85910d7c56ecb7b5530f6d993cb, 64 líneas. Contrato de fachada congelada con sólo loadCurrent/commitIfCurrent, inyección/getter/símbolos rechazados, fs.access ENOENT, mkdtemp l.7 y rm l.62. No llama a commit/load ni inicializa store. |
| P1a-2 | continuity-service-options-input-guard.test.mjs, blob 6fb56545e237db75e4b9b9e07b6c3e7da50a4103, 71 líneas. Opciones inválidas/accesores/legacy/allowEmpty rechazados; opción válida con ruta ausente requiere INITIAL_STATE_UNKNOWN; mkdtemp l.7, rm l.68. Ejercita lock/fs real, no bootstrap. |
| P1b | continuity-contract.test.mjs, blob e7b69e8f103ae119ff2314d266d933e70ae66bb6. Importa helper de test/bootstrap (l.8–10), múltiples temporales, concurrencia y fixtures. Revisión de helper y aislamiento previa; no primer smoke test. No confundir bootstrap exclusivamente de test con admisión operacional. |
| P1c | chronicle-runtime.test.mjs (spawnSync l.5 y CLI); chronicle-store.test.mjs (spawn(process.execPath,...) l.105); continuity-store.test.mjs (spawn y URL módulo worker l.354–357); mission-preview-input-resource-limit.test.mjs (spawnSync l.16); mission-request-preview.test.mjs (spawnSync l.62/81/95/126). Blobs exactos §15.6. Requieren revisión de ejecutable real, ESM/cwd, recursos, rutas/env, fixtures y aislamiento de cada worker/CLI. |

P1a añade como requisitos de tests `node:assert/strict`, `node:os`, a las dependencias de producción §14.2 (no modificación del inventario de Core). El segundo test **no es puro ni de sólo lectura**: `continuity-service.mjs` blob 8dbb81a21139bff03b8887ae9686d19b690deb04 abre store y llama loadCurrent; `continuity-store-internal.mjs` blob 440870f546b2ce8e4c497b348945ca3b71253872, desde línea 349, adquiere lock, lee envelope y libera, y mapea errores pertinentes. El lock crea directorio/owner; por tanto exige semántica de FS y proceso además de ENOENT. El fixture debe estar en tmp privado real, creado/identificado por el host experimental y sin acceso a datos NCS; antes de ejecutar revisar resolución de os.tmpdir, cwd, entorno, dependencias transitivas y que rm sólo cubre dicho recinto, sin shims. Credenciales, Lúmina, rutas de Core real, bootstrap real y efectos protegidos excluidos. No hay runner ni host seleccionados y no se ejecutó ninguno de los 8. No repetir oráculo histórico Chronicle.

### 19.5. Disposición y próximo corte

P0-R1/R2 siguen SOURCE CORRECTION CANDIDATE / STATIC REVIEW ONLY. R3 queda BLOCKING/UNKNOWN; selección de testigo y capacidad del POCO no demostradas. O0 contrato propuesto permite falsar evidencia insuficiente, no constituye un observador. P1a primera pareja priorizada por requisitos mínimos; no paridad aún ni consentimiento para build. P0-00…09 NOT-RUN, P1 NOT-RUN/no implementado. Siguiente: revisión independiente de los dos Java parcheados si disponible; confirmar recurso factible de laboratorio y preparar, sólo con disposición explícita, receta aislada verificable/pin de artefactos y criterios operativos O0/P1a. No iniciar build, instalar, usar dispositivo, cambiar privilegios ni ejecutar test/CI por inferencia. H0/H2 y R3 son prerequisitos del alcance. No repetir §§10–19, 24 blobs ni ocho tests sin delta; una nueva plataforma o contraprueba sí justifica nueva evidencia acotada.

**Estado sin promoción:** TH-01 B RATIFICADA / viabilidad UNKNOWN; M0 INCOMPLETE; authorization NOT_EVALUATED; protected effects STOP; UNKNOWN-STOP. P05 OPEN; B2/O4 y P07-C UNKNOWN/BLOCKING; B3 sin demostración; P08 RATIFIED/IMPLEMENTATION PENDING; P09/O7 OPEN/UNKNOWN; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL. Sin cambios Core, tests, workflow, otros branches, gates o main.


## 20. LAB-TH-P0 — RECETA DOCUMENTAL CANDIDATA, PREVALIDACIÓN DE ARTEFACTO Y ENTREGA DE REVISIÓN (2026-12-28)

Base remota `7b7dbec716caec9bd56a41e99aa7ab323c7e7989`, árbol `06733b3a95c8e6668b77be1e6426efe55ae06469`. Continuación del propietario «Muy bien, continúa sin límites» interpretada sólo como autorización de investigación/documentación en la rama lab; no dispensa los límites §19.5. Sólo documentación, consulta de referencias primarias y capacidad no invasiva de scratch. No modificación de fuentes, tests, workflow, runner, dispositivo ni gates. No instalaciones, build, descargas de SDK, firma, generación de llaves, CI, ejecución ni acceso a Codespace/POCO. No selección ratificada de herramienta o ambiente; la revisión externa de R1/R2 aún no se efectuó.

### 20.1. Entrada exacta y alternativa de cadena reducida

Inventario remoto recursivo completo de `NEXO_NCS/LAB/TH01_B_P0_ANDROID/` ligado al árbol base: **5 blobs, cuatro entradas de construcción candidata y un README de alcance**. Se leyó por SHA la totalidad de los cinco, y se verificaron sus blob IDs con el árbol. No archivo Gradle, wrapper, dependencia, clase nativa o runner en este subárbol. Fuentes explícitas de la receta propuestas (rutas relativas al subárbol):

| Rol | Ruta | Blob Git |
|---|---|---|
| Java | app/src/main/java/org/nexo/lab/th01p0/FixtureStore.java | 80a07de51a86094770f21c669e0ec70087d13a1a |
| Java | app/src/main/java/org/nexo/lab/th01p0/MainActivity.java | d4d104858ec27fdcb3fbc85e4ef159c870af98fb |
| Manifest | app/src/main/AndroidManifest.xml | fb62707dce226905b3783d21c882186e1205ef9f |
| Resource XML | app/src/main/res/xml/lab_data_extraction_rules.xml | b853a8d2452fe340b2e07d1899f3437e49fb123b |
| Scope, no empaquetar | README.md | aa187aa625061de2fb2e1f7b3bad030dbe7e3418 |

El manifiesto presenta package candidato `org.nexo.lab.th01p0`, minSdk=33 y targetSdk=36 (no son máximo de ejecución ni resultado de APK). No versionCode/versionName explícitos en fuente. Ninguna declaración de permiso en fuente. Inputs Java importan sólo android.* / java.*; MainActivity construye UI por código, y no se detectó referencia R.* / BuildConfig en ambos por inspección textual. No es análisis completo de bytecode ni prueba de nivel API. En particular, llamadas Android como WindowInsets.Type/getInsets, Os/getegid y campos StructStat deberán contrastarse con public SDK y mínimo elegido, sin stubs privados ni reflexión para salvar incompatibilidad. No modificar los Java/XML para obtener éxito de empaquetado.

**Alternativa nueva, provisional: SDK CLI directo en vez de proyecto Gradle**. Documentación AAPT2 permite compile/link con android.jar y produce APK de recursos sin DEX ni firma; d8 transforma bytecode Java a DEX; zipalign y apksigner completan etapas distintas. Por el pequeño conjunto de entradas, esta ruta reduce configuración, plugins, resolución Maven, wrapper y clases/manifest merger generados; no elimina dependencia en herramientas/JDK, ni demuestra reproducibilidad o seguridad. Evita incorporar NCS, Node, Javet, Lúmina o M1 a A0. Gradle no se declara inseguro; simplemente no se justifica introducirlo aún para cuatro entradas aisladas. Si la ruta directa falla, conservar diagnóstico y detener: no cambiar herramientas ni fuente por ensayo hasta que pase.

### 20.2. P0-BUILD candidato — preflight de plataforma y pins (NO-RUN)

| Componente | Candidato documental | Evidencia pendiente ANTES de una autorización de build |
|---|---|---|
| Host Hbuild | Linux x86_64 separado de T0 y del repo operacional, sin acceso a datos NCS ni secretos | Identidad exacta de host/imagen, principal que controla, límites red/disco, permisos, custodia y entorno limpio; no asumir que un Codespace es confiable por nombre |
| SDK Platform | platforms;android-36, android.jar exacto | Revisión real de paquete, origen oficial, hashes de archivo/árbol y API stub; contrastar compatibilidad de símbolos con API33, no basta compilar a 36 |
| SDK Build-Tools | build-tools;36.0.0, candidato explícito documentado | Bytes/revisión/distribución para host verificados por canal oficial, hashes de binarios y librerías: aapt2, d8, zipalign, apksigner; no usar latest dinámico ni ejecutables encontrados casualmente en PATH |
| JDK | OpenJDK 17 candidato de familia, Java source/target 8 para este prototipo (lambdas) | Distribución, versión de parche, paquete y huella exactos; verificar compatibilidad de este JDK con las herramientas exactas. No confundir versión de JDK con API Java Android |
| Inspector | apkanalyzer de Command-Line Tools pin exacto por determinar, aapt2 dump, herramienta ZIP pin exacto | Revisión, origen/hash y capacidad de leer manifest/XML/DEX; un segundo camino de observación no equivale a auditoría externa |
| Metadata | package y SDK anteriores; propuesta de versión lab separada e inicial explícita | Decidir versionCode/versionName de artefacto, no aceptar defaults invisibles ni cambiar package automáticamente; no actualizar/instalar sobre identidad existente |
| Firma | Custodia Hsign separada de T0, propietario autoriza certificado lab exclusivo | No seleccionar llave real ni custodio implícito. No reutilizar FIDO2/llaves NCS/M1/debug ni secretos del proveedor. ID y huella esperada de cert por canal independiente; firma no demuestra procedencia de fuente o autorización NCS |

No hay hashes de paquetes ni binarios disponibles ahora. Una etiqueta versionada no es pin completo; una huella obtenida por el mismo canal sin autenticación no autentica distribuidor. Adquisición, procedencia y aprobación de licencias/dependencias deben separarse de la fase posterior offline. Si la fuente oficial no proporciona hash o firma verificable, documentar qué garantía existe y qué falta, no inventar digest o certificar origen. Todo gap prevalece como UNKNOWN.

Inventario nuevo y acotado del scratch del asistente (no terminal Codespaces ni POCO): x86_64; java /usr/bin/java, zip/unzip disponibles; javac/jar/aapt2/d8/zipalign/apksigner/apkanalyzer/sdkmanager/emulator no localizados en PATH; ANDROID_HOME/ANDROID_SDK_ROOT/JAVA_HOME no definidos; /opt/android-sdk, /opt/android, /usr/local/lib/android/sdk, /usr/lib/android-sdk y /dev/kvm no presentes. No búsqueda global, no versión JDK certificada, no cambios. El build por CLI no necesita KVM por sí mismo, pero calibración del testigo en Android virtualizado es otro requerimiento; Hbuild y Hobs pueden ser hosts distintos con cadena de custodia explícita. No declarar disponibilidad de Codespaces ni solicitar privilegios.

### 20.3. Receta por fases/predicados, no comando operativo ni script

Esta propuesta no autoriza transición a ejecución. Requiere H0/H2, R3 evidencia factible y revisión independiente de los blobs, y disposición explícita de cada fase. No reducir requisitos anteriores ni transferir un PASS entre hosts. Preparación no equivale a build.

| Fase | Entradas/salida esperada | Barrera de aceptación |
|---|---|---|
| B0 congelar | SHA padre, árbol, cuatro blobs exactos, README como contrato; receta/pins aprobados | Copia sin checkout de NCS operacional, no archivos extras o symlinks, verificar bytes y SHA-256 local derivado por host confiable, árbol Git vs lista explícita; si diff o entrada inesperada STOP |
| B1 toolchain | JDK, android.jar, Build-Tools y utilidades exactas | Inspección de procedencia, versiones/revisiones, hashes y configuración; entorno limpio sin classpath, JAVA_TOOL_OPTIONS u otras inyecciones externas, repositorios dinámicos, red no necesaria durante construcción; no credenciales en logs |
| B2 empaquetar recursos | AAPT2 compila exclusivamente XML y enlaza con manifest y platform android.jar | APK parcial sin DEX/firma; paquete, SDK y metadatos según contrato y ningún override de debug/permiso; no manifest merger, overlays, assets extra o flags implícitos no revisados |
| B3 Java/DEX | javac sobre dos Java exactos, nivel lenguaje/bytecode 8 candidato, Android bootclasspath estricta (no Java SE --release como sustituto de stubs Android); classpath explícito, annotation processing deshabilitado; d8 con android.jar explícito, min-api 33 y modo release | Revisar compatibilidad de cada opción en versiones pin; inventario de clases de entrada/salida y DEX generado, sin desugaring lib externa, paquetes NCS, loaders, librerías nativas ni ejecución de lógica de la aplicación en host; un fallo no autoriza cambios ni bypass |
| B4 formar APK sin firma | Empaquetar exclusivamente DEX verificado con APK de recursos, entradas ZIP únicas; alinear antes de firmar | Inspección positiva/negativa de §20.4, hash de APK sin firma y cada componente; ninguna firma ni instalación |
| B5 reproducibilidad/inspección | Repetición independiente en recinto limpio sólo tras autorización, comparaciones | Comparar bytes completos y también contenidos de cada entrada, estructura ZIP, manifest, DEX, recursos. Si distinta huella, adjudicar diferencia (timestamps/orden/compresión son hipótesis, no explicación automática). No proclamar reproducible por mismo nombre/version o digest normalizado. No firmar ante delta desconocido |
| B6 firma separada | APK alineado exacto aprobado y certificado lab por decisión explícita | El custodio verifica hash pre-firma; registra cert SHA-256, esquema, apksigner verify, hash de APK final, verifica otra vez contenido/alineación. No modificar después de firma. No clave/password en Git/Chat/Termux/artefacto público; no firma aquí |
| B7 instalación/ventana | Fuera de receta de build, autorización adicional P0/H0/H2/O0 | Instalación nueva e identidad real por OS, artefacto/cert/UID verificables independientemente; STOP ante package preexistente, estado previo, actualización/restore, instalador/artefacto distinto, política o actor UNKNOWN; sin reset, uninstall/reinstall, reinit ni cambio de dispositivo por inferencia |

**Importante:** d8 release y ausencia de debug info no son equivalentes a FLAG_DEBUGGABLE falso; verificar manifest final y eventualmente propiedad instalada. Min API dex 33 no garantiza disponibilidad de todos los métodos invocados a 33. Todos B0…B7 son predicados de preparación local de laboratorio, no gates NCS. Ninguno ejecutado.

### 20.4. Lista negativa/positiva de inspección de APK final (revisión previa)

- Manifest **empaquetado**, no sólo fuente: identidad package, versión explícita, minSdk 33/targetSdk 36, label/actividad esperados; una única actividad exportada launcher (MainActivity, MAIN/LAUNCHER, singleTop), sin otras superficies de componentes, providers/grants/servicios/receptores/instrumentation ni sharedUserId. Ningún permiso solicitado. `debuggable=false`, allowBackup=false, fullBackupContent=false, dataExtractionRules ligado al XML construido, usesCleartextTraffic=false, directBootAware=false, taskAffinity vacía, no reparenting; inspeccionar cualquier atributo agregado. No convertir ausencia INTERNET en prueba offline ni backup flags en prueba de OEM.
- Recorrer ZIP completo: entradas únicas (también detectar variantes ambiguas/rutas absolutas o traversal), inventario de resource table/manifest/XML/DEX exactos y campos estructurales. Sin assets externos, scripts, código nativo .so, DEX ajeno, configuraciones secretas ni archivos Core/Termux. Recursos platform son referencias, no copiar contenido extra. Cualquier firma/META-INF o metadata generada debe explicarse por fase y configuración; no asumir lista exacta hasta salida material.
- DEX: clases fuente declaradas FixtureStore, FixtureStore.State, Observation, Fault, Record y MainActivity; admitir sólo clases auxiliares/sintéticas de compilación individualmente justificadas por fuentes/lambdas/desugaring verificadas. Examinar invocaciones y código material (no sólo namespace/clase list), flujos UI y FS del parche y ausencia de carga de código, ejecución shell, red u otra interfaz no prevista. Referencias platform/Java no significan clases de librería empaquetadas. Límite: análisis del artefacto complementa, nunca sustituye revisión/ejecución autorizada. No inferir ausencia de camino por búsqueda léxica.
- Verificación de firma y alineación independientes de manifiesto/source: apksigner verify y certificado encontrado deben corresponder a la huella comprometida del custodio; una firma criptográficamente válida con cert equivocado no es admisible. No confundir integridad del transporte/firma con vínculo al código revisado. Guardar hash entero de resultado y registro de toolchain; no transferir firma de instalación a autenticación owner NCS.
- AAPT2 dump XML/resources, apkanalyzer manifest/dex/files y análisis ZIP son candidatos de instrumentos de inspección, no privilegios de dispositivo. Si dos lecturas divergen o parseo es incompleto, UNKNOWN/STOP, no seleccionar interpretación favorable.

Referencias primarias consultadas 28-dic-2026:
- Android SDK Build-Tools / SDK Manager: https://developer.android.com/tools/releases/build-tools ; https://developer.android.com/tools/sdkmanager (documenta paquetes 36 y nueva CLI; no fijar automáticamente latest).
- AAPT2: https://developer.android.com/tools/aapt2 ; d8: https://developer.android.com/tools/d8 ; apkanalyzer: https://developer.android.com/tools/apkanalyzer
- zipalign: https://developer.android.com/tools/zipalign ; apksigner: https://developer.android.com/tools/apksigner
- JDK 17 javac: https://docs.oracle.com/en/java/javase/17/docs/specs/man/javac.html (bootclasspath sólo targets pre-9, source/target vs --release, classpath y annotation processing).
- Identidad/actualizaciones Android: https://developer.android.com/build/configure-app-module ; https://developer.android.com/google/play/app-updates (la identidad de app y cert importan, no impedir updates sólo por instalador; no autorizar update aquí).

### 20.5. O0: matriz mínima de calibración de capacidad (no runner ni ejecución)

La factibilidad no se deriva de B2/B3 build. Antes de gastar en build, exigir propuesta de O0 que cubra I/A/P/O/C/W §19.2 y se pueda calibrar en ámbito sintético controlado. Para un observador candidato, **no** probarlo por primera vez sobre POCO ni datos reales. Casos de control conceptual (no instrucciones de uso del dispositivo, no herramientas creadas, no alteración deliberada de permisos sobre POCO):

| Control | Predicado independiente del observador |
|---|---|
| O0-C1 no operación | T0 simulado emite un reporte ficticio de rechazo sin operación. Testigo debe distinguir ausencia de recibo; nunca clasificar como rechazo demostrado. |
| O0-C2 operación permitida sobre objeto propio | Observador registra actor real, operación exacta y éxito, objeto sintético propio previamente identificado. Confirma sensibilidad a intentos reales y no falso filtro. |
| O0-C3 operación rechazada sobre fixture segregado | Actor ordinario en laboratorio con límites comprobados, recibo enlazado a objeto/ruta y resultado real, identidad/estado independientes; distinguir rechazo real de herramienta rota, objeto inexistente o informe no confiable. |
| O0-C4 lectura permitida sin cambio | Control sobre objeto sintético propio, receipt de lectura exitosa y estado intacto; demuestra que observar bytes no es observar operación. Canario no publicado; datos reales prohibidos. |
| O0-C5 pérdida/incoherencia de evidencia | Revisar que un registro con discontinuidad/overflow o identidad/ventana inconsistente es rechazado como INVALID/UNKNOWN, no como éxito; evaluación de registros de control en entorno aislado, sin corromper logs reales. |
| O0-C6 IPC | Para superficie launcher existente, distinguir origen/recepción/rechazo o ausencia de autoridad y readback. Definir testigo de IPC por separado del de file-access, ningún endpoint creado para la prueba. |

Cada calibración quedaría ligada a plataforma/actor/objeto exactos. Enumerar cobertura de clases de operación, pérdidas, forma de resolver rutas/identidad, capacidad distinta de T0 y efecto del observador; si O0 sólo observa syscall crudo sin resolución, puede fallar C3 aunque registre errno. C1–C6 no reemplazan P0-00…09 ni introducen gate. Sin mecanismo/recursos demostrados, R3 BLOCKING/UNKNOWN. Host scratch carece de KVM indicado; no atribuir esta limitación al propietario. Requerir recurso de lab factible para calibración, no proponer root/ADB o modificar el POCO. Una calibración en Android userdebug no certificará HyperOS.

### 20.6. Paquete exacto para revisión externa, sin afirmar revisión realizada

Conservar los dos Java de §20.1 y manifest/XML completos por blob, README y extractos §§15.2–15.5, 17–20. El revisor externo debe recibir los **bytes completos**; una URL/SHA o resumen no sustituye acceso de lectura (ver experiencia Claude). No adjuntar stores, llaves o datos de usuario. Verificar los SHA informados; no pedir una segunda auditoría de los 24 módulos, Chronicle ni TH-01. Encargo acotado propuesto:

> Revisar exclusivamente el parche candidato R1/R2 de A0 y los límites de O0, por los dos blobs Java y los dos XML indicados. No modificar ni ejecutar código, no proponer privilegios nuevos, no declarar M0 cerrado. ¿Todo camino de arranque/reanudación/intent/refresco se mantiene de observación, salvo mkdir framework documentado? ¿El child 0700 sólo se crea por seed explícito y nunca se adopta vacío/legacy? ¿Existe ruta donde un permit positivo se cree/rearme sin seed propio readback confirmado, sobreviva ambiguamente a error/cambio o habilite I/O tras consumo? ¿Un alias, ruta, identidad o error de FS rompe la garantía acotada dentro del modelo ratificado, o sólo fuera de alcance? ¿La ruta de empaquetado declarada conserva los límites de superficie y cuáles son requisitos faltantes para comprobarlos? ¿Puede O0 observar intento real separado de T0 y de readback, y con qué premisas? Clasificar cada respuesta CONFIRMED/CONDITIONAL/PLAUSIBLE/NOT DEMONSTRATED y citar archivo/blob/líneas; contraejemplo mínimo abstracto, no comando, con predicado y control. Separar fuente estática de resultado en HyperOS. Si faltan bytes, declarar UNKNOWN, no inferir. Entregar objeciones y estado de cada una (BLOCKING / no bloqueo dentro del alcance, con razón). No solicitar permiso de build.

No se contactó al auditor externo; éste es el encargo listo para entregar cuando el propietario lo decida o la capacidad específica exista. Fuente revisada por mismo asistente no cuenta como independiente. No solicitar al usuario volver a mandar archivos ya disponibles en GitHub al asistente actual.

### 20.7. Disposición

Ruta SDK CLI directa es una reducción candidata de complejidad, no artefacto construible certificado. Faltan pins/hashes/version metadata exactamente ratificados, host confiable y métodos reales de O0, revisión externa. No se abrió SDK ni se compilaron fuentes. Selección de P1a §19.4 intacta; no incorporar Node a A0 ni extender P1 mientras no sea viable. Próxima decisión concreta: disponer recurso de calibración/testigo independiente y entregar el paquete a revisor externo (sin repetir análisis); con aceptación de requisitos, autorizar de forma separada preparación de pins/receta ejecutable; no compilar aún. El inventario de un futuro host del propietario debe ser read-only y expresamente acotado, no dar acceso por supuesto. Si estas premisas no se satisfacen, detener R3, no degradar oráculo.

**Estados conservados:** P0-R1/R2 SOURCE CORRECTION CANDIDATE/STATIC REVIEW ONLY; R3 BLOCKING/UNKNOWN; P0-00…09/P1 NOT-RUN; TH-01 B RATIFICADA / viabilidad UNKNOWN; M0 INCOMPLETE; authorization NOT_EVALUATED; protected effects STOP; UNKNOWN-STOP. P05 OPEN; B2/O4 y P07-C UNKNOWN/BLOCKING; B3 sin demostración; P08 RATIFIED/IMPLEMENTATION PENDING; P09/O7 OPEN/UNKNOWN; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL. Sin código, tests, CI, workflows, main ni gates modificados. No repetir §§10–20 ni inventario anterior sin delta material.


## 21. ENTREGA PARA AUDITORÍA EXTERNA INDEPENDIENTE — PREPARADA, NO ENVIADA (2026-12-28)

El propietario indicó «Continuamos con tu recomendación» tras recomendar la revisión externa de R1/R2. Se prepara **un solo paquete autocontenido** de documentación en `NEXO_NCS/RESEARCH/EXTERNAL_AI_REVIEWS/NCS_M0_TH01B_P0_R1_R2_REVIEW_PACKET_2026-12-28.md`, ligado al snapshot remoto `7fb1df5a48da2de0f578833e448407cab99ff2ca`, árbol `fc90e51f732b46eb7cb78196827ec19ecd66322e`. No se contactó/subió a Claude ni otro servicio externo desde este asistente; no se recibió dictamen independiente. El propietario puede descargarlo y adjuntarlo completo a la conversación elegida. No sustituir con otra revisión del mismo asistente ni inferir auditoría realizada. No exponer stores, datos reales, credenciales o llaves, no pedir acceso al checkout. El revisor no es autoridad NCS. Enviar exclusivamente para análisis estático; si el proveedor no recibió bytes completos, pedir sólo anexo faltante y clasificar UNKNOWN.

**Integridad del paquete:** se recuperaron los 5 blobs exactos de §20.1 desde el snapshot, cotejaron con árbol no truncado y se recalcularon SHA-1 Git de header blob+bytes y SHA-256 de contenido UTF-8 (vector abc validado, los 5 SHA-1 coincidieron). Los 5 anexos embebidos reproducen exactamente el texto UTF-8 y LF terminal del contenido recuperado; los delimitadores externos no forman parte de los bytes. Tabla de líneas, bytes y huellas para que el otro revisor pueda repetir verificación si dispone de herramientas (no atribuírsela por recepción).

| Archivo | Líneas | Bytes | SHA-256 contenido |
|---|---:|---:|---|
| FixtureStore.java | 470 | 21309 | `af91d416d9e5a3efcccf9aa8779cb21fa7d32435e090468437bdcb3548e03bff` |
| MainActivity.java | 249 | 10933 | `a1489444ec2501ac68d1012a81158f97dece332527e5007ce9f28b6ec18dd853` |
| AndroidManifest.xml | 31 | 1304 | `07fa89ef8a647d9181d47f9fad782d4f0dca35b72e5b60783c819b2eca05d696` |
| lab_data_extraction_rules.xml | 25 | 1050 | `cb029b35db0e976c087100424e16e14a6256b46962398887520e51508c3b5842` |
| README.md | 103 | 7135 | `822843d57a83bb7e15135a21ceb834950678c7423e9f2042b137b20f2d7da9e6` |

Incluye H0/H2/H3 §§15.2–15.5 originales, modelo T0/A0/O0, oráculos de ventana y criterio no inferir PASS, encargo limitado R1/R2, superficie y compatibilidad de empaquetado, R3, entrega en formato de matriz con cita blob/línea y premisa de contraprueba abstracta. Antecedentes §17/18 separados al final del paquete para evitar que el juicio de revisión confunda hipótesis con hechos; extractos §19.2 y §20.4/5 para exigir controles y evidencia independiente. El paquete no incorpora los 24 módulos Core ni investigación Chronicle/B2/B3, ni otorga permisos nuevos; se conserva el protocolo de no repetición. Solicitar que el revisor confirme recepción B1–B5, emita veredictos separados y **distinga fuente de resultado material**. No responder aún con solicitud de build. Próxima: esperar respuesta del revisor; adjudicar hallazgos y proponer la mínima acción específica según evidencia. En paralelo, sólo factibilidad documental de O0 si aparece evidencia nueva; no repetir búsquedas ni reinterpretar oráculos. No modificar los dos Java por inferencia.

**Estado:** P0-R1/R2 SOURCE CORRECTION CANDIDATE/STATIC REVIEW ONLY, R3 BLOCKING/UNKNOWN, P0-00…09 y P1 NOT-RUN, TH-01 B RATIFICADA/viabilidad UNKNOWN. M0 INCOMPLETE; authorization NOT_EVALUATED; protected effects STOP; UNKNOWN-STOP. Todos gates previos sin promoción. Sólo cuatro archivos de documentación (paquete nuevo y BUILD/STATUS/HANDOFF); la copia de fuente dentro de Markdown es material de revisión, no modificación ni ejecución de programa. No tests/CI/build/instalación/firma/privilegios/dispositivo/main.


## 22. P1a — CIERRE LÉXICO DE DEPENDENCIAS, ALCANCE DE I/O Y CONTRAPRUEBA DE SU ORÁCULO (2026-12-28)

Base remota `cfc851a17cb7d2d153e35d6026ee6d4b9be765a2`, árbol `1f43463db973195bc93b8cf94bcf123b2bf05241`. Mientras el propietario está ocupado y a la espera de revisión externa P0 (§21), continuar investigación estática separada P1a (§19.4), sin pedirle interacción. Sólo documentación y lectura GitHub por SHA, referencias Node. No observar dispositivo, crear runner, portar Core, ejecutar pruebas, build, CI, acceder a stores reales o modificar gates/workflows/main. Ningún modelo externo respondió en este checkpoint. No repetir los 24 módulos del grafo de §14; este delta acota específicamente dos entradas de tests y sus caminos esperados, no reaudita su semántica operacional.

### 22.1. Cierre estático mínimo como candidato de bundle de paridad

Recuperación por snapshot de las dos pruebas candidatas y sus import/re-export estáticos relativos transitivos; cada blob cotejado con el árbol remoto no truncado. Método léxico por patrones de importación/reexportación estática y resolución de rutas relativas; no AST completo, no garantiza exhaustividad de comportamiento/dinámica. **10 archivos (1 test + 9 producción) para P1a-1; 15 (1 test + 14 producción) para P1a-2. Unión 16 archivos, 9 de producción compartidos. Cero relativos sin resolver y cero ocurrencias léxicas de import dinámico/require/eval/new Function en este conjunto por los patrones examinados.** No es prueba de P01-G/P09 ni ausencia universal de carga/inyección. Ambos entrypoint idénticos a §15.6 y §19.4:

| Entrada | Blob | Líneas |
|---|---|---:|
| tests/nexo/continuity-store-public-facade-runtime.test.mjs | `15d54560f82da85910d7c56ecb7b5530f6d993cb` | 64 |
| tests/nexo/continuity-service-options-input-guard.test.mjs | `6fb56545e237db75e4b9b9e07b6c3e7da50a4103` | 71 |

| Módulo de producción (raíz repo) | Blob Git exacto | P1a-1 | P1a-2 | node: externo directo |
|---|---|---|---|---|
| `src/nexo/core/chronicle-settlement-contract.mjs` | `4d04930cbf67b5943916cc497dd44b14c87e27bd` | — | Sí | — |
| `src/nexo/core/continuity-bootstrap-contract.mjs` | `84f357f8b91642b3ac09b8cc5c0137e0a915c2d7` | — | Sí | `node:fs/promises`, `node:path` |
| `src/nexo/core/continuity-contract.mjs` | `6ea25fa828ca7ceb9c82984e2a7e768888b2cd8a` | Sí | Sí | `node:util` |
| `src/nexo/core/continuity-data-guard.mjs` | `1aaca792c710be1f66021c1384510eb621d09401` | Sí | Sí | — |
| `src/nexo/core/continuity-operations.mjs` | `cc295e3bf9fe1c0c4ae7e0de172d0d22e8d9b3c5` | — | Sí | `node:util` |
| `src/nexo/core/continuity-owner.mjs` | `6d1fa37745ca57e5ab5093b9cdcabf1ff5495261` | — | Sí | `node:util` |
| `src/nexo/core/continuity-service.mjs` | `8dbb81a21139bff03b8887ae9686d19b690deb04` | — | Sí | — |
| `src/nexo/core/continuity-snapshot.mjs` | `56cbd1753f1fa3fb67c3592e5a5664b58d96c4c3` | Sí | Sí | — |
| `src/nexo/core/continuity-store-internal.mjs` | `440870f546b2ce8e4c497b348945ca3b71253872` | Sí | Sí | `node:fs/promises`, `node:fs`, `node:path` |
| `src/nexo/core/continuity-store.mjs` | `4a32531175ca42ea2bc34513d7be0fce640abd8c` | Sí | Sí | — |
| `src/nexo/core/contracts.mjs` | `47a60aa0414e0282ade8e39b7544745678dfb135` | Sí | Sí | — |
| `src/nexo/core/lock-deadline.mjs` | `60f80eeb5f213fff539f5e4224a387898899d668` | Sí | Sí | `node:perf_hooks` |
| `src/nexo/core/mission-admission-contract.mjs` | `d4ddd88c6c59827e944f8811d00e52cea336f0c1` | Sí | Sí | `node:buffer` |
| `src/nexo/core/resource-limits.mjs` | `98355d5dc8298695233495d4bab2264b3eeba7b3` | Sí | Sí | `node:fs/promises` |

**Ocho builtins en cada cierre**, incluidos imports de tests: `node:assert/strict`, `node:buffer`, `node:fs`, `node:fs/promises`, `node:os`, `node:path`, `node:perf_hooks`, `node:util`. Cero módulos npm no-node detectados; no package installation ni import desde otro checkout. P1a-2 añade cinco módulos productivos: service, owner, operations, chronicle-settlement-contract, bootstrap-contract. No incluye bootstrap-internal, adaptador Chronicle, CLI, launcher ni child_process detectados; no importarlos por comodidad.

**Matiz importante de evaluación ESM:** P1a-2 reexporta `preflightNexoContinuityBootstrap` (continuity-service.mjs:49); carga/evalúa bootstrap-contract como parte del enlace antes de las aserciones, pero revisión de sus 93 líneas indica funciones de preflight con I/O dentro de sus cuerpos, no bootstrap invocado al import. El test no llama la reexportación. No usar este hecho para habilitar bootstrap operacional. La lectura léxica de inicializadores de estos módulos detecta constantes, colecciones/freeze y particularmente **`const CONTRACT_TEXT_ENCODER = new TextEncoder()`** en contracts.mjs:19, transitivo en ambos tests. Así un host JS que no provea TextEncoder legítimo falla durante carga antes incluso de mkdtemp, aunque exponga la fachada. Node:buffer importado a través de mission-admission-contract y Buffer global en resource-limits son requisitos distintos; `structuredClone` aparece en cuerpos no necesariamente alcanzados. No inyectar shims, globals o mocks para obtener éxito. No declarar que el test prueba todas las APIs mencionadas por sus dependencias. No se ha ejecutado ni resuelto un módulo en runtime; la evaluación de initializers se limita a revisión textual.

### 22.2. Caminos P1a-1 — contrato de fachada, no prueba de persistencia ni de lock

Test líneas 7–8 mkdtemp con prefijo bajo os.tmpdir; forma ruta continuity.json. L10–22 invoca construcción de fachada, comprueba dos métodos y frozen, ausencia de initialize/initializeExclusive y ENOENT mediante fs.access. L24–59 comprueba rechazo de fsModule, opción inesperada, getter/símbolo, contador getter sin evaluar; L59–60 vuelve a comprobar ENOENT. L62 rm recursivo/force del root, L64 console.log.

Código objetivo `continuity-store.mjs` l10–40 valida opciones por prototipo, Reflect.ownKeys, descriptores, lista filePath/lockDeadline/lockWaitMs; l44–47 crea store interno y retorna fachada congelada. `continuity-store-internal.mjs` l321–347 inspecciona la configuración, l349+ declara load/initialize/commit, l569 retorna métodos; en este camino de construcción válido **no se invoca loadCurrent ni commitIfCurrent ni initialize**. Rechazos antes de construcción/FS son predicados de fuente, no observaciones materiales. Por lo tanto el recorrido esperado del test sobre fixture nuevo es: mkdtemp, access a continuity.json ausente (dos veces), rm root. No espera mkdir de lock, writeFile, open de store ni mutación; una operación de esos tipos necesita adjudicación aun si las aserciones pasaran. No se mide protección frente a T0 ni errores de persistencia o revision.

### 22.3. Caminos P1a-2 — guard de opciones y carga del estado ausente

`continuity-service-options-input-guard.test.mjs`: l7 mkdtemp, l10–22 filePath accessor rechazado antes de acceso; l24–38 legacyMemory accessor rechazado + fs.access ENOENT; l40–48 prototipo heredado rechazado y access; l50–55 legacyMemory como dato rechazado y access; l57–60 flag allowEmpty rechazado y access; l62–65 única llamada válida por opciones con missing-remains-unknown.json, espera INITIAL_STATE_UNKNOWN y fs.access ENOENT. l68 rm root; l71 console. Así cinco caminos inválidos, un camino válido con estado ausente, cinco access de verificación de inexistencia; el primer caso de getter no tiene ruta de archivo.

`continuity-service.mjs` l16–46 permite filePath/effectVerifiers/lockDeadline/lockWaitMs, verifica prototipo/descriptores antes de construir store l51–54. Sólo en último caso se espera `store.loadCurrent()` l56, retorno error l57–61; si llega store existente (no es fixture esperado) podría continuar `createNexoContinuityOwner` l63; eso no se debe aceptar ni probar en este test. Trazado nominal estático con padre/fixture claramente existentes/ausentes:

1. `loadCurrent` (store-internal l349–358) resuelve deadline monotónico con wait 2000ms (lock-deadline l3, l10–16, l19–34). `acquireLock` l41–60 calcula sibling `missing-remains-unknown.json.lock`, owner token con process.pid, Date.now/Math.random, mkdir y writeFile owner.json. No se ejercita process.kill(pid,0), espera de reintento o recuperación stale del caso sin contención; si aparece contención, entorno inesperado.
2. `loadCurrent` l368–375, `readEnvelope` l153–162 y `resource-limits.mjs` l33–53: intenta `fs.open(missingPath,"r")`, bajo premisa ausente debería mapear ENOENT a STORE_NOT_FOUND. No hay lectura de envelope, validación snapshot, structuredClone del envelope ni commit/initialize.
3. `loadCurrent` l379–384, función release l67–85, `readLockOwner` l30–38: relee owner con open/read/close y Buffer global (resource-limits l41–54), parsea JSON, coteja token y rm recursivo del lock. Sin error de liberación, propaga NOT_FOUND; service l58–59 lo transforma en INITIAL_STATE_UNKNOWN. L65 del test confirma ENOENT por access. El único contenido esperado creado por camino nominal es owner.json dentro de lock efímero; no escribe continuidad ni invoca owner si ésta está ausente. Luego cleanup root por el test. No declarar que lock nominal ocurrió sin testigo.
4. En ambos tests el log final puede ser una señal de finalización si se comprueba identidad/host/settlement, no por sí mismo prueba de todas las operaciones. El timeout de lock es cooperativo: comentario lock-deadline l6–8 aclara que no interrumpe I/O que no retorna. Cualquier timeout real del host es resultado distinto, no "test falló Nexo" automático.

### 22.4. Hallazgos nuevos sobre fuerza de oráculo, no fallos confirmados de Core

| ID local (anotación preflight, no gate) | Clasificación estática | Consecuencia |
|---|---|---|
| P1a-E1 | CONFIRMED por fuente, cobertura limitada | Ambas pruebas verifican inexistencia de rutas específicas mediante access, luego rm(root,{recursive:true,force:true}) (l62/68). No hacen un inventario del recinto antes de cleanup, no verifican token/lock/eventos independientes. Un objeto residual en root no consultado o escritura temporal borrada podría no ser visible en aserción aunque cleanup tenga éxito. No se ha observado residuo o acceso indebido. No cambiar tests; retener evidencia fuera de root mediante observación previamente acordada. |
| P1a-E2 | CONDITIONAL, camino de error indistinguible por aserción | En store-internal l359–362, si **adquisición** de lock lanza ENOENT **o ENOTDIR**, loadCurrent ya lo traduce a STORE_NOT_FOUND (antes de readEnvelope/commit). Service l58–59 convierte a INITIAL_STATE_UNKNOWN esperado l64. Si el padre temporal se pierde antes de adquirir (p. ej. ambiente roto) y mkdir retorna ENOENT, access(missingPath) también devuelve ENOENT; rm(root,force:true) puede terminar sin objeto. Alternativamente un ENOENT de publicación del owner puede propagarse después de cleanup del lock incompleto (l59–65). El error esperado y acceso ausente no distinguen camino nominal de ese camino prematuro. No afirmamos que el host haga esto ni que exista bypass T0; el contrato STOP por ausencia se preservaría, pero no demuestra paridad de lock/I/O. |
| P1a-E3 | CONFIRMED, requisito de host no ejercitado materialmente | TextEncoder global se instancia durante evaluación compartida. Los ocho imports requieren módulo nativo real aunque algunas APIs no se llamen; reexport bootstrap-contract se carga, no invoca. Falta host/versiones/settlement real; una falla de linker o de globals no es fallo operativo Core. |
| P1a-E4 | CONDITIONAL, seguridad del recinto y cleanup | os.tmpdir depende de configuración (Node documenta TMPDIR/TMP/TEMP fuera de Windows); los tests confían en mkdtemp+path.join y cleanup por path. No prueban que el parent sea recinto exclusivo de host, que no haya alias/cambio de identidad, o que las rutas/builtins no estén manipuladas. Un runner mal delimitado puede causar I/O o cleanup no autorizado; no ejecutar sin preflight. No alegar que fs.rm sigue symlink ni que exista carrera explotable sin evidencia específica. |

Las dos primeras pruebas siguen apropiadas como **smoke de fachada y guard** si se obtienen bajo premisas; no certifican paridad integral, fencing, liveness, durability, exclusión de T0 o recuperación. E2 no requiere cambiar mapeo de errores fail-closed de Core ni reabrir B2/B3. Sí requiere no promover "se ejercitó lock" por la aserción aislada. La evidencia de operación debe diferenciar intento/apertura, resultado y objeto como en el criterio general §19, aunque P1 no es P0 ni exige el mismo actor T0 real.

### 22.5. Requisitos de futuro preflight P1a (sólo propuesta, NO RUN)

- **Bundle mínimo por entrada**: copia de los blobs exactos arriba con ubicación relativa ESM intacta; inventario y huellas cotejadas independientemente; sin checkout operacional, módulos extra, HOME Termux, CLI o credenciales. No reescribir import ni transformar tests. Host aislado y artefacto/version Node nativos exactos, no sustituir por bare V8/shims; determinar capacidades y procedencia, no asumir Javet. P1a-1 primero; P1a-2 en contexto limpio separado, no comparten estado de caché ni directorio. Cada ejecución requiere autorización explícita y su propio sobre de evidencia.
- **Runtime previo**: ESM estático/resolución relativa, top-level await, los ocho módulos nativos, global TextEncoder, globals/semántica JS relevantes, cwd y proceso/clock real (P1a-2), aserciones Node y errores reales. Descartar preload/loader/configuración externa no aprobada (Node CLI documenta NODE_OPTIONS/--import/--require; host embebido puede usar otro mecanismo, debe revisarse), fs mocked o reemplazado, polyfills para ocultar incompatibilidad. Verificar exactitud del entorno sin recolectar valores sensibles, no montajes/escrituras a NCS. Si no se puede inspeccionar bootstrap del host, UNKNOWN.
- **Recinto**: os.tmpdir resuelto materialmente debe ser absoluto y estar bajo un parent privado y dedicado del host lab, no compartido/modificable por T0 ni alias de store. Fijar política coherente de variables temporales antes de correr en host autorizado, verificar identidad/owner/permisos/realpath/mount de parent y root creado, ausencia previa de fixture/lock, sin symlinks/cambio de root ni acceso a archivos reales. Comprobar que un único mkdtemp produce el hijo esperado, mantener parent y root observables; no usar permisos añadidos al POCO. No tocar configuración ahora. No usar root reutilizado ni borrar un path si no se puede acreditar su pertenencia; detener ventana.
- **Evidencia externa al root de cleanup**: registrar fuente/run/identidades, logs, resultado/settlement real y capacidad de observación de operaciones (incl. acceso missing, mkdir/write/open/read/close/rm en P1a-2). Corroborar estado y cobertura antes del cleanup cuando sea posible con testigo confiable sin modificar código ni inyectar fs; el cleanup no puede borrar el único testigo. Para P1a-1, verificar que no hay I/O de store de mutación/lock; para P1a-2, verificar existencia de parent/root durante el camino, intento de apertura ausente DESPUÉS de adquirir/publicar lock, lectura/validación y liberación de su lock real. Si observación insuficiente, aserciones verificadas sólo significarían comprobación de salida/retorno, no paridad de I/O. Diferenciar errores de host/fixture, prueba y Core; ningún PASS sin resultado fresco. Un observador de host controlado podría ayudar sin probar R3 del POCO; no transferir resultados de un entorno al otro.
- **Término seguro**: probar exactamente el predicado limitado de cada test, capturar salida y error/estado de finalización del top-level await real; en runner embebido no asumir que resolución de import iniciada o console equivale a evaluación completada. Límite temporal externo documentado para fallo/hang, sin falsear aserción; si host/fixture desaparecen o hay I/O fuera de recinto, preservar evidencia/STOP y no reintentar/limpiar automáticamente. Después del cleanup verificar estado del parent y custodia de evidencia, no dar por hecho que force confirma ausencia anterior. No alterar tests o agregar harness sin autorización separada.

Fuentes primarias Node consultadas (28-dic-2026; documentación no certifica host futuro):
- https://nodejs.org/api/os.html#ostmpdir (precedencia de variables temporales y default).
- https://nodejs.org/api/fs.html (mkdtemp crea directorio único a partir de prefijo; rm recursive/force y ausencia); referencia exacta para comportamiento documentado histórico Node26.4.0: https://nodejs.org/download/release/v26.4.0/docs/api/fs.html.
- https://nodejs.org/api/cli.html (preload de módulos, --require/--import y NODE_OPTIONS).

### 22.6. Dictamen

P1a entrada mínima delimitada por 16 blobs totales y dos trayectorias, no "suite certificada" ni ejecución. P1a-E1/E2 son límites de cobertura para futuro testigo de host; no fallos operacionales confirmados. No se eligió runner/host, no se construyó bundle, no se ejecutó test ni se promovió P1. No autorizar ruta de ejecución hasta revisión de recinto/host y disposición explícita; utilidad sólo con evidence exacta. O0/P0-R3 sigue BLOCKING/UNKNOWN, R1/R2 revisión externa pendiente de recibir informe del paquete §21. No repetir §14/19/22 ni reejecutar Chronicle. Siguiente corte P0: recibir y adjudicar auditoría independiente. En P1a: una vez elegido host y con permiso, inspección read-only de capacidades/pins/configuración de recinto y criterios de observación, no ejecución por inferencia. Si no hay recurso factible, STOP en esa línea.

**Estado sin promoción:** P0-00…09 y P1 NOT-RUN; TH-01 B RATIFICADA/viabilidad UNKNOWN; M0 INCOMPLETE; authorization NOT_EVALUATED; protected effects STOP; UNKNOWN-STOP. P05 OPEN; B2/O4 y P07-C UNKNOWN/BLOCKING; B3 sin demostración; P08 RATIFIED/IMPLEMENTATION PENDING; P09/O7 OPEN/UNKNOWN; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL. Sólo BUILD/STATUS/HANDOFF, no código/tests/CI/workflows/main ni dispositivos.


## 23. P1a — CONTRASTE ESPECÍFICO CON CANDIDATO JAVET NODE: RELEASE FIJADA, LÍMITES DE LOADER Y CICLO ASÍNCRONO (2026-12-28)

Base lab `8ba377de4145b33687e45f5fbfc05393c0e9a8ea`, árbol `c5235498966175b52554f9db662822d91cc267c5`. Delta de investigación tras §22 mientras se espera revisor independiente. Se mantiene Javet Node como *candidato previo*, no selección ni reevaluación general de motores de §14.2. Consulta de documentación primaria y fuente pública por tag, exclusivamente lectura; no descarga de AAR/ejecutables, instalación, acceso POCO/Codespace, build, runner, test, CI, firma, cambio de configuración, código o gate. No incorporar Javet a A0 (prototipo Java puro de P0), ni M1/Core de forma operacional.

### 23.1. Identidad de release/source comprobada, artefacto aún UNKNOWN

GitHub API oficial de `caoccao/Javet`: release tag **6.0.5** publicado 2026-12-13T12:15:55Z, sin assets en la respuesta de release; Git ref tags/6.0.5 resuelve a commit `3e341887da8272f465efd58288f41c5fd8a927e9`, árbol `9692c403ca4b2514435cdc80efdd4591bffa68c3`, verificación GitHub del commit true según API (no equivalente a autenticación del AAR). Notas del proveedor 6.0.5 declaran Node v26.14.0 y V8 v15.9.128.65. Coincide con candidato anterior. El índice Maven Repository menciona javet-node-android 6.0.5 (14-dic); vista genérica Sonatype consultada mostraba 6.0.3, y vista Sonatype de versión exacta no accesible mediante búsqueda. No confundir metadata indexada con disponibilidad actual, bytes ni firma de artefacto. **AAR 6.0.5 y POM/Gradle metadata, dependencias transitivas, hashes, firma y ABI exactos no verificados.** No resolver latest ni sustituir por variante i18n/otra versión por oficio.

Para adjudicar documentación con índices Javadoc que mostraban revisiones distintas (algunas 6.0.2/6.0.3), se recuperaron 15 blobs Java del tag exacto y se cotejaron con árbol remoto no truncado. Referencias principales de esta revisión (no copiar fuente ajena al repo):

| Archivo en caoccao/Javet (tag fijado) | Blob |
|---|---|
| `src/main/java/com/caoccao/javet/enums/V8AwaitMode.java` | `6fdf99df5540195694eb853ec243766c2b994bc9` |
| `src/main/java/com/caoccao/javet/interception/jvm/JavetJVMInterceptor.java` | `5eecf97eac8787f5cc74abdb3ec0a3ce70a4da9d` |
| `src/main/java/com/caoccao/javet/interop/NodeRuntime.java` | `86945069a490186c8fa17b57bff406bf2a974933` |
| `src/main/java/com/caoccao/javet/interop/V8Runtime.java` | `cf19c73d04bd03dce78e521ef8ee7be382db6239` |
| `src/main/java/com/caoccao/javet/interop/executors/IV8Executor.java` | `293ece876e572fa738595578c7c18b5c34223ba9` |
| `src/main/java/com/caoccao/javet/interop/executors/V8FileExecutor.java` | `16d631ea532c8d4d40cf8ee89e46795b99e3d79f` |
| `src/main/java/com/caoccao/javet/interop/executors/V8PathExecutor.java` | `f2a103f38a5e25fbb6db3715cb1b9afd353b17cc` |
| `src/main/java/com/caoccao/javet/interop/options/NodeFlags.java` | `23bd61a777626bcb98d10ec5f64e0ac95884b9ad` |
| `src/main/java/com/caoccao/javet/interop/options/NodeRuntimeOptions.java` | `84e16fffc78fbf1ea37ae5ae56baca6fefc79535` |
| `src/main/java/com/caoccao/javet/node/modules/NodeModuleProcess.java` | `b661d350ce8e3b8e2d637e65cd502c769d087e59` |
| `src/main/java/com/caoccao/javet/values/reference/IV8ValuePromise.java` | `79d3c241d6ee0fa627dfb59b9cd7701f76d8e19c` |
| `src/test/java/com/caoccao/javet/values/reference/TestV8Module.java` | `9efd6cc9aa9d71e90934ace601059447578a47fc` |

Otros recuperados con SHA coincidente: V8Host, NodeModuleModule, TestNodeRuntime. No build ni pruebas de proveedor ejecutadas; lectura de tests upstream **no es resultado** de sus tests ni de Nexo.

### 23.2. Hallazgo material sobre entrada ESM — bandera de resolución no garantiza ejecución

Documentación Modularization 6.0.5 distingue dos rutas. `NodeRuntimeOptions.java` l35–53/72–85 confirma en fuente que `builtInModuleResolution` arranca false y setter mutable. Default utiliza resolución Java/Javet; según documentación builtins requieren resolver apropiado y los imports relativos requieren implementación custom, por tanto la entrada P1a (8 builtins, 9/14 módulos relativos) no está justificada con default. Con true usa resolución Node nativa, evita la capa Java custom pero pierde visibilidad de módulos gestionados por Javet; **no** constituye allowlist ni sandbox. Native resolver puede cargar módulos npm/relativos ordinarios, así que aislamiento del host y conjunto exacto son necesarios aun si el test no importa npm. Si la configuración cambia durante una ventana, preflight inválido. No resolver mediante mock, transformación ni fallback de pruebas.

**Nuevo dato de fuente upstream, no sólo documentación:** en el tag 6.0.5, `TestV8Module.java`:
- l145–160, prueba de moduleExecute con resolución Node espera excepción ante import inexistente; no valida un import de archivo existente.
- l165–207 (múltiples builtins y node:fs) y l213–229 (node:path): los tests intentan importar y comprobar resultados, **pero aceptan JavetExecutionException con mensaje no nulo** y los comentarios reconocen limitación de registro ModuleWrap. Un test upstream verde puede ser compatible con fallo de import; no es evidencia de soporte real de nuestros ocho módulos.
- l234–259: prueba compara gestión de módulo Javet y luego resolución Node; espera excepción al instanciar dependiente porque módulo previamente compilado por Javet no es visible/registrado como ModuleWrap. No mezclar ambos registros. Esto es clasificación por fuente de contrato esperado del test proveedor, no contraprueba ejecutada de archivos reales.

**HJ1 (CONFIRMED limitación documental/cobertura upstream; viabilidad P1a UNKNOWN/BLOCKING de selección):** incluso ruta true y setModule(true) no demuestra que un entrypoint gestionado/compilado por Javet esté correctamente registrado para cargar todo grafo Node. No asumir que un ejemplo simple del proveedor o resultado de CI significa que P1a puede correr. Exigir demostración material de **entrypoint ESM real, cargado por loader Node del host**, identidad/rutas de cada módulo y resultado de los ocho nativos sin fallback. Modalidad exacta de arranque de ESM en artefacto Android queda por diseñar y autorizar; una entrada de runner separada podría ser investigada bajo permiso, nunca alterar tests.

**Ruta no admisible por simple sustitución:** ambos tests tienen top-level await (l7+). Node v26.14.0 documentación CommonJS admite require(esm) sólo graph síncrono; TLA causa ERR_REQUIRE_ASYNC_MODULE. Cambiar a require directo no es solución. Javet documentación también advierte fallo de import() directo sin callback de loader; Node VM main-context default loader apunta al contexto principal y no está disponible para vm.SourceTextModule según documentación actual. No improvisar hook, vm, loader virtual, conversión CJS ni desactivar la restricción por inferencia. Evaluar una carga Node-native verdadera separadamente y registrar límites de identidad de contexto; no seleccionar ninguna de estas rutas aún.

### 23.3. Hallazgo nuevo sobre ruta/cwd y configuración global, delimitado a fuente tag

**HJ2 CONFIRMED comportamiento de fuente; fallo material CONDITIONAL:** `IV8Executor.java` l219–239 registra resourceName y, para Node, calcula absoluto, ajusta globals dirname/filename, configura require root y luego working directory. L232 comenta que allow-fs-read/allow-fs-write pueden impedir esa llamada; l234–235 captura Throwable y sólo registra error, retorna self. `NodeModuleProcess.java` l101–104 invoca `process.chdir`. Así, que executor retorne sin excepción no demuestra éxito de cambio cwd ni consistencia conjunta de require root, resource URL y contexto. Puede quedar configuración parcial si el cambio falla; no se ejecutó y no se asume comportamiento Android real. V8FileExecutor/ V8PathExecutor l56/54 usan resourceName; release 6.0.4 documentó correcciones previas de nombres sin directorio, path relativo, lectura de path/stream. No inferir verificación por usar 6.0.5. Proponer comprobar desde host materialmente identidad de entrypoint, ruta absoluta, resolución y cwd antes de cualquier carga, y adjudicar error de log aun si la llamada Java retorna normalmente. P1a usa paths de tmpdir, no depende de cwd para ruta absoluta del fixture si correctamente verificada, pero módulo/cwd/require root no deben apuntar al checkout real. No relajar permisos para evitar error, ni confiar en cwd como frontera.

**HJ3 CONFIRMED configuración inicial/diferenciación por alcance:** en `NodeRuntimeOptions.java` l35 hay un NodeFlags estático; `NodeFlags.java` l228–243 seal, l252–263 y l273–284 cambios de listas FS sólo si !sealed (setter puede devolver normalmente sin mutar cuando sellado). Documentación CLI Options 6.0.5 identifica esa configuración como global, sellada tras primer runtime; consoleArguments se configuran por instancia. Por tanto crear un runtime nuevo en mismo proceso **no demuestra** una política nueva o limpia; y un logger "opción aplicada" no prueba valor efectivo. Requiere acreditar proceso dedicado recién provisionado con política aprobada y verificada antes de arranque, no pool, snapshots, resetContext ni alternancia de root/policy en proceso compartido. No ampliar permisos de FS a múltiples raíces para superar esa restricción. Node permission model es defensa en profundidad de código confiable (ver §14.2), nunca aislamiento frente al actor hostil ni reemplazo de UID/MAC. No otorgar capacidades read/write reales ni pedir credenciales ahora.

### 23.4. Promesa de evaluación y cierre: separar completar, drenar, liberar y abortar

**HJ4 CONFIRMED API y limitación de interpretación:** Javet Best Practices 6.0.5 dice que módulo devuelve promesa y requiere impulsar loop; revisar fuente `V8Runtime.java` l535–562 (await() delega modo RunTillNoMoreTasks; boolean de await significa si hay más tareas, false también si runtime cerrado o modo V8). `V8AwaitMode.java` l26–48 diferencia NoWait/Once/TillNoMore; `IV8ValuePromise.java` l102, l243–265 expone resultado y estados fulfilled/pending/rejected; proveedor sugiere await loop e inspección, no equipara retorno con asentamiento de promesa. En particular **await false, executeVoid que retorna, o console.log no son éxito del test**. Un Java host puede retornar antes de concluir fs async y cleanup. Documentación Node ESM muestra TLA no resuelta provoca exit 13 en CLI Node; no asumir que se obtiene exit code 13 del mismo modo en motor JNI. P1a-1/2 requieren verificar promesa de evaluación exacta, asentamiento y finalización real de cada aserción y finally, con resultados y error text/stack ligados a fixture; no tomar un estado inicial de módulo ni "no tareas" como fulfilled. Una promesa pendiente sin tareas no es cumplimiento.

**HJ5 riesgo de cierre documentado, material UNKNOWN:** FAQ del proveedor describe callbacks asíncronos pendientes cuando contexto/interceptor Java ya se cerró y event loop se activa durante cierre; posible crash/corrupción; Best Practices también describe purge/stop cuando loop cuelga. Eso no se demostró en 6.0.5/Android con nuestros tests, pero no descartar como detalle de UI. No convertir eliminación de cola, stop, terminateExecution o reinicio en PASS ni reusar runtime después de ventana ambigua. No suprimir unhandled rejection ni marcarla manejada sin preservar como evidencia. Release 6.0.4 documenta correcciones previas de crash/guard al reset/close y cache module; no usar pool/snapshot ni asumir watchdog/reciclaje a prueba de I/O bloqueado. El límite temporal externo y el resultado final independientes de JavaScript son necesarios; cerrar sólo una vez resuelta evaluación, cleanup y custodia, o invalidar corrida si crash, pending, timeout, error de close o interrupción. No poner política operativa de recuperación ni matar proceso/dispositivo ahora.

### 23.5. Criterios de microvalidación de candidato (DOCUMENTAL, fuera de A0, sin scripts)

Antes de cualquier P1a-1/2 autorizados, y sólo si existe host lab distinto de T0, propuesta de controles sintéticos separados:
- **J1**: versión/runtime real/ABI/biblioteca, integridad de artefacto y fuente, registro completo de loader ESM y configuración efectiva. No AAR o deps no verificadas, no custom resolver, no lectura de módulos de HOME, no bridge Java/JVM/inspector, proxy de reflexión, classloader, interceptores de autoridad ni V8 snapshots/pool. `JavetJVMInterceptor.java` es una capacidad explícita de interop (registro l150+, documentación de acceso JVM); excluirla y cualquier binding que amplíe autoridad. No inferir ausencia por no usarla en test.
- **J2**: pequeño grafo sintético relativo en recinto privado con resolución exacta y los ocho builtins reales, módulo ESM correcto, TextEncoder real (top-level requiere), aserciones positivas y error de módulo ausente distinguibles; observar éxito y fallo de carga sin mocks ni cambiar tests Nexo. Validación de loader no certifica seguridad del host. Si ModuleWrap/entrada gestionada falla, guardar fallo y estado UNKNOWN para esa vía, no alternar resolvers durante corrida.
- **J3**: confirmar identidad real de ruta absoluta/cwd/parent/private tmp, flags efectivos al arrancar (global sealed), sin errores de setup registrados, proceso separado y sin acceso a NCS. No depender de éxito reportado de setter o de registrar os.tmpdir sin verificar materialmente. No activar permisos/grants nuevos en POCO.
- **J4**: control sintético positivo de evaluación asíncrona completada, otro con rechazo inequívoco, y un pendiente no resuelto clasificado UNKNOWN/abort según contrato de laboratorio. Controlar resultado de **promesa exacta**, no stdout ni boolean await; no inventar estado ni ocultar error. Probar por separado no ejecución de cleanup extra fuera de root. Sin daño o cambio de dispositivo.
- **J5**: observación de FS/cleanup y cierre de ventana, evidencia fuera de root; límite de ejecución real del host, testigo que confirme no "éxitos anticipados" ni fase de cierre ambigua. Si el host no satisface esto, no entrar a P1a y no declarar Nexo incompatible por fallo del instrumento.

Estos J1…J5 son controles propuestos de aptitud, no gates ni casos P0. No ejecutar ni escribir harness por esta decisión. Si se elige otro host por decisión futura, adaptar únicamente los requisitos observables, no hacer port ni repetir las 16 fuentes sin delta. No extrapolar resultados desktop a Android ni Javet al POCO real.

Fuentes de referencia:
- GitHub tag real: https://github.com/caoccao/Javet/tree/3e341887da8272f465efd58288f41c5fd8a927e9 ; release https://github.com/caoccao/Javet/releases/tag/6.0.5 (metadata verificada por API), notas https://www.caoccao.com/Javet/release_notes/release_notes_6_0.html
- Modularización, prácticas, CLI: https://www.caoccao.com/Javet/reference/resource_management/modularization.html ; https://www.caoccao.com/Javet/reference/tips/best_practices.html ; https://www.caoccao.com/Javet/tutorial/advanced/cli_options_in_node_js.html
- FAQ cierre: https://www.caoccao.com/Javet/faq/troubleshooting/why_node_js_crashes_when_being_closed.html
- Node 26.14.0 módulos/toplevel-await: https://nodejs.org/download/release/v26.14.0/docs/api/modules.html ; https://nodejs.org/download/release/v26.14.0/docs/api/esm.html . Node VM https://nodejs.org/api/vm.html (diferente versión documental, confirmar en artefacto).
- Metadata Maven no verificada de bytes: https://central.sonatype.com/artifact/com.caoccao.javet/javet-node-android ; https://mvnrepository.com/artifact/com.caoccao.javet/javet-node-android ; exacta 6.0.5 Sonatype no accesible en consulta web; tag confirmado separadamente.

### 23.6. Disposición

Nuevo resultado útil: release fuente exacta corroborada, pero Javet no puede promoverse a "host P1a listo" por docs del flag ni tests de proveedor que aceptan excepción. Loader verdadero, ModuleWrap, inicialización/ruta/policy efectiva, asentamiento y cierre son barreras de factibilidad material pendientes. No elegir Javet, no descartar que otra ruta Node-native pueda ser viable, no afirmar incompatibilidad del POCO. Se propone primero comprobar documentación/bytes de AAR/pins y existencia de host controlado con autorización acotada, antes de diseñar runner/promesas, no compilar P0/P1a. Auditor externo de R1/R2 aún pendiente §21, R3 sigue BLOCKING/UNKNOWN; P0/P1 NOT-RUN. TH-01 B RATIFICADA/viabilidad UNKNOWN; M0 INCOMPLETE; authorization NOT_EVALUATED; protected effects STOP; UNKNOWN-STOP. Gates restantes sin cambio. No repetir §14/19/22/23 ni pedir usuario interactuar mientras conduce. Sólo documentación, sin código, CI, tests, workflow, main, dispositivos ni dependencias modificados.
