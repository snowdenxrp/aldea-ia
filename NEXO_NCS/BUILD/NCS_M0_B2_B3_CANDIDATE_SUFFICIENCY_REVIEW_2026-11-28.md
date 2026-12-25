# NCS M0 — Evaluación de suficiencia de candidatos B2/B3 bajo decisiones ratificadas (2026-11-28)

**Tipo:** comparación técnica incremental; reutiliza la matriz Android/Termux del 2026-11-03 y la matriz O1–O9 reconciliada del 2026-11-26. No repite auditoría de código ni fingerprint.  
**Contrato:** P07 V2.2 + V2.3 ratificado; P05-C, P07-A, O6, APP-OWNER, retención de residuos y perímetro O7/P07 ratificados.  
**Resultado:** NINGÚN CANDIDATO INDIVIDUAL DOCUMENTADO DEMUESTRA B2 + B3 + DEPENDENCIAS.

## 1. Pregunta incremental

La comparación previa ya estableció que Node path APIs, dirfd/openat2, locks de kernel, lock files y SQLite resuelven dimensiones diferentes. Esta evaluación no repite sus descripciones: aplica las decisiones propietarias posteriores y pregunta si alguno satisface simultáneamente:

- **B2/O4:** cleanup/release solo afecta al objeto exacto atribuido a la operación; sustituto protegido intacto; APP-OWNER y seam interno real.
- **B3/O1/O2/O5:** BLOCKED persiste fuera del proceso y sobrevive a su terminación; nueva invocación descubre el estado sin inferir por PID/edad/ausencia; pérdida/sustitución/ilegibilidad/ENOENT nunca readmite.
- **O6:** salida de BLOCKED solo mediante expediente y decisión manual del propietario.
- **O7/P09:** todos los participantes declarados cubiertos pasan por la admisión; RAW se caracteriza sin atribuirle enforcement.
- **D4:** residuos ambiguos se retienen indefinidamente; no TTL, cuota ni purga automática.

## 2. Evaluación de suficiencia

| Familia | B2/O4 | B3/O1/O2/O5 | Resultado bajo decisiones vigentes |
|---|---|---|---|
| Node fs path-based (token + stat/fstat + unlink/rm por path) | No: check/use separado; el nombre puede resolver a sustituto; token no es APP-OWNER ni identidad del objeto eliminado | No: estado process-local o lock efímero no es cuarentena durable | **INSUFICIENTE** |
| dirfd/openat/openat2 | Ancla/restringe resolución, si syscall/binding están disponibles; no proporciona compare-and-unlink ni garantiza continuidad del nombre final | No aporta estado BLOCKED durable ni readmisión manual | **CANDIDATO DE RESOLUCIÓN, NO SOLUCIÓN B2/B3** |
| flock / fcntl / OFD lock | Puede serializar participantes que abren el mismo objeto y cumplen el protocolo; sustitución de path puede dividir participantes entre inodes; no atribuye por sí solo cleanup | Lock efímero se libera al terminar el proceso; no conserva BLOCKED | **CANDIDATO DE ADMISIÓN VIVA, NO CUARENTENA** |
| Lock file/directory con PID/token/TTL | Token y cleanup por nombre no vinculan la syscall al objeto validado | PID/edad/ausencia no pueden resolver ni readmitir según O2/O5/D2 | **INSUFICIENTE; no recuperar la propuesta de cleanup descartada** |
| SQLite/base transaccional | Puede ofrecer transacciones para su propio estado; no protege por sí sola el namespace externo ni la eliminación de sustitutos; sidecars/FS deben evaluarse | Podría persistir estado independiente del proceso si se diseña/configura y verifica correctamente; no demuestra automáticamente fsync, directory durability, O6 ni fail-closed ante path replacement | **CANDIDATO PARA ESTADO, NO SOLUCIÓN COMPLETA** |
| Composición dirfd/openat2 + lock de kernel + estado transaccional independiente | Podría combinar resolución restringida, serialización cooperativa y estado persistente; no elimina el gap de operación destructiva name-bound ni demuestra APP-OWNER | Podría alojar BLOCKED fuera del proceso, sujeto a orden de escritura, sincronización, crash cutpoints y descubrimiento independiente | **CANDIDATO COMPUESTO PARA INVESTIGAR; NO SELECCIONADO NI DEMOSTRADO** |

## 3. Hallazgo decisivo B2: la serialización no sustituye la atribución

La serialización de participantes COVERED puede impedir intercalaciones entre esos participantes si todos usan la misma frontera de admisión y el objeto de lock es estable. Eso no basta para ejecutar cleanup:

1. APP-OWNER debe vincular el objeto exacto a la operación admitida y su lifecycle.
2. El seam de V2.3 debe estar en la ruta real del producto, inmediatamente antes de la operación destructiva efectiva.
3. La evidencia debe mostrar que el syscall afectó al objeto atribuido, no solo que el path coincidía antes.
4. Si el actor/operación no está dentro del dominio COVERED demostrado, no se extrapola serialización. El resultado para RAW es caracterización.
5. Ante sustitución o atribución ambigua, el comportamiento conforme a D3/D4 es retener el residuo, no intentar una segunda limpieza por path.

Por tanto, el diseño no debe depender de una supuesta syscall POSIX portable de compare-and-unlink. Debe demostrar una secuencia segura dentro del modelo de actores ratificado o no ejecutar cleanup. No se afirma que el candidato compuesto ya resuelva el seam.

## 4. Hallazgo decisivo B3: lock vivo y cuarentena durable son estados distintos

- Un flock/fcntl/OFD lock es una propiedad de coordinación mientras se mantiene la referencia/lock; la terminación del proceso puede liberar esa exclusión.
- O1 requiere que el estado BLOCKED sobreviva a la terminación y sea observado por un proceso independiente.
- O2/O5 prohíben que PID muerto, edad, ausencia momentánea, ENOENT, sustitución o lectura fallida se conviertan en permiso de adquisición.
- O6 ya está resuelto: el mecanismo no puede reclasificar automáticamente. Solo el propietario, por incidente y antes de cleanup/readmisión, puede hacerlo.
- El registro durable y el lock de exclusión no deben confundirse. Una implementación candidata debe demostrar su orden: persistir BLOCKED, confirmar el nivel de persistencia reclamado, permitir la terminación del dueño y verificar la lectura independiente. Debe distinguir fsync de archivo, fsync de directorio, process crash y power-loss.

No se escoge una base de datos ni se autoriza un formato de estado. La composición sigue siendo hipótesis de investigación.

## 5. Dependencias que ningún candidato resuelve por sí solo

- **O7/P09:** cobertura de callers/writers y capacidades de afectar el perímetro; Lúmina/RAW-1 continúa en análisis de capacidad, sin confundir capacidad con uso observado.
- **O8/E2-E3:** fingerprint real del target y evidencia ambiental R1. No repetir el fingerprint histórico ni inferir kernel/syscall a partir de headers.
- **O9:** commit de negocio, resultado de release y readmisión deben seguir separados.
- **P01/P02:** raíz constitucional/canónica no queda decidida por una primitiva filesystem.
- **P05:** política y autoridad están ratificadas, pero enforcement durable y evidencia permanecen OPEN.

## 6. Decisión técnica de esta evaluación

1. Descartar Node path-based, token + unlink/rm y lock file/PID/TTL como solución suficiente.
2. Mantener dirfd/openat2 solo como candidato de resolución, sujeto a disponibilidad real y binding verificable.
3. Mantener flock/fcntl/OFD solo como candidato de admisión viva, no como cuarentena ni fencing universal.
4. Mantener un almacén transaccional independiente como candidato para persistencia BLOCKED, sin seleccionarlo ni introducirlo.
5. Permitir investigación de la composición, pero no llamarla arquitectura ni implementar hasta probar que satisface APP-OWNER, el seam B2, O1/O2/O5, D4 y el alcance COVERED/RAW.
6. Si ningún mecanismo demuestra esas propiedades, la salida correcta es conservar residuo, mantener BLOCKED/UNKNOWN y declarar M0 incompleto; no debilitar el contrato.

**Mecanismo seleccionado:** NINGUNO.  
**B2/O4:** UNKNOWN/BLOCKING.  
**B3/O1/O2/O5:** GAP / UNKNOWN.  
**P07-C:** UNKNOWN/BLOCKING.  
**P05:** OPEN.  
**P09/O7:** OPEN/UNKNOWN.  
**O8:** UNKNOWN.  
**O9:** PARTIAL.

## 7. No ejecución

No se modificó código, tests, workflows, configuración, PR #110/#111, Termux/POCO ni stores. No se ejecutaron tests, CI, syscalls, benchmark ni experimento filesystem. Esta evaluación no declara PASS, PASS_GATE, CI-VERIFIED, ESTABLISHED ni cierre de M0.


## 19. NCS-B2-RELEASE-RETRY-SUCCESSOR-RACE-01 — reproducción mínima del control de release (2026-12-22)

**Clasificación:** ABIERTO — defecto de flujo de control REPRODUCIDO en harness source-equivalent; integración contra el módulo real PENDIENTE. No es cierre de B2.

### Snapshot y anclas exactas

- Snapshot solicitado y verificado: rama `ncs-m0-p01g-contextual-loader-classifier-2026-12-19`, SHA `00525243e01bf0c82bc8b42b6441caee6faba8ef`.
- Se creó esta rama documental desde ese SHA: `ncs-m0-b2-lock-release-race-reproduction-2026-12-22`.
- `src/nexo/core/continuity-store-internal.mjs`, blob `129ece5a2cd3d7cbe05e6cdac1dc7be653eb46d7`; función `acquireLock()`, especialmente el cierre `release` (líneas 67–92).
- `tests/nexo/continuity-store.test.mjs`, blob `5c622a3c3bd95ba996b57e7ee7037f43e33f06da`; bloque de cleanup retry (líneas 406–501).
- `tests/nexo/support/continuity-test-support.mjs`, blob `b329cea29b63e8642a9d6b58aa29a248fd7af5ff`; expone la primitiva interna solo al ámbito de pruebas.
- `src/nexo/core/continuity-store.mjs`, blob `4a32531175ca42ea2bc34513d7be0fce640abd8c`; la fachada pública no expone `fsModule`. La inyección debe permanecer en el helper interno de test.

### Hallazgo de fuente

`release()` lee `owner.json` y compara el token antes del primer `fsModule.rm(lockPath, { recursive: true, force: true })`. Si ese primer `rm` lanza, el catch ejecuta un segundo `rm` sobre el mismo nombre sin volver a leer ni comparar el token. El nombre puede haber sido adquirido entretanto por un propietario sucesor.

Las pruebas actuales cubren fallo transitorio, `released_after_retry` y fallo persistente, pero no introducen un propietario B real entre el primer y segundo intento. La cobertura previa no demuestra que el sucesor permanezca intacto.

### Reproducción ejecutada

- Entorno de reproducción local: Node `v22.16.0`; filesystem real de un directorio temporal local.
- Se ejecutó un harness aislado que copia literalmente el control de flujo de release de las líneas 67–92 y usa un `fsModule` inyectado.
- Secuencia: A posee el lock; el primer `rm` inyectado elimina físicamente el directorio de A y luego devuelve `EACCES`; antes de propagar el error, el actor B crea el mismo directorio y publica un `owner.json` con token distinto; el catch de A reintenta `rm(lockPath)` sin revalidar; el lock de B desaparece.
- Resultado observado: `released_after_retry` con `initialCode: EACCES`; el directorio del propietario B ya no existe. El harness terminó con `REPRODUCED`.

**Límite de evidencia:** el harness fue source-equivalent, no importó ni ejecutó `createNexoContinuityStoreInternal()`. Por tanto, reproduce la vulnerabilidad del bloque de release bajo la intercalación especificada, pero todavía no es una prueba de integración del store ni una ejecución del test oficial del repositorio. No se modificó código de producción ni los tests existentes de `tests/nexo/**`. Se añadió un probe test-only aislado fuera de los globs de workflows: `scratch/ncs/b2-lock-release-successor-race.test.mjs`, blob `28db08b32fd8529bb48c492e0140895fb608199d`. El probe importa el módulo interno real, usa dos instancias del store y orquesta la sucesión mediante `fsModule`; todavía NO se ha ejecutado.

### Prueba de integración pendiente — única siguiente acción

Ejecutar un test focalizado contra `createNexoContinuityStoreInternal()` mediante el helper de test:
1. A inicia `initialize()` con `fsModule` inyectado.
2. El wrapper de A ejecuta el primer `fs.rm` real sobre el lock de A y después inicia B.
3. B usa una segunda instancia real del store con filesystem real y adquiere el mismo nombre; su wrapper de release pausa antes de su propio `rm`.
4. El wrapper de A devuelve `EACCES`; A entra al segundo `rm`.
5. Antes de liberar el wrapper de B, comprobar que el lock de B sigue presente y que su token no cambió.
6. Reanudar el release de B y limpiar exclusivamente el directorio temporal de la prueba.

**Oráculo:** el lock de B debe permanecer intacto tras el reintento de A. La predicción contra el snapshot actual es FAIL, pero no se declara fallo de integración hasta ejecutar este test contra el módulo real.

### Restricciones y estado

- No se modificó `src/`, tests, workflows, package scripts, Core, stores reales ni dispositivo.
- No se ejecutó `npm test`, CI ni el test de integración; el entorno de esta sesión no pudo clonar el repo (resolución DNS de GitHub no disponible) y no había runner remoto aislado accesible.
- No se disparó un workflow existente porque sus jobs ejecutarían una batería mayor que el único test autorizado.
- Este resultado no demuestra B3, ni durabilidad, ni ocurrencia en R1/POCO.
- **B2/O4: UNKNOWN / BLOCKING. B3/O1/O2/O5: GAP / UNKNOWN. B2+B3: UNKNOWN / BLOCKING. M0: INCOMPLETE.**
- No cambiar semántica de `ENOENT`, no corregir producción y no promover gates a partir de este resultado.



### 19.1 Probe de integración real preparado, pendiente de ejecución

- Archivo: `scratch/ncs/b2-lock-release-successor-race.test.mjs`.
- Blob remoto: `28db08b32fd8529bb48c492e0140895fb608199d`.
- Commit que lo añadió: `d0ab61a5a5f3d4b0613c2709117f3b49e256d9f6`.
- Importa `createNexoContinuityStoreInternal()` real desde `src/nexo/core/continuity-store-internal.mjs`.
- A y B usan instancias separadas del store. El wrapper de A elimina físicamente su lock y después lanza `EACCES`; B adquiere el mismo path con el store real y pausa su release; A reintenta; el test observa si el lock de B sigue presente antes de reanudar B.
- Comando focalizado: `node scratch/ncs/b2-lock-release-successor-race.test.mjs`.
- Oráculo: el lock de B debe seguir presente. En el snapshot actual se espera que la aserción falle si la carrera está activa.
- El archivo está bajo `scratch/ncs/`, fuera de los paths de los workflows revisados, para no disparar automáticamente suites más amplias que el test autorizado.

**Estado:** PROBE PREPARADO / NO EJECUTADO. La única ejecución completada sigue siendo el harness source-equivalent descrito en §19. No afirmar integración reproducida hasta ejecutar el comando anterior en un runner con el checkout exacto. No ejecutar `npm test` ni CI como sustituto de este test focalizado.


## 19.2 NCS-B2-PREDELETE-SUCCESSOR-SWAP-01 — segunda carrera TOCTOU reproducida contra el módulo real (2026-12-25)

**Clasificación:** ABIERTO / DEFECTO REPRODUCIDO EN PRUEBA FOCALIZADA CONTRA EL MÓDULO REAL. B2/O4 permanece UNKNOWN/BLOCKING. No es cierre de B2 ni prueba de explotación en R1/Termux.

### Snapshot y artefactos exactos

- Rama: ncs-m0-b2-lock-release-race-reproduction-2026-12-22.
- HEAD de evidencia del probe: 05b0d4ec7c0d0244fc4ebd125fa8f74622d65e3d.
- Commit que creó el probe: ec618b6a24ccc14e381e3422e8b6b9defa652b0c.
- Commit que ajustó el orden de aserciones: 05b0d4ec7c0d0244fc4ebd125fa8f74622d65e3d.
- Probe: scratch/ncs/b2-lock-release-predelete-swap.test.mjs.
- Implementación bajo prueba: src/nexo/core/continuity-store-internal.mjs, blob previamente identificado 129ece5a2cd3d7cbe05e6cdac1dc7be653eb46d7.
- Suite existente: tests/nexo/continuity-store.test.mjs, blob 5c622a3c3bd95ba996b57e7ee7037f43e33f06da.
- Probe anterior: scratch/ncs/b2-lock-release-successor-race.test.mjs; prueba la carrera posterior al primer rm ambiguo, distinta de esta sustitución anterior al primer rm.

### Procedimiento ejecutado por el propietario en Codespaces

1. Antes del pull, en checkout aa7c81a1...:
   - node scratch/ncs/b2-lock-release-successor-race.test.mjs → PASS: successor lock remained intact after A's ambiguous release failure.
   - node tests/nexo/continuity-store.test.mjs → OK: independent file boundary, strict load, conditional commit and stale-writer conflict.
   - git status --short → solo ?? package-lock.json.
2. Sin limpiar ni modificar el archivo no rastreado, se ejecutó:
   - git pull --ff-only origin ncs-m0-b2-lock-release-race-reproduction-2026-12-22
   - Resultado: fast-forward aa7c81a1..05b0d4ec; se incorporó únicamente scratch/ncs/b2-lock-release-predelete-swap.test.mjs (69 líneas).
3. Después del pull:
   - node scratch/ncs/b2-lock-release-predelete-swap.test.mjs
   - Resultado: FAIL esperado del probe diagnóstico en la primera aserción: actual: undefined, expected: 'B-successor-token', archivo línea 62.
   - Node v24.22.2.
   - Node termina con AssertionError: el token del sucesor B ya no está presente al inspeccionar owner.json.

### Intercalación que se reproduce

- A adquiere el lock y lee/valida el token de su owner.json.
- El wrapper de filesystem intercepta el cierre del handle usado para leer el owner.
- En ese punto, antes de que A llegue a su primer fs.rm(lockPath, { recursive: true, force: true }), el actor de prueba sustituye el directorio de lock y publica owner.json con token B-successor-token.
- A continúa y elimina por nombre de ruta el directorio que ahora contiene el owner de B.
- La lectura posterior del owner de B obtiene ENOENT; el probe transforma ese caso en null, por lo que la aserción observa undefined y falla frente al token esperado.

**Conclusión probatoria:** el módulo real permite que el release de A elimine el lock sucesor B cuando el directorio se sustituye después de la lectura/validación del token y antes del primer rm. Es una carrera distinta de la registrada en §19/§19.1, donde A realiza un primer rm ambiguo y el segundo rm elimina al sucesor. La corrección previa que suprimió el segundo borrado no resuelve esta ventana anterior al primer borrado.

### Interpretación y límites

- La prueba demuestra la intercalación controlada usando el módulo interno real y filesystem temporal inyectado en Codespaces.
- No demuestra que un actor no confiable pueda sustituir el lock en todos los modelos de amenaza ni que el escenario ocurra en R1/Termux. La alcanzabilidad depende de quién puede modificar el directorio de lock y de las garantías del perímetro filesystem.
- No demuestra B3, durabilidad de BLOCKED, crash consistency, power-loss safety ni fencing.
- No se cambió código de producción, tests bajo tests/nexo/**, workflows, package scripts, Core, stores reales ni dispositivo.
- No se ejecutó npm test, CI ni una batería amplia.
- No se declara CI-VERIFIED para 05b0d4ec...; la ausencia de un run/estado CI asociado no debe convertirse en PASS.
- El probe anterior y la suite principal pasaron en el checkout anterior aa7c81a1..., antes del fast-forward que añadió el nuevo scratch probe. No atribuir esos resultados al SHA 05b0d4ec... como ejecución exact-SHA.
- El usuario informó que, tras el pull, no volvió a mostrar git status; el último estado conocido antes del pull era ?? package-lock.json. No borrar, agregar ni modificar ese archivo por iniciativa propia.

### Hipótesis técnica: no seleccionar mecanismo todavía

La causa estructural es que el flujo hace una validación por contenido (token leído) y después una operación destructiva por nombre de ruta. Esas dos operaciones no están ligadas atómicamente a la misma identidad de objeto. Una segunda lectura del token seguida de otro rm mantiene una ventana TOCTOU y NO es solución aceptable. Tampoco asumir que rename, rmdir, inode checks, stat/fstat o un fencing token de aplicación proporcionan por sí solos compare-and-delete.

La evaluación previa de familias de mecanismos está en las secciones anteriores de este BUILD: dirfd/openat2 como candidato de resolución; flock/fcntl/OFD como candidatos de admisión viva, no cuarentena/fencing universal; almacenamiento transaccional separado como posible estado durable BLOCKED. No hay mecanismo seleccionado. No contradecir ni repetir esa matriz.

En la conversación del 2026-12-25 se identificó flock sobre archivo persistente como línea de investigación, no como solución aprobada. Node core no ofrece una API flock portable directa; se requiere evaluar cómo invocarlo (helper/proceso nativo), semántica del filesystem real y reemplazo del archivo. El usuario aún NO ha ejecutado en Termux: command -v flock; flock --version. No instalar paquetes, no tocar el dispositivo ni asumir que la disponibilidad del binario basta para probar el contrato.

### Estado y próxima continuidad

- B2/O4: UNKNOWN / BLOCKING.
- B3/O1/O2/O5: GAP / UNKNOWN.
- B2+B3: UNKNOWN / BLOCKING.
- P07-C: UNKNOWN / BLOCKING.
- M0: INCOMPLETE.
- authorization: NOT_EVALUATED; protected effects STOP; UNKNOWN-STOP.
- No corregir src/ ni promover gates a partir de este hallazgo. El permiso previo de trabajo M0 no autoriza seleccionar o implementar una primitiva nueva sin reconciliar el contrato y obtener autorización específica aplicable.

**Siguiente acción única sugerida:** continuar la investigación read-only de la primitiva de lock y del modelo de amenaza, reutilizando las secciones previas de este BUILD. Si se decide comprobar el entorno R1, pedir únicamente la salida de command -v flock; flock --version en Termux; no instalar nada. Antes de cualquier cambio de runtime, documentar una operación que vincule exclusión, identidad estable y liberación sin borrado por nombre, y someterla a revisión independiente.

**No repetir:** no volver a ejecutar el harness source-equivalent de §19; no repetir el probe b2-lock-release-successor-race.test.mjs ni la suite principal mientras sus blobs no cambien; no volver a ejecutar el probe pre-delete-swap salvo cambio de implementación o de blob; no rehacer la intercalación ya reproducida. La siguiente prueba debe verificar una solución candidata nueva, no redescubrir estos dos defectos.
