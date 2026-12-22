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


## DELTA PRIORITARIA — P07 V2.2+V2.3 RATIFICADO; B1/O8 CAPTURA EVALUADA; P01-G CI (2026-12-05)

### Precedencia normativa corregida
La frase histórica en esta rama que dice que P07 V2.3 no está autorizado queda SUPERADA por la decisión expresa del propietario:
- Ratificación P07 V2.2 + delta V2.3: blob `3bcdcc4e547ea4e59deb8a794e8eb48e158e1e94`, rama `ncs-m0-p07-v22-v23-final-ratification-review-2026-11-27`, HEAD verificado `c8bc045f1eabd584090f99e9c8092f80df433b60`.
- Decisiones P07-A / O6 / APP-OWNER / retención indefinida: blob `6cc5b21448abc3d31e284aebda0d1b7be3e32514` en la misma rama.
- Perímetro protegido O7/P07: blob `ddb026275b64027f9fc95aab3861ed0614143c34`.
La ratificación es documental y no selecciona mecanismo, no declara COVERED a ningún actor sin evidencia y no cierra P05/P07/P09/O7/O8/E2/E3. Mantener `authorization: NOT_EVALUATED`, commissioning/protected effects STOP y UNKNOWN-STOP.

### Captura read-only B1/O8 del 2026-12-05 — efecto clasificatorio
Se reutiliza la captura ya preservada en el handoff §9.10; no repetirla:
- Target `$HOME/.nexo-continuity.json`: `st_dev=65109`, `st_ino=626506`, regular/no-symlink en checks anterior/posterior, modo `0600`, UID/GID `10378:10378`, tamaño 283; tupla observada igual antes/después.
- Filesystem/mount: f2fs, bloque 4096, mount ID 11996, parent 10617, device 254:85, mountpoint `/data`, opciones `rw,nosuid,nodev,noatime`, super options incluyen `fsync_mode=nobarrier` y `barrier`; namespace `mnt:[4026536145]`.
- Entorno: Android 16/API 36; POCO fingerprint `POCO/rodin_global/rodin:16/BP2A.250605.031.A3/OS3.0.304.0.WOJMIXM:user/release-keys`; kernel `6.6.118-android15-8-ge56cf6b09cca-ab15511674-4k`; UID/GID 10378; SELinux `u:r:untrusted_app_27:s0:c122,c257,c512,c768`; Node 26.4.0 arm64; CapEff 0; seccomp 2.
- La captura no leyó bytes/contenido ni realizó escrituras. No está ligada retrospectivamente al SHA/ventana de publicación del 2026-11-02; no demuestra continuidad histórica R-OBJ/R-NAME, identidad del objeto coordinador, fsync(file)/fsync(directory), crash ni power-loss.

**Clasificación:** fingerprint actual del target = evidencia parcial nueva; B1 sigue UNKNOWN porque no liga identidad del coordinador ni continuidad R-OBJ/R-NAME en operaciones relevantes. O8 sigue UNKNOWN porque falta vínculo al SHA/ventana del despliegue y cobertura completa de actores/permisos. B5 sigue GAP/UNKNOWN; no inferir durabilidad de las opciones de montaje.

### P01-G — CI de rama aislada, sin transferencia de gate
En la rama separada `ncs-m0-p01g-f1-f3-correction-2026-11-30`, GitHub Actions run [47481071757](https://github.com/snowdenxrp/aldea-ia/actions/runs/47481071757) terminó SUCCESS en exact branch HEAD `d59e2b14f5870470da7dc72d9b5a42a75ad7f263`; `npm test`, guard P01-G independiente y bounded temporary cleanup fueron SUCCESS. Este resultado no se atribuye a SHA `1207d091...`, no se transfiere a la rama activa de cierre ni cierra P01-G sin sus restantes criterios de aceptación.

### Siguiente unidad / no repetición
- Reutilizar la captura B1/O8; no repetir el fingerprint ni solicitar otra ronda genérica de Termux.
- Continuar evaluación documental de la composición candidata contra B2/B3 y los criterios ratificados, sin seleccionar mecanismo por inferencia. La revisión de suficiencia existente concluyó que ningún candidato individual demuestra B2+B3+dependencias y que la composición dirfd/openat2 + lock de kernel + estado transaccional sigue siendo solo hipótesis de investigación.
- No iniciar implementación B2/B3 ni operaciones en Termux/POCO, objeto protegido, bootstrap, cleanup, readmisión, commissioning o efectos protegidos sin autorización específica.
- Gates sin promoción: P05 OPEN; P07-C UNKNOWN/BLOCKING; P09 OPEN/UNKNOWN; O7 UNKNOWN/OPEN; B1 UNKNOWN; B2/O4 UNKNOWN/BLOCKING; B3/O1/O2/O5 GAP/UNKNOWN; B5 GAP/UNKNOWN; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL; NCS M0 INCOMPLETE.

---



## DELTA INCREMENTAL — PRUEBA DE COMPOSICIÓN B2/B3 Y CONDICIONES DE REFUTACIÓN (2026-12-05)

**Base exacta:** rama `ncs-m0-active-closure-2026-11-28`; documento previo blob `1843fc48075738d42b65f285c8b85f43c29af706`; HEAD de rama comprobado antes de esta actualización: `657d3ddd3d08798389150216d497017680fb0793` (compare remoto: identical, 0 ahead / 0 behind).  
**Tipo:** evaluación documental derivada de los contratos ratificados, la revisión de suficiencia y la trazabilidad O7/P07-C/P05 ya existentes. No reaudita código, no repite captura y no selecciona ni implementa mecanismo.

### 8.1 Descomposición funcional obligatoria

La composición solo puede evaluarse como tres planos distintos; ninguno hereda automáticamente las garantías de los otros:

| Plano | Componente candidato | Garantía que podría aportar | Lo que NO demuestra |
|---|---|---|---|
| Resolución/identidad de ruta | dirfd + openat2 (si syscall, flags y binding se verifican en el target) | Anclar la resolución a un directorio y restringir escapes/symlinks durante la apertura | Identidad APP-OWNER, continuidad R-NAME hasta cleanup, ni eliminación condicionada al fd |
| Exclusión viva | lock kernel por descriptor | Serializar procesos que abren el mismo objeto de lock y cumplen el protocolo | Fencing de escritores que no toman el lock, identidad del objeto protegido o BLOCKED durable |
| Estado posterior a crash | almacén transaccional persistente, todavía sin seleccionar | Registrar estado fuera de la memoria del proceso y permitir lectura independiente | Durabilidad real sin orden de sincronización demostrado; autoridad O6; protección del namespace externo |

La operación destructiva final continúa siendo el seam crítico: una operación del tipo `unlinkat(dirfd, basename)` sigue seleccionando el objeto por nombre dentro del directorio anclado. El dirfd reduce la ambigüedad del directorio, pero no transforma el basename en una referencia al inode previamente inspeccionado. En el diseño actualmente descrito no existe una primitiva compare-and-unlink ligada al descriptor cuya semántica y disponibilidad estén demostradas en Android/Termux.

**Consecuencia B2:** no se puede aprobar cleanup solo por combinar dirfd y lock. Antes de cualquier cleanup destructivo tendría que demostrarse que (a) APP-OWNER atribuye el objeto exacto y su lifecycle; (b) el seam real del producto está inmediatamente ligado a la operación destructiva efectiva; y (c) ningún actor relevante puede sustituir o alterar el nombre entre la última comprobación y el syscall. Si esa exclusión no se demuestra, la única salida conforme es retener el residuo y permanecer UNKNOWN/BLOCKED. No se autoriza sustituir la brecha con stat/fstat seguido de unlink, token, hash, PID o inspección posterior.

### 8.2 Cobertura O7/P09: condición previa de la exclusión

El lock de kernel solo puede servir como exclusión para el conjunto de participantes que efectivamente convergen en él. La trazabilidad existente ya registra capacidades RAW-1/RAW-2 que pueden operar mediante rutas de archivo configurables sin que la admisión común esté demostrada; el uso sobre el objeto real no está observado y no debe inventarse.

Por tanto:
- No afirmar que el lock serializa a todos los escritores.
- No convertir la clasificación RAW en enforcement.
- No extrapolar la cobertura de callers P09 a todos los actores O7.
- Mientras quede un actor relevante con capacidad de afectar el perímetro y sin clasificación/enforcement suficiente, el lock no puede ser presentado como fencing completo.
- Una futura demostración de cobertura tendría que identificar cada ruta de escritura y mostrar su convergencia obligatoria en la admisión, o demostrar una barrera de permisos/aislamiento efectiva para el actor excluido. El mero hecho de que una ruta no apareciera activa en una captura no satisface esa condición.

**Estado derivado:** O7/P09 sigue siendo una dependencia bloqueante de cualquier claim de exclusión universal dentro del perímetro ratificado. No se reabre el inventario: se reutiliza la trazabilidad ya preservada.

### 8.3 B3: secuencia mínima que una futura propuesta tendría que probar

Sin escoger formato, base de datos ni primitiva, cualquier diseño de estado debe probar como mínimo esta semántica:

1. **Antes de cualquier efecto protegido:** la admisión viva está adquirida y el estado persistente que representa la operación en curso quedó confirmado al nivel de durabilidad que se reclama.
2. **Durante la operación:** el registro no depende de memoria del proceso dueño; la exclusión viva y el estado persistente son mecanismos distintos.
3. **Terminación inesperada:** si el proceso muere con operación en curso, una invocación independiente interpreta el estado inconcluso como BLOCKED/UNKNOWN; la liberación automática del lock no habilita readmisión.
4. **Release ambiguo:** si la operación destructiva, el resultado de release o la persistencia del resultado son inciertos, se conserva el residuo y el estado permanece BLOCKED/UNKNOWN.
5. **Lectura posterior:** ausencia, ENOENT, sustitución, corrupción, ilegibilidad o incompatibilidad del registro no equivalen a estado limpio y no disparan inicialización automática.
6. **Reclasificación:** salir de BLOCKED requiere expediente por incidente y decisión manual del propietario conforme a O6; ninguna transacción, PID, lock, edad o token puede ejercer esa autoridad.
7. **Separación O9:** resultado de negocio, resultado de release y elegibilidad/autorización de readmisión se registran y deciden por separado.

Los puntos de corte que deben distinguirse son: crash antes de confirmar el estado de operación en curso; crash después de confirmarlo pero antes/durante el efecto; crash después del efecto pero antes de registrar su resultado; y crash durante la persistencia del resultado. La prueba tendría que cubrir lectura independiente y sincronización de archivo/directorio según el contrato. Un test de proceso no demuestra power-loss; invocar fsync no demuestra por sí solo durabilidad física universal.

**Consecuencia B3:** un almacén transaccional es candidato para representar el estado, no prueba de B3. Si no puede demostrarse la persistencia requerida en el filesystem/target concreto, el sistema no puede degradar el claim: conserva UNKNOWN/BLOCKED. La captura f2fs del 2026-12-05 no resuelve esta obligación y no se repetirá como si fuera una prueba de crash.

### 8.4 Orden de dependencias y criterio de avance

La composición no debe implementarse ni probarse como un paquete monolítico. El orden lógico de suficiencia es:

1. **Identidad y perímetro:** B1/P07-A y activo/auxiliares definidos, sin ambigüedad de root/namespace.
2. **Cobertura:** O7/P09 demuestra qué participantes están COVERED y cuáles son RAW; ningún claim universal antes de resolver los actores que pueden afectar el activo.
3. **Admisión:** solo entonces puede evaluarse si un lock por descriptor serializa realmente a los participantes COVERED.
4. **Operación B2:** APP-OWNER y seam real prueban atribución del objeto afectado; si la sustitución no puede prevenirse dentro del modelo de actores, no se ejecuta cleanup.
5. **Estado B3:** registro persistente, crash cutpoints, lectura independiente, fail-closed y sincronización se prueban separadamente.
6. **Integración:** O9 mantiene separados commit de negocio, release y readmisión; P05/P07 solo se reevalúan con evidencia de cada obligación.

No se afirma que el orden sea una nueva autorización de implementación. Es una dependencia de prueba para evitar que un resultado parcial (por ejemplo, openat2 disponible o flock funcional) se presente como suficiencia compuesta.

### 8.5 Condiciones de refutación del candidato compuesto

La composición queda descartada como solución suficiente —aunque sus componentes funcionen aisladamente— si se demuestra cualquiera de estas condiciones:

- un actor relevante puede mutar el objeto o namespace sin pasar por la misma admisión y sin una barrera efectiva que lo excluya;
- dos participantes pueden adquirir locks sobre objetos distintos a través del mismo nombre lógico;
- la operación destructiva puede afectar un sustituto distinto del objeto APP-OWNER atribuido;
- un crash libera el lock y permite readmisión sin consultar estado persistente confirmado;
- el registro ausente, ilegible, sustituido o corrupto se interpreta como limpio, se recrea automáticamente o permite adquirir;
- el estado BLOCKED no sobrevive al nivel de fallo que el sistema afirma tolerar;
- la ruta de release permite cleanup cuando la atribución es ambigua o cuando el objeto protegido sufriría desplazamiento/nlink no permitido.

Si cualquiera aparece, no se busca un fallback más débil. Se retiene el residuo, UNKNOWN/BLOCKED y M0 INCOMPLETE.

### 8.6 Dictamen incremental

- **B2/O4:** continúa UNKNOWN/BLOCKING. dirfd/openat2 + lock no demuestra APP-OWNER ni el seam destructivo replacement-safe.
- **B3/O1/O2/O5:** continúa GAP/UNKNOWN. el almacén transaccional no está seleccionado y su durabilidad/crash behavior no está probado.
- **O7/P09:** continúa UNKNOWN/OPEN; el lock solo podría cubrir participantes demostrablemente convergentes.
- **B5/O8:** continúa GAP/UNKNOWN; no se infiere durabilidad desde el fingerprint/mount actual.
- **Mecanismo seleccionado:** NINGUNO.
- **Próxima acción única:** construir una matriz de obligaciones y evidencia por cada seam B2/B3 usando los oráculos ratificados ya existentes, y determinar si existe una vía verificable sin operación name-bound insegura. Si no existe, registrar imposibilidad dentro de R1 y mantener STOP, sin implementar.

**No repetición:** no rehacer fingerprint, censo O7/P09, auditoría del snapshot `d8b5ca8`, comparación general de familias, ni pruebas Termux/POCO. No tocar código, tests, workflows, PR #110/#111, stores ni dispositivo. Esta delta no declara PASS, TESTED, CI-VERIFIED, ESTABLISHED ni cierre de gate.


## DELTA — MATRIZ SEAM → ORÁCULO → EVIDENCIA B2/B3 (2026-12-05)

**Fuentes normativas usadas:** P07 V2.2 matriz/oráculos blob `26404e70d39b3fd29ecfe56e0965917d973bac68`; P07 V2.3 delta de matriz/oráculos blob `39c59981a6036bb4f902560ffc9d756499174abe`; ratificación propietaria V2.2+V2.3 blob `3bcdcc4e547ea4e59deb8a794e8eb48e158e1e94`; decisiones P07-A/P05-O6/APP-OWNER/residuos blob `6cc5b21448abc3d31e284aebda0d1b7be3e32514`. Las matrices V2.2/V2.3 fueron recuperadas de la rama documental `ncs-m0-o7-p07c-traceability-2026-11-27`; las ratificaciones, de `ncs-m0-p07-v22-v23-final-ratification-review-2026-11-27`. Son fuentes contractuales, no evidencia de ejecución.

### 9.1 B2/O4 — seams de atribución y operación destructiva

| Obligación / seam | Oráculo ratificado reutilizable | Evidencia necesaria para el seam real | Resultado que NO cierra B2 |
|---|---|---|---|
| FS-OWNER vs APP-OWNER | P07-04 | Fixtures separados para owner record ausente, parcial, ilegible, corrupto y ajeno; identidad del objeto, operación admitida, rol y lifecycle vinculados | UID/GID/mode, token, nombre o hash aislados; detección/STOP |
| Última verificación → syscall destructiva | P07-05 | Seam interno del producto en el orden real; actor B clasificado antes (COVERED/RAW); fd, R-OBJ/R-NAME, namespace, syscall/flags/errno y centinela antes/después | Hook externo, stat→unlink, fstat→unlink(path), barrera sin prueba de orden interno |
| Error/handler y pérdida de atribución | P07-06 | Matriz cutpoint × handler × fd original/no fd/fd ajeno × actor; demostrar qué objeto elimina el handler | Suponer que el handler borra el objeto creado porque conserva el token o nombre |
| Temporal preexistente/huérfano | P07-07 | Procedencia del objeto y rol/lifecycle demostrados; si no, retención indefinida | Adoptar por PID, edad, timestamp, tamaño, hash o token |
| Sustitución de raíz/ancestro | P07-16 | R-OBJ y R-NAME separados; RT-A/RT-B, centinela, inventario namespace y actor class; distinguir DETECTION_ONLY de SERIALIZATION/PREVENTION | Conservar dirfd mientras el nombre aprobado resuelve a otra raíz; detectar y parar sin prevenir |
| Destino preexistente de publicación | P07-18b | Centinela B con fd/hash/identidad/nombre/nlink; source A atribuida; rename normal y RENAME_NOREPLACE en subcasos separados | Atomicidad/visibilidad de rename como sustituto de protección del destino |
| Temporal de copia y cleanup | P07-19 | Fallo real → sustitución por B → cleanup de A, en ese orden dentro del producto; A-temp/Library-temp/B-sentinel y API/syscall exactas | Documentación general de Node/libuv, spy externo o seam no observable |
| Hardlinks y autoridad sobre cada nombre | P07-21 | n1/n2/fd/dev/ino/nlink por separado; Caso B debe preservar el nombre ajeno y su baseline | Que n2 siga accesible o el hash permanezca igual después de borrar un nombre ajeno |

**Criterio B2:** el producto debe demostrar prevención o serialización suficiente para el alcance completo, con APP-OWNER y syscall efectiva atribuidos. `SERIALIZATION`, `RETENTION_VERIFIED` o `DETECTION_ONLY` pueden ser resultados intermedios, pero no satisfacen automáticamente P07-C. Actor RAW se caracteriza por separado; no se reclama enforcement frente a RAW sin evidencia específica.

### 9.2 B3/O1/O2/O5 — seams de crash, estado y readmisión

| Obligación / seam | Oráculo ratificado reutilizable | Evidencia necesaria | Resultado que NO cierra B3 |
|---|---|---|---|
| Estado en curso y process crash | P07-09 + O1 | Estado persistente de operación en curso confirmado antes de efectos; cutpoint alcanzado; harness envía SIGKILL, confirma reaping y una invocación independiente lee el estado | Fixture parcial sembrado, proceso muerto sin reaping, lock ausente o estado solo en memoria |
| Ciclo de vida de lock | P07-13 | Comparación separada flock/F_SETLK/F_OFD_SETLK, fd dup/heredado/independiente y proceso hijo vivo; identificar cuándo se libera la exclusión | Interpretar liberación de lock como autorización de readmisión o como BLOCKED durable |
| Persistencia de archivo/directorio | P07-20 + P07-09 | Evidencia diferenciada de write, fsync(file), rename/publicación y fsync(directory), con errores/cutpoints observables | Llamar fsync sin demostrar syscall/resultado, usar process crash como power-loss, inferir durabilidad desde f2fs/mount flags |
| Estado ausente/sustituido/ilegible/corrupto | O2/O5 | Pruebas independientes para cada condición; todas deben producir UNKNOWN/BLOCKED y no inicializar estado limpio | ENOENT como no_owned/clean, recreación automática, PID muerto, TTL, edad o lock ausente |
| Autoridad para salir de BLOCKED | O6/G5 | Expediente por incidente y decisión manual explícita del propietario antes de readmisión/cleanup | Transacción, daemon, token, operador automático o éxito de recuperación ejerciendo autoridad |
| Separación de resultados | O9a–O9c | Registro y decisión separados para commit de negocio, resultado de release y elegibilidad/autorización de readmisión | Un único booleano `released/clean` que fusione las tres preguntas |
| Residuos ambiguos | D4 | Evidencia de retención indefinida; presión de espacio detiene y solicita revisión | TTL, cuota, purga automática o cleanup por conveniencia |

**Criterio B3:** el estado persistente debe sobrevivir a la terminación del dueño, ser leído por proceso independiente y fallar cerrado ante ausencia, sustitución, corrupción o ilegibilidad. La durabilidad reclamada debe limitarse exactamente al nivel probado (process crash, restart, filesystem recovery o power-loss); no mezclar esos niveles.

### 9.3 Interpretación conjunta y secuencia de prueba

1. P07-04/05/06/07 fijan atribución y el seam B2; P07-16/18b/19/21 prueban sustitución, namespace, destino, temporal y nombres múltiples.
2. P07-09/13/20 caracterizan crash, ciclo de vida de locks y persistencia; O1/O2/O5/O6/O9 fijan el comportamiento de estado, autoridad y readmisión.
3. O7/P09 debe demostrar qué actores convergen obligatoriamente en la admisión antes de convertir SERIALIZATION en base de gate. Los RAW permanecen caracterización, no cobertura implícita.
4. B1/O8/B5 debe fijar el target y el nivel de durabilidad aplicable. La captura del 2026-12-05 es solo fingerprint parcial y no se repite.
5. Solo después de resolver esas dependencias puede evaluarse el resultado compuesto. Ningún PASS_CARAC, DETECTION_ONLY, RETENTION_VERIFIED o SERIALIZATION parcial se eleva por sí solo a PASS_GATE.

**Dictamen de la matriz:** no existe todavía evidencia de producto para ninguno de estos seams en el target actual. La matriz hace explícita la evidencia futura requerida; no cambia los gates ni autoriza harness, tests, CI, syscalls, Termux/POCO, cleanup, readmisión o efectos protegidos. Mecanismo seleccionado: NINGUNO. NCS M0: INCOMPLETE.


## DELTA — FRONTERA DE VIABILIDAD: SERIALIZACIÓN COMPLETA VS. COMPARE-AND-UNLINK (2026-12-05)

Esta precisión evita dos conclusiones extremas incorrectas: (a) afirmar que dirfd/openat2 por sí solo hace seguro cleanup; y (b) afirmar que B2 es imposible únicamente porque no se haya identificado una syscall portable compare-and-unlink.

### 10.1 Vía teórica admisible para B2

P07 V2.3 permite que `SERIALIZATION` contribuya a PASS_GATE únicamente cuando el alcance completo del claim está demostrado. Por tanto, una operación name-bound no queda automáticamente descartada si el producto demuestra que **todos** los actores capaces de modificar el nombre/namespace relevante están serializados por la misma frontera durante toda la ventana crítica: última verificación → syscall destructiva. La prueba debe estar en el seam real y conservar APP-OWNER, R-OBJ/R-NAME y centinelas.

Esto es una condición estricta, no una aprobación del diseño actual. Requiere simultáneamente:
- identidad estable del objeto de lock y ausencia de división entre locks distintos bajo el mismo nombre (P07-12);
- ciclo de vida y referencias fd completamente caracterizados (P07-13);
- todos los participantes que pueden alterar el namespace dentro de la admisión, o una barrera efectiva demostrada para los demás;
- actor class fijada antes de cada subcaso; RAW se caracteriza y no hereda enforcement;
- seam interno instrumentable para P07-05/06/19 y prueba de que la syscall afectó el objeto atribuido.

El lock de kernel puede contribuir a la serialización de participantes COVERED, pero no impone cumplimiento a un actor que no lo adquiere. dirfd/openat2 puede anclar resolución, pero no sustituye la exclusión de mutadores ni demuestra R-NAME. Si cualquiera de las condiciones falla, la vía SERIALIZATION no está disponible para ese claim; se retiene el residuo.

### 10.2 Estado actual frente a esa vía

La trazabilidad O7/P09 ya documenta RAW-1/RAW-2 como capacidades estáticas de escritura por rutas configurables sin admisión común demostrada. No se afirma que hayan modificado el store real; sí impiden afirmar hoy que todos los escritores relevantes son COVERED. La captura puntual sin alias activo no elimina la capacidad estática ni prueba exclusión sostenida.

Por tanto, la composición no está refutada como posibilidad abstracta, pero **no es actualmente suficiente ni implementable como garantía B2** con la evidencia disponible. La dependencia bloqueante no es simplemente “falta probar flock”: es demostrar cobertura/enforcement del perímetro y el seam destructivo real bajo esa cobertura.

### 10.3 B3 es una obligación separada

Aunque se demostrara serialización B2, eso no satisface B3. La terminación libera la exclusión viva según la semántica del lock; una invocación independiente debe encontrar un registro persistente de operación inconclusa/BLOCKED y no inferir permiso a partir de la liberación. El almacén transaccional solo sería suficiente si demuestra orden durable, cutpoints, lectura independiente y fail-closed ante pérdida/sustitución/ilegibilidad. O6 permanece manual y O9 conserva separadas las tres decisiones.

### 10.4 Decisión incremental

- **B2:** viable solo condicionalmente mediante prevención o SERIALIZATION completa y demostrada. El estado actual O7/P09 y los seams no satisfacen esa condición; B2 permanece UNKNOWN/BLOCKING.
- **B3:** independiente de B2; sigue GAP/UNKNOWN hasta evidencia de estado durable y crash/recovery conforme a O1/O2/O5/O6/O9.
- **No seleccionar:** no hay base para elegir dirfd/openat2, flock/OFD ni SQLite; ninguno se ha validado en el target ni frente al perímetro completo.
- **No implementar:** mantener el límite documental actual mientras B1/B5/O7 y los seams sigan abiertos.

Esta precisión no cambia ningún gate ni autorización. No declara imposibilidad absoluta, no autoriza pruebas y no crea una alternativa más débil.


## DELTA — COBERTURA DE ACTORES: CONDICIÓN NO SATISFECHA CON LA EVIDENCIA EXISTENTE (2026-12-05)

Se aplica la matriz anterior a la trazabilidad O7/P07-C/P05 ya existente; no se repite el inventario.

Fuente canónica: `NEXO_NCS/BUILD/NCS_M0_O7_P07C_P05_TRACEABILITY_EVALUATION_2026-11-27.md`, blob `b9e31dbf128992818ca829214a1404d3879dec30` (snapshot de código declarado `d8b5ca8720908d926acc18130614cce132a43b5d`). Esa evaluación clasifica:
- RAW-1 (`scripts/assistants.mjs`): capacidad estática confirmada para dirigir `fs.writeFile()` al path Continuity mediante `NEXO_LUMINA_MEMORY_PATH`; admisión común no demostrada; uso sobre el objeto real no observado.
- RAW-2 (`scripts/simulate.mjs` / `persistState()`): capacidad estática confirmada para persistir a un path suministrado; caller de producción y admisión común no demostrados.
- Callers Nexo de Continuity: varias queries path-based y seams de Chronicle sin admisión común demostrada en la evaluación.
- Loaders dinámicos/consumidores externos: UNKNOWN bajo el límite P09 ratificado.

### 11.1 Resultado de la prueba de cobertura

Con esta evidencia no puede afirmarse que todos los actores capaces de afectar el perímetro estén COVERED ni que exista una barrera efectiva que impida a RAW-1/RAW-2 alcanzar el activo. La ausencia de uso observado en una captura no elimina la capacidad estática ni demuestra exclusión sostenida. El lock por descriptor, incluso si se demostrara funcional, no serializaría rutas que no lo adquieren.

**Resultado:** la precondición de SERIALIZATION completa para B2 no está satisfecha. Esto no prueba que sea imposible corregir la cobertura; prueba que la composición no puede reclamar hoy ese gate. No se repite el censo ni se atribuye uso runtime a RAW-1/RAW-2.

### 11.2 Siguiente dependencia real

Antes de reconsiderar un lock como base de gate, debe existir evidencia de una de estas dos condiciones dentro del perímetro ratificado:
1. las rutas RAW relevantes quedan obligatoriamente detrás de la misma admisión que el cleanup; o
2. una barrera de permisos/aislamiento efectiva impide que esas rutas modifiquen el activo/namespace protegido.

La solución deberá cubrir además los callers/queries y seams de Chronicle ya enumerados en la trazabilidad, sin reabrir su inventario. Si no puede demostrarse ninguna condición, el claim permanece UNKNOWN/STOP y el residuo se conserva. Los loaders dinámicos/consumidores externos siguen UNKNOWN; no se hace claim universal fuera del universo P09.

No se autoriza ni se ejecuta aquí modificación de código, tests, workflows, dispositivo, stores o PRs. La evidencia de esta sección es una reconciliación documental del registro O7 ya existente.


## DELTA — RECONCILIACIÓN DE RAW-1/RAW-2, P01-G Y R1/E2-E3 (2026-12-05)

**Propósito:** corregir la granularidad del claim de escritores y determinar si las decisiones P01-G/P03-P04 ya preservadas satisfacen la precondición de cobertura para SERIALIZATION B2. Reutiliza documentos existentes; no repite inventario ni inspección de código.

### 12.1 Corrección obligatoria: RAW-1 y RAW-2 no tienen la misma fuerza probatoria

La trazabilidad A1–A5 de la rama documental O7 (blob `65ab25ffcba51f17ddf94777eaa1ead9ded65129`) y su fuente O7/P07-C/P05 (blob `b9e31dbf128992818ca829214a1404d3879dec30`) afinan la evidencia:

- **RAW-1 — `scripts/assistants.mjs`:** `NEXO_LUMINA_MEMORY_PATH` controla `MEMORY_PATH`; el código lee JSON y puede ejecutar `fs.writeFile()` directamente sobre el path configurado. Si el path resuelve al Continuity protegido y el contenido satisface la precondición de parseo, existe capacidad estática condicional confirmada de overwrite sin admisión Nexo. No hay evidencia de que el alias estuviera activo o de que la escritura ocurriera en R1. La variable apareció UNSET en una captura puntual del shell; eso no demuestra el entorno efectivo de un hijo ni exclusión durante una ventana.
- **RAW-2 — `NEXO_STATE_PATH` / `persistState()`:** existe capacidad de persistencia a path configurable y lock propio. El caller inspeccionado valida un schema de simulación incompatible/no demostrado para el envelope Continuity existente; por tanto, el overwrite del Continuity principal por esa ruta queda **NOT DEMONSTRATED**. No equiparar RAW-2 a RAW-1 ni afirmar que escribió Continuity. Mantener su path-capability en el análisis de namespace hasta delimitar su destino.

La sección anterior §11 que agrupaba RAW-1/RAW-2 como capacidades estáticas equivalentes queda corregida por esta distinción. No se elimina ninguna capacidad confirmada ni se atribuye uso runtime no observado.

### 12.2 Las decisiones ya ratificadas no cierran RAW-1

**P01-G no-bypass** (readiness blob `392c14ff1b39651102d2c564155c9009bcbaa2ce`; ratificación del propietario blob `bafd45b15a6fedfd2d849d2706cda72d6fe7bc40`) cubre la frontera de **primera creación**: encapsular initialize/bootstrap, hacer load-only la apertura ordinaria y dejar un único camino de bootstrap humano. RAW-1 es una escritura condicional sobre un path existente mediante `fs.writeFile()`, no una primitiva de primera creación. Por alcance, P01-G no la bloquea ni la serializa.

**P03/P04 D1–D6** (diseño blob `d9a55256bb9c3557a61ef14afe551f5934872ea3`) exigen admisión de aplicación antes del primer I/O persistente para queries/Chronicle y otras APIs públicas. Ese contrato tampoco intercepta un proceso Lúmina que escribe directamente con `fs.writeFile()` sin invocar las APIs Nexo. La admisión de aplicación no se puede presentar como fencing de ese escritor.

La separación de dominios por import graph P09 no excluye RAW-1 de O7: el perímetro O7 ratificado incluye cualquier alias/path/proceso que pueda afectar Continuity y sus objetos de coordinación, aunque el actor sea Lúmina y no importe módulos Nexo.

### 12.3 R1 aceptado: vía operacional existente, pero sin evidencia de ventana suficiente

La reconciliación A1–A5 (§8; blob `65ab25ffcba51f17ddf94777eaa1ead9ded65129`) preserva la decisión R1 del propietario: durante una ventana R1 identificada, el único launcher autorizado es el propietario desde una sesión Termux interactiva iniciada manualmente; ningún otro escritor está autorizado; un actor relevante no controlado/no clasificable activa STOP. R1 acepta riesgos residuales UNKNOWN y no exige exclusión universal de Android. Esto es un límite de autorización/control operacional, no aislamiento técnico ni prueba de que RAW-1 esté deshabilitado.

La misma fuente establece que E2/E3 sigue PARTIAL/NOT CLOSED: falta evidencia invocation-bound del launcher, proceso/árbol hijo, entorno efectivo, destino de RAW-1 y control de actores durante una ventana concreta. La captura UNSET del shell padre no satisface esos puntos. El protocolo E2/E3 existente (blob `d9067a752090219351e341fa569e923da1e25432`) declara insuficientes una sesión manual aislada, una búsqueda de procesos o un lock cooperativo sin control verificable de nuevos lanzamientos/reanudación.

Por tanto, **la única ruta R1 ya ratificada que podría excluir operacionalmente RAW-1 sin modificar Lúmina** exige demostrar, dentro de una ventana R1 autorizada y delimitada, que solo se ejecutó el launcher NCS autorizado y que ningún writer relevante no controlado pudo actuar; la evidencia debe estar ligada al proceso/entorno hijo y al target exacto. No existe esa evidencia en el expediente actual. La autorización de captura read-only del 2026-12-04/05 no autoriza una nueva ventana, invocación Nexo, tests, cambios de entorno ni operaciones protegidas.

### 12.4 Barreras posibles y límites de autoridad

Con las fuentes actuales no hay barrera técnica demostrada que impida a RAW-1 escribir al target si se configura el alias. Las alternativas conceptuales no son intercambiables:

1. **Confinar el path de Lúmina** a su propio espacio y rechazar alias al perímetro Nexo: requeriría modificar/revisar Lúmina, actualmente fuera de la prioridad/autorización de esta línea M0. No se ejecuta ni se propone como cambio implícitamente autorizado.
2. **Exclusión operacional R1** conforme a la decisión del propietario: requiere evidencia E2/E3 de una ventana concreta y control verificable de launchers/reanudación; no está demostrada y no se inicia una ventana nueva sin autorización específica.
3. **Aislamiento por principal/permisos**: no hay evidencia de un principal/UID separado aplicable al target y a esos procesos en el R1 observado. No inferir que `0600` separa procesos que comparten UID.

Un lock Nexo solo cubre participantes que lo adquieren; dirfd/openat2 no impide que RAW-1 abra el path directamente; P01-G no es un guard de escrituras posteriores; y la separación por imports no intercepta acceso filesystem directo.

### 12.5 Dictamen y siguiente acción

- **RAW-1:** capacidad estática condicional CONFIRMADA; uso runtime NO OBSERVADO; exclusión NO DEMOSTRADA. Mantiene el claim O7 amplio en UNKNOWN/STOP si no se prueba control operacional dentro de R1 o una barrera efectiva.
- **RAW-2:** path-capability CONFIRMADA; overwrite del Continuity existente NOT DEMONSTRATED. No utilizarlo como prueba positiva equivalente a RAW-1.
- **P01-G:** mecanismo de no-bypass ratificado para primera creación; no cierra RAW-1 ni P09 general.
- **P03/P04:** contrato de admisión de APIs Nexo; no cubre por sí solo escritores directos fuera de esas APIs.
- **R1/E2/E3:** límite operacional aceptado; evidencia de ventana concreta PARTIAL/NOT CLOSED. No iniciar nueva ventana bajo la autorización read-only existente.
- **B2/O4:** no se demuestra SERIALIZATION completa para el perímetro ratificado; permanece UNKNOWN/BLOCKING. B3/O1/O2/O5 continúa GAP/UNKNOWN de forma independiente.

**Siguiente acción documental única:** reconciliar la condición E2/E3 de RAW-1 con el expediente de evidencia R1 existente y determinar exactamente qué evidencia ya satisface cada predicado, sin iniciar ventana, sin repetir búsqueda de procesos y sin tocar Lúmina. Si los predicados faltantes no pueden satisfacerse con evidencia ya preservada, registrar que el avance operacional requiere autorización específica del propietario; no convertir la ausencia de evidencia en exclusión.


## DELTA — SUFICIENCIA DE LA EVIDENCIA R1/E2/E3 YA PRESERVADA (2026-12-05)

Se contrasta la condición RAW-1/E2/E3 de §12 con los expedientes existentes, sin repetir comandos, capturas ni inventarios.

**Fuentes existentes y alcance exacto:**
- A1–A5/B1–B6, blob `65ab25ffcba51f17ddf94777eaa1ead9ded65129`: registra la aceptación R1, el claim operacional acotado y E2/E3 PARTIAL.
- R1 Termux launcher preflight, blob `d75a049c647ae3e72ec5b5ad42d85997126613dd`: captura del 2026-11-27; shell padre en checkout local `main` @ `1834182a...`; ambas variables `NEXO_STATE_PATH` y `NEXO_LUMINA_MEMORY_PATH` UNSET; package script `assistants` confirmado. No se ejecutó el entrypoint.
- Termux observation delta, blob `3aa0d182d4b63ff9d462dc96087bbbb7543def1a`: procesos/servicios/jobs/launchers con visibilidad parcial y errores documentados; no se probó prevención de relanzamiento.
- E2/E3 closure assessment, blob `d9067a752090219351e341fa569e923da1e25432`: define los requisitos y concluye que sesión manual, búsqueda puntual de procesos o lock cooperativo no bastan.
- D3 quiescence protocol, blob `a1804c3128692abb856f5169be5f8c21729508f3`: requiere control verificable de nuevos lanzamientos, inspección suficiente y evidencia vinculada a una misma ventana/instalación/fuentes; si no, UNKNOWN/BLOCKED.
- Captura de metadata B1/O8 2026-12-05, handoff §9.10: describe target/filesystem/runtime, pero no observa launcher, árbol de procesos, entorno hijo ni control de relanzamiento.

### 13.1 Matriz de predicados

| Predicado necesario para claim R1/E2/E3 | Evidencia ya preservada | Evaluación actual |
|---|---|---|
| R1 normativo: único launcher autorizado es el propietario, manual e interactivo; actor relevante no controlado ⇒ STOP | A1–A5 §8.2 y decisión R1 citada | **SATISFECHO como decisión/alcance normativo**, no como ejecución observada |
| Entry point/launcher efectivo de una operación NCS concreta | Preflight confirma package script `assistants`; no ejecuta Nexo ni bootstrap; mecanismo de lanzamiento NCS de la ventana no ligado | **NO SATISFECHO** |
| Root/destino efectivo y objeto protegido ligados a esa misma invocación | Captura B1/O8 posterior identifica metadata actual de `$HOME/.nexo-continuity.json`, pero no la vincula a un launcher/operación ni al SHA/ventana histórica | **NO SATISFECHO** |
| Entorno efectivo del proceso hijo RAW-1 | Solo `UNSET` en shell padre del checkout `main` @ `1834182a`; no se ejecutó `assistants` ni se capturó entorno hijo | **NO SATISFECHO** |
| RAW-1 no se ejecutó durante toda la ventana, o su path efectivo no podía resolver al perímetro protegido | No hubo invocación; alias UNSET solo en una captura puntual; no hay evidencia de ventana ni path efectivo hijo | **NO SATISFECHO / UNKNOWN** |
| Inventario suficiente de writers/launchers relevantes y sus estados | Observación puntual parcial; consulta `ps` con limitación; package scripts/Termux scheduler y servicios parcialmente observados; `pm list packages` falló | **PARTIAL; UNKNOWN residual** |
| Detención de writers existentes y prevención verificable de nuevos lanzamientos/reanudación durante toda la ventana | No se detuvo/suspendió nada; no existe control de relanzamiento demostrado | **NO SATISFECHO** |
| Revalidación de procesos/destino al cierre de la ventana | No existe ventana de operación ni pareja de capturas de inicio/fin | **NO SATISFECHO** |
| Evidencia ligada a un único SHA, target y ventana | Preflight local `main` @ `1834182a` no coincide con snapshot estático `d8b5ca8`; metadata 2026-12-05 no se liga retrospectivamente al evento 2026-11-02 | **NO SATISFECHO** |

### 13.2 Dictamen de suficiencia

La evidencia actual prueba la **decisión de control R1** y algunas observaciones puntuales del entorno, pero no prueba el **control operacional durante una ventana**. En particular, no excluye RAW-1: el UNSET del shell padre no es evidencia del entorno del hijo ni de que el proceso no pudiera ser lanzado durante una ventana posterior. Tampoco prueba que existiera una barrera contra nuevos launchers o relanzamientos.

No es correcto solicitar otra búsqueda de procesos aislada, repetir `ps`, repetir `UNSET`, reinstalar herramientas ni reabrir el inventario. El gap no es falta de otra instantánea; es falta de una ventana R1 concreta con mecanismo de exclusión/no-reanudación y evidencia invocation-bound.

**Resultado:** E2/E3 permanecen PARTIAL / NOT CLOSED; RAW-1 exclusion NOT DEMONSTRATED; O7 UNKNOWN/OPEN; la precondición de SERIALIZATION completa para B2 no está satisfecha. La metadata B1/O8 del 2026-12-05 no cambia esta clasificación.

### 13.3 Frontera de autorización y siguiente acción

La autorización read-only de captura del 2026-12-04/05 no incluye iniciar Nexo, ejecutar `assistants`, modificar variables/launchers, detener procesos, suspender/reanudar servicios, abrir una ventana R1, probar relanzamiento, realizar bootstrap ni efectos protegidos. La decisión R1 define el modo permitido de una ventana, pero no equivale a una autorización específica para iniciar ahora esa ventana ni a evidencia de que se haya realizado.

Con el expediente actual no queda otra acción documental que pueda convertir E2/E3 en PASS. Se conserva UNKNOWN/STOP. Cualquier obtención de evidencia invocation-bound requeriría autorización específica y acotada del propietario para una nueva ventana operacional y sus observaciones no mutantes; no se infiere de “continúa sin límites”. Hasta entonces no se puede reclamar exclusión operacional de RAW-1 ni B2 SERIALIZATION completa. B3 permanece GAP/UNKNOWN de forma independiente.


## DELTA — IMPLICACIÓN DE F2FS `fsync_mode=nobarrier` PARA B3/B5 (2026-12-05)

**Base de observación:** handoff §9.10, captura read-only del 2026-12-05: filesystem f2fs; super options incluyen `fsync_mode=nobarrier` y `barrier`. Esta sección contrasta esa observación con la documentación upstream vigente; no afirma que la documentación genérica sea idéntica al kernel vendor del POCO.

### 14.1 Semántica documentada relevante

La documentación upstream de F2FS distingue dos opciones:
- `barrier`: permite emitir comandos `cache_flush`.
- `fsync_mode=nobarrier`: modo basado en `posix`, pero omite el comando flush para archivos no atómicos, de forma análoga a la opción `nobarrier`.

La documentación de F2FS describe la opción `nobarrier` como apropiada cuando el almacenamiento subyacente garantiza que los datos en caché se escriban al área no volátil; sin esa garantía, no debe inferirse durabilidad física solo por el retorno de fsync. Referencia: Linux kernel F2FS documentation, Mount Options: https://origin.kernel.org/doc/html/latest/filesystems/f2fs.html (consultada 2026-12-05).

SQLite documenta que `synchronous=FULL` utiliza el método `xSync` del VFS; en WAL añade una sincronización tras cada commit. En rollback-journal, `EXTRA` añade sincronización del directorio después de eliminar el journal. Estas garantías son solicitudes al VFS/OS y dependen de la semántica real de filesystem y almacenamiento; no sustituyen la verificación del target. Referencia: SQLite PRAGMA synchronous: https://www.sqlite.org/pragma.html (consultada 2026-12-05).

### 14.2 Qué permite y qué no permite concluir la captura

La coexistencia observada de `barrier` y `fsync_mode=nobarrier` no autoriza a resumir la configuración como “fsync con flush garantizado”. La documentación upstream asigna significados distintos a ambas opciones: que el mount permita cache_flush no demuestra que el camino fsync de archivos no atómicos lo emita bajo `fsync_mode=nobarrier`.

No se concluye que el POCO haya perdido datos ni que fsync no funcione. La captura tampoco identifica el código vendor exacto que interpreta las opciones, la clase de archivo que usaría un registro B3, el VFS, el controlador de bloque ni la garantía de caché del dispositivo. Por tanto, la semántica exacta de power-loss para este target permanece UNKNOWN.

### 14.3 Separación B3 process-crash vs B5 power-loss

- **B3/O1 process-crash:** puede evaluarse como propiedad distinta: persistir BLOCKED, matar/reapear al proceso dueño y comprobar desde proceso independiente que el estado inconcluso sigue visible y bloquea. Esto no exige afirmar que el estado sobreviviría a una pérdida de energía; debe limitarse el claim a process-crash si ese es el único nivel probado.
- **B5/O8 power-loss/filesystem durability:** no se puede elevar a PASS por elegir SQLite, establecer `synchronous=FULL`, invocar fsync ni observar la opción `barrier`. Se requiere confirmar semántica del kernel vendor y del almacenamiento para el path real, y prueba de crash/power-loss acorde al claim. La captura `fsync_mode=nobarrier` vuelve especialmente importante esa verificación, sin predeterminar el resultado.
- **O6/O9:** incluso un registro duradero no puede ejercer autoridad de reclasificación; la decisión de propietario sigue manual y separada de negocio/release/readmisión.

### 14.4 Dictamen incremental

La configuración observada no refuta por sí sola una solución B3 limitada a process-crash, pero impide presumir una garantía B5/power-loss desde SQLite o fsync genérico. El nivel de durabilidad reclamado debe ser explícito y no exceder el nivel realmente probado. No seleccionar SQLite ni otra base; no introducir marker/journal/tombstone; no ejecutar pruebas ni nuevas operaciones Termux/POCO.

**Estado:** B3/O1/O2/O5 sigue GAP/UNKNOWN por falta de mecanismo y pruebas de crash/reaping/lectura independiente; B5/O8 sigue GAP/UNKNOWN, con una dependencia de verificación adicional sobre fsync/cache-flush en el kernel/storage vendor. M0 INCOMPLETE; `authorization: NOT_EVALUATED`; protected effects STOP.


## DELTA — AUTORIDAD Y PREPROVISIÓN DEL REGISTRO BLOCKED (2026-12-05)

Esta sección deriva una condición de diseño que cualquier candidato B3 debe satisfacer antes de poder considerarse suficiente. No introduce un marcador, archivo, journal, base de datos ni decisión de bootstrap.

### 15.1 El registro B3 también es un objeto protegido

Un registro persistente de admisión/BLOCKED, su base de datos, journal/WAL/sidecars, temporales y directorio padre tendrían que quedar dentro del perímetro de coordinación O7/P07 si pueden decidir o afectar readmisión. Por tanto, su propio path, identidad R-OBJ/R-NAME, owner, namespace, writers y operaciones de publicación/cleanup requieren las mismas garantías de atribución y control. No puede tratarse como una fuente de autoridad externa por el mero hecho de ser “la base de datos del lock”.

Consecuencias:
- SQLite no elimina el problema: DB, WAL/journal y sidecars son nuevos objetos con paths, lifecycle y operaciones de archivo/directorio que deben clasificarse.
- Un archivo marker/tombstone tampoco es una fuente de verdad automática: su ausencia, sustitución, corrupción o ilegibilidad debe bloquear; su cleanup no puede basarse en nombre/PID/edad.
- El lock vivo no puede ser el único custodio de su propio estado BLOCKED, porque puede liberarse con la terminación del proceso.

### 15.2 La regla fail-closed impide auto-inicializar un registro ausente

O2/O5 exigen que estado ausente/ENOENT, ilegible, sustituido o corrupto produzca UNKNOWN/BLOCKED, nunca READY ni adquisición automática. Por ello, una operación normal no puede “resolver” la falta del registro creando silenciosamente un estado limpio.

El diseño debe distinguir:
1. **Preprovisión autorizada:** existencia e identidad del registro de coordinación establecidas antes de admitir operaciones normales, mediante un procedimiento de bootstrap separado y expresamente autorizado.
2. **Operación normal:** lee/verifica el registro ya provisionado; si falta, cambió, no puede leerse o su identidad es ambigua, se detiene sin crearlo ni repararlo.
3. **Transición a IN_PROGRESS/BLOCKED:** la intención/estado debe quedar confirmada antes del primer efecto protegido. Si esa confirmación falla o es ambigua, el efecto no comienza.
4. **Terminación/crash:** la siguiente invocación independiente encuentra el estado inconcluso y permanece BLOCKED; no lo convierte en limpio por desaparición del lock.
5. **Reclasificación:** solo O6/G5, mediante expediente por incidente y decisión manual del propietario, puede autorizar salida de BLOCKED y cualquier cleanup/readmisión.

### 15.3 Dependencia de autoridad y bootstrap

La ratificación P07-A/O6/APP-OWNER y la política P05-C no seleccionan ni autorizan la creación de un nuevo objeto de coordinación. La ratificación P01-G se limita al mecanismo de primera creación de Continuity; no debe extrapolarse automáticamente al bootstrap de un nuevo registro B3. El diseño de admisión P03/P04 tampoco autoriza crear ese objeto cuando falta.

Antes de que un candidato B3 sea implementable, debe existir una decisión explícita que determine quién puede preprovisionar el registro, bajo qué identidad/root, cómo se verifica su identidad inicial y cómo se preserva la autoridad manual de O6. Si esa decisión no existe, el candidato queda bloqueado en diseño; no se inventa una inicialización implícita.

### 15.4 Dictamen incremental

La composición B3 necesita resolver no solo persistencia y lectura tras crash, sino la identidad y el ciclo de vida del propio registro de estado. El fail-closed requerido hace que la inicialización sea una operación de autoridad separada, no un fallback de runtime. Ningún candidato actual demuestra esa preprovisión ni su protección.

**Estado:** B3/O1/O2/O5 sigue GAP/UNKNOWN; mecanismo y objeto de estado seleccionados: NINGUNO; bootstrap del registro B3: NO AUTORIZADO/NO DEFINIDO; O6 manual sin cambios; M0 INCOMPLETE; protected effects STOP.

## DELTA — AUTORIDAD DE PREPROVISIÓN B3: RECONCILIACIÓN DE DECISIONES EXISTENTES (2026-12-05)

### 16.1 Pregunta y fuentes exactas

Pregunta: ¿alguna decisión ya ratificada concede autoridad suficiente para crear/preprovisionar el registro de coordinación B3, sin confundirlo con la primera creación de Continuity ni con la autoridad de recuperación O6?

Fuentes contrastadas en sus refs exactos:
- NEXO_NCS/DECISIONS/NCS_M0_P07_A_P05_O6_OWNER_DECISIONS_2026-11-27.md — blob 6cc5b21448abc3d31e284aebda0d1b7be3e32514.
- NEXO_NCS/DECISIONS/NCS_M0_P07_V22_V23_OWNER_RATIFICATION_2026-11-27.md — blob 3bcdcc4e547ea4e59deb8a794e8eb48e158e1e94.
- NEXO_NCS/DECISIONS/NCS_M0_O7_P07_PROTECTED_ASSET_PERIMETER_OWNER_RATIFICATION_2026-11-27.md — blob ddb026275b64027f9fc95aab3861ed0614143c34.
- NEXO_NCS/DECISIONS/NCS_M0_P01_G_NO_BYPASS_MECHANISM_OWNER_RATIFICATION_2026-11-28.md — blob bafd45b15a6fedfd2d849d2706cda72d6fe7bc40.
- NEXO_NCS/DECISIONS/NCS_M0_8_RECONCILIATION_AUTHORITY_MARKER_LIMIT_2026-10-16.md — blob 60323341223db129bac1c61a26a00638345ee90a.

### 16.2 Interpretación vinculante, sin extender autorizaciones

1. P07-A/P05-O6 ratifica raíz única/aliases fail-closed y revisión manual por incidente para salir de BLOCKED. O6 regula reclasificación, cleanup y readmisión después de un incidente; no concede por sí mismo autoridad de bootstrap ni identifica al actor que puede crear el registro B3.
2. P07 V2.2+V2.3 ratifica contrato, escenarios y oráculos. Declara que no selecciona mecanismos, no cierra gates y no autoriza implementación/pruebas/efectos fuera del permiso M0 existente.
3. El perímetro O7/P07 incluye locks y objetos de coordinación asociados a Continuity, temporales y namespace pertinente. Un registro B3 nuevo no queda fuera del perímetro por llamarse auxiliar; su bootstrap también requiere identidad, root, owner, namespace y lifecycle de escritores demostrables.
4. P01-G limita su autorización al mecanismo de primera creación de Continuity y callers P09 declarados. Excluye bootstrap contra el destino real y efectos protegidos. No se extiende al registro B3.
5. O6 no es bootstrap: la decisión manual por incidente no sustituye la autorización inicial para crear el objeto ni permite auto-inicialización del runtime.
6. Los marcadores/recibos tampoco crean una fuente legítima de autoridad por etiquetar un objeto como authoritative o prepared; la procedencia debe venir de una fuente verificable ya establecida.

### 16.3 Dictamen

No existe en las decisiones examinadas una autorización específica para preprovisionar un nuevo registro B3. La conclusión es NO AUTORIZADO/NO DEFINIDO en el alcance documental vigente; no es una afirmación de imposibilidad técnica ni revoca permisos concedidos para otros trabajos.

Una futura decisión del propietario, si desea habilitar ese paso, debe identificar como mínimo:
- Finalidad exclusiva: preprovisionar el registro B3, no crear ni modificar Continuity.
- Objeto lógico y perímetro provisional, sin elegir DB/marker/SQLite por anticipado.
- Identidad/root y actor humano autorizado, fuente de autoridad y evidencia vinculada al target.
- Entorno, branch/SHA y ventana exactos.
- Operaciones permitidas/prohibidas, incluidos auxiliares y namespace que pudieran crearse.
- Verificación de identidad inicial, ownership, permisos y detección de sustitución.
- Operación normal solo de lectura/verificación; ausencia, ENOENT, corrupción, ilegibilidad o sustitución ⇒ UNKNOWN/BLOCKED, nunca autocreación.
- Regla de STOP y preservación de residuos; sin cleanup, readmisión, commissioning ni efectos de negocio.
- Evidencia necesaria para cerrar el bootstrap como preprovisión, sin declarar por ello B3 probado.

La ratificación documental de una política tampoco ejecutaría el bootstrap: cualquier escritura real requeriría autorización operacional separada, explícita y ligada a target/ventana/operación. La instrucción general de continuar no sustituye esos datos ni amplía decisiones ya ratificadas.

### 16.4 Ruta de evidencia B3 sin seleccionar mecanismo

Se separan dos expedientes:
- B3-PROC (process crash): una vez que exista un objeto B3 autorizado y un mecanismo seleccionado/implementado, confirmar IN_PROGRESS/BLOCKED antes del efecto; cubrir cutpoints P07-09; matar y reapear al dueño; leer desde invocación independiente; probar que lock liberado nunca equivale a READY; ausencia/corrupción/sustitución siempre bloquea. El claim se limita a process crash.
- B5-POWER (power-loss): expediente distinto para sincronización de archivo/directorio, rename/publicación, kernel/storage vendor y prueba de pérdida de energía en el target. No inferirlo de B3-PROC.

B3-PROC no puede comenzar aún: faltan autorización de preprovisión, selección de mecanismo, identidad del objeto y cobertura O7/P09. No se crea un registro ficticio que se confunda con estado de producto. Cualquier prueba unitaria aislada futura deberá etiquetarse harness-only y no elevar el claim de producto.

### 16.5 Estado y no repetición

- B3/O1/O2/O5: GAP/UNKNOWN; registro/mecanismo: NINGUNO; bootstrap: NO AUTORIZADO/NO DEFINIDO.
- B5/O8: GAP/UNKNOWN.
- O6: política manual ratificada; no confundirla con bootstrap.
- O7/P09: UNKNOWN/OPEN; perímetro incluye coordinación B3.
- B2/O4: UNKNOWN/BLOCKING.
- P05: OPEN; P07-C: UNKNOWN/BLOCKING.
- authorization: NOT_EVALUATED; commissioning/protected effects STOP; NCS M0 INCOMPLETE.

No se repitieron inventarios O7/R1/fingerprint, ni se ejecutaron tests, CI, syscalls, Termux/POCO, bootstrap, cleanup o readmisión. No se seleccionó objeto ni mecanismo.

## 17. PROPUESTA DE DECISIÓN DEL PROPIETARIO — B3 (BORRADOR NO RATIFICADO)

**Clasificación:** propuesta documental para revisión del propietario. **NO RATIFICADA. NO ES AUTORIZACIÓN DE IMPLEMENTACIÓN NI DE OPERACIÓN.**

### 17.1 Propósito y límites

Esta sección convierte los requisitos de §16.3 en un instrumento explícito de decisión, sin volver a investigar las ratificaciones ya contrastadas y sin seleccionar un objeto, formato, almacenamiento o mecanismo. Su único resultado actual es dejar claro qué decisión faltaría y separar tres permisos que no deben inferirse uno del otro:

- **D0 — revisión documental:** autorizar o rechazar que se siga elaborando/comparando documentación. No permite código, tests, CI, acceso al dispositivo, escrituras ni creación de objetos.
- **D1 — implementación:** autorización futura, separada y específica, para implementar un diseño B3 previamente seleccionado. Debe identificar diseño, alcance de código, branch/base SHA, archivos/superficies permitidas y pruebas permitidas. No autoriza tocar el target real, crear/preprovisionar el registro ni ejecutar efectos protegidos.
- **D2 — preprovisión operacional:** autorización futura, separada y ligada a una operación concreta para crear el objeto real. Debe identificar target, root, identidad exacta del objeto/perímetro, actor humano, ventana, operaciones de escritura exactas y evidencia pre/post. No se deriva de D0, D1, “continúa” ni de una ratificación genérica.

Una decisión puede conceder D0 sin D1/D2. D1 no concede D2. Si los campos necesarios están vacíos, son ambiguos o contradicen una decisión vigente, el resultado es NO AUTORIZADO / UNKNOWN-STOP.

### 17.2 Ficha mínima que el propietario tendría que completar

**Identidad de decisión**
- ID de decisión: UNSET.
- Fecha y actor humano que decide: UNSET.
- Fuente verificable de autoridad del actor: UNSET.
- Resultado: NO DECIDIDO (opciones: rechazar / D0 documental / D1 implementación / D2 preprovisión operacional).

**Objeto y alcance B3**
- Finalidad exclusiva: registro de coordinación B3 para estado inconcluso/BLOCKED; no crear ni modificar Continuity.
- Identidad lógica del objeto y perímetro (incluidos posibles auxiliares, temporales, journals/WAL/sidecars y directorio/namespace): UNSET; no seleccionar por inferencia.
- Root/entorno/target y su identidad verificable: UNSET.
- Diseño/mecanismo seleccionado por el propietario: NINGUNO.
- Branch y SHA base exactos, si se solicita D1: UNSET.
- Ventana, actor ejecutor y evidencia de vinculación, si se solicita D2: UNSET.

**Permisos y prohibiciones**
- Operaciones permitidas, enumeradas individualmente: UNSET.
- Archivos/paths/auxiliares que podrían crearse o modificarse: UNSET.
- Operaciones explícitamente prohibidas: modificar Continuity; auto-inicialización en operación normal; cleanup/reparación/reclasificación automática; readmisión; commissioning; efectos de negocio; acceso/escritura no incluidos en la autorización concreta.
- Condición de STOP y preservación de cualquier residuo: obligatoria; detalle operacional UNSET hasta decisión específica.

**Verificación y evidencia**
- Método para establecer identidad inicial, ownership, permisos y detección de sustitución: UNSET.
- Evidencia exigida antes/después y su vínculo a target/branch/SHA/ventana: UNSET.
- Criterio de cierre limitado a “preprovisión realizada” (sin afirmar B3 probado): UNSET.

### 17.3 Invariantes que no pueden relajarse

1. Operación normal: solo lectura/verificación de un objeto ya preprovisionado; nunca crearlo si falta.
2. Ausencia/ENOENT, ilegibilidad, corrupción, identidad ambigua o sustitución: UNKNOWN/BLOCKED; no READY, autocreación, reparación ni fallback.
3. La publicación/confirmación de IN_PROGRESS/BLOCKED debe preceder cualquier efecto protegido; si la confirmación es fallida o ambigua, el efecto no comienza.
4. La terminación/liberación del lock no transforma estado inconcluso en READY. La recuperación requiere lector independiente y conserva BLOCKED/UNKNOWN.
5. O6 sigue siendo decisión manual por incidente; no es bootstrap ni permiso de cleanup/readmisión automática.
6. B3-PROC (process-crash) y B5-POWER (power-loss) son expedientes y claims separados. Aprobar o probar uno no demuestra el otro.
7. Ningún documento, marcador, receipt o flag caller-controlled crea por sí mismo autoridad legítima.

### 17.4 Secuencia de decisión sin autorización implícita

1. El propietario puede revisar, modificar o rechazar esta propuesta. El silencio o una instrucción general de continuidad no la ratifican.
2. Si solo se acepta D0, el trabajo permanece documental y no se selecciona mecanismo por inferencia.
3. D1 solo puede considerarse después de una decisión explícita que seleccione el diseño y delimite implementación, branch/SHA, superficies y pruebas; sigue prohibido el bootstrap real.
4. D2 requiere una autorización operacional separada, exacta y previa. No se ejecutará con campos UNSET, ni se convertirá una autorización documental en permiso de escritura.
5. Tras cualquier decisión, registrar el texto exacto, su procedencia, alcance y SHA; actualizar STATUS/handoff sin promover gates por el mero hecho de ratificar.

### 17.5 Estado de esta propuesta

- Propuesta documental: PREPARADA / NO RATIFICADA.
- D0: no se solicita ni se presume una decisión adicional para registrar esta propuesta.
- D1: NO AUTORIZADA por esta sección.
- D2/bootstrap real: NO AUTORIZADO / NO DEFINIDO.
- Objeto y mecanismo B3: NINGUNO seleccionado.
- B3/O1/O2/O5: GAP/UNKNOWN; B5/O8: GAP/UNKNOWN.
- O7/P09: UNKNOWN/OPEN; B2/O4: UNKNOWN/BLOCKING; P05 OPEN; P07-C UNKNOWN/BLOCKING.
- authorization: NOT_EVALUATED; commissioning/protected effects STOP; NCS M0 INCOMPLETE.

No se ejecutaron código, tests, CI, syscalls, Termux/POCO, bootstrap, cleanup, readmisión ni escrituras sobre objetos del producto. No se seleccionó arquitectura ni se creó un registro ficticio.


## 18. DELTA — AUDITORÍA CRUZADA ANTIGRAVITY / CLAUDE Y CARRERA DE REINTENTO DE RELEASE (2026-12-22)

**Clasificación:** evidencia documental de análisis externo recibido en conversación; lectura estática parcial de Claude; hipótesis de defecto pendiente de reproducción. No es prueba de ejecución ni decisión de arquitectura.

### 18.1 Procedencia y límites de los informes

- El informe de Antigravity fue aportado por el propietario en la conversación anterior. Claude indicó que no venía en el adjunto recibido y que no lo localizó en las ramas consultadas; no revisó el historial. Por ello, Claude **NO AUDITÓ el informe de Antigravity**. Su veredicto sobre ese informe es NO EVALUABLE, no rechazo técnico.
- Claude sí adelantó una lectura estática parcial de documentos/código. Declaró expresamente que no ejecutó pruebas y que no revisó todo el código ni todos los documentos.
- No atribuir a Claude verificación experimental, auditoría exhaustiva ni validación de la conclusión de Antigravity.
- Antigravity tampoco tuvo acceso al repositorio en su encargo; sus aportaciones son propuestas/análisis técnicos, no evidencia de estado del código.

### 18.2 Contenido reutilizable de Antigravity (no ratificado ni demostrado)

1. **B2 — identidad y TOCTOU:** separar binding de ruta, identidad de la instancia de objeto y binding de contenido/capacidad. Un path no es identidad de objeto; un fd abierto fija el objeto abierto pero no garantiza que el nombre siga apuntando a él; tokens/hash pueden clonarse; st_dev/st_ino pueden reutilizarse; unlink con fd aún abierto puede producir split-brain/unlinked-lockfile.
2. **Candidatos Linux:** dirfd/openat/openat2, RESOLVE_BENEATH/RESOLVE_NO_SYMLINKS, operaciones fd-based, fstat, pidfd, i_generation, STATX_MNT_ID_UNIQUE y SCM_RIGHTS. Son piezas con garantías distintas, no una solución demostrada. STATX_MNT_ID_UNIQUE identifica mount, no generación de inode; i_generation depende del filesystem; no asumir disponibilidad en el kernel Android 6.6 del target.
3. **B2 — prueba adversarial:** harness determinista de sustitución entre check/use con barreras/ptrace y casos symlink, RENAME_EXCHANGE, unlink/reuso de inode, token clonado y sustitución de directorio; capturar syscall/errno/objeto afectado. No confundir detección con prevención/serialización.
4. **B3 — estado durable:** WAL/registro con epoch monotónico y checksum, escritura staging → fsync(file) → renameat → fsync(dirfd), lectura por observador independiente, crash cutpoints y replay de imágenes con dm-log-writes/replay-log. Es propuesta de diseño/experimento; no está seleccionada ni implementada.
5. **Crash vs power-loss:** SIGKILL no demuestra corte eléctrico; dm-log-writes/replay-log no demuestra que el hardware real respete FLUSH/FUA. Epoch solo sirve como fencing si el límite que ejecuta el efecto valida el epoch de forma atómica.
6. **Acoplamiento:** mantener veredictos diferenciados PASS(B2), PASS(B3), PASS(B2+B3); los fallos pueden encadenarse, especialmente si la ausencia del lock se interpreta como disponibilidad.

### 18.3 Resultado de Claude — lectura estática parcial

Claude reportó haber observado:
- En la rama `b2-chronicle-lock-release-race`, commit `72fb60e`, la semántica `ENOENT → not_owned`.
- En `active-closure`, commit `ae6f52a`, y `contextual-loader`, commit `0052524`, release también devolvía `not_owned` sin distinguir UNKNOWN.
- En `src/nexo` de `contextual-loader` no encontró llamadas a fsync.
- El informe GM02 fechado 2026-12-18 ya trata identidad de objeto, ausencia de estado durable y una carrera de reintento de release. Debe compararse con la evidencia exacta de su rama/commit; no volver a descubrirlo ni asumir que el code search del default branch cubre todas las ramas.
- La captura R1 ya registrada para el POCO informa kernel Android 6.6.118 y f2fs con `fsync_mode=nobarrier` y `barrier`. Esto no permite por sí solo afirmar ni negar que fsync de directorio compense el modo; reconciliar con §14 y la documentación/semántica exacta del kernel/vendor antes de formular un claim.

Estos puntos son observaciones atribuidas a Claude y a los refs que citó. No están re-verificados en esta delta contra el HEAD actual de cada rama.

### 18.4 Hallazgo prioritario: posible carrera en el reintento de release

**Hipótesis de Claude (NO REPRODUCIDA):**

1. A intenta liberar su lock.
2. El primer `rm` elimina el lock de A, pero la llamada retorna error.
3. B adquiere un nuevo lock en la misma ubicación.
4. A ejecuta un segundo `rm` recursivo sin revalidar el token/propietario.
5. El segundo intento de A podría borrar el lock sucesor que pertenece a B.

Claude predice estáticamente FAIL para esta secuencia. Esto **no es un FAIL confirmado**: no se ejecutó el test ni se demostró que la secuencia sea alcanzable en el código del HEAD vigente.

**Prueba propuesta por Claude, todavía pendiente:**
- Test aislado con `fsModule` inyectado.
- El primer `rm` libera el lock A y devuelve error.
- Antes del retry de A, B adquiere realmente el lock sucesor en la misma ubicación.
- A ejecuta el retry.
- **Oráculo:** el lock/token del propietario B debe permanecer intacto; A no puede eliminar, modificar ni apropiarse del lock de B.
- Registrar orden real de llamadas, identidad/token de A y B, resultado de cada operación y estado final del lock.
- Las pruebas `released_after_retry` que Claude revisó no colocaban un sucesor real; GM02 ya había propuesto la carrera, pero Claude no la ejecutó.

**Alcance de un resultado:** un fallo reproducido demostraría un defecto de lógica de release en el seam probado. No demostraría por sí solo explotación en POCO, cierre completo de B2, B3 ni B2+B3.

### 18.5 Reconciliaciones obligatorias antes de probar

- **No alterar ENOENT por inferencia.** La semántica documentada en los refs revisados varía. Reconciliar la rama/commit que gobierna el trabajo actual con la decisión ratificada y distinguir el registro del propietario del estado durable de disponibilidad, si esa distinción existe. No cambiar el contrato silenciosamente.
- **nlink:** la regla propietaria ya registrada establece que cualquier modificación de nlink del objeto protegido cuenta como afectación, aunque sea reversible. `st_nlink >= 1` no basta para autorizar cleanup ni neutraliza la regla.
- **fd/path:** fstat(fd) frente a fstatat(dirfd,name) detecta ciertos cambios observables, pero no elimina una carrera posterior entre la última comparación y la operación por nombre. La operación debe quedar ligada al fd o existir serialización completa y demostrada en el seam real.
- **R-OBJ/R-NAME/APP-OWNER:** no reducir identidad a path, inode tuple, token, hash o PID. Conservar la atribución del objeto y del nombre, lifecycle y actor.
- **B3/WAL:** fsync(file)+rename+fsync(dirfd) es una secuencia candidata, no garantía universal ni mecanismo aprobado. Ausencia/ENOENT/corrupción/ilegibilidad/sustitución no pueden producir disponibilidad ni autocreación.
- **Fencing:** un epoch persistido sin validación atómica por el ejecutor del efecto no impide que un propietario antiguo actúe.
- **B3-PROC vs B5-POWER:** process-crash, crash-consistency y pérdida física de energía son claims distintos; no transferir resultados entre ellos.

### 18.6 Siguiente acción única y no repetición

**Siguiente acción:** verificar en modo solo lectura la rama y commit exactos que gobiernan el código actual de `continuity-store`; leer la función completa de release/retry y las pruebas `released_after_retry`, y cotejarlas con GM02. Solo si la carrera sigue sin estar cubierta, preparar/solicitar autorización para ejecutar el test aislado con sucesor real descrito en §18.4. No modificar `src`, Core, contratos, workflows ni configuración como parte de esa comprobación.

No repetir:
- la investigación general de openat2/dirfd/fd, locks, WAL ni familias de almacenamiento ya descrita en §§8–17;
- el fingerprint del POCO ni la captura f2fs/Android 6.6 ya registrada;
- el inventario O7/P09, la matriz de oráculos ni los análisis R1/E2/E3;
- la propuesta GM02 de la misma carrera: localizarla y reutilizarla;
- afirmar que Claude auditó Antigravity, que el retry ya falló o que B2/B3 están cerrados.

### 18.7 Estado conservador

- B2/O4: UNKNOWN / BLOCKING.
- B3/O1/O2/O5: GAP / UNKNOWN.
- B2+B3: UNKNOWN / BLOCKING.
- P05: OPEN; P07-C: UNKNOWN / BLOCKING; O7/P09: UNKNOWN / OPEN; B5/O8: GAP / UNKNOWN; E2/E3: PARTIAL.
- Mecanismo B2/B3 seleccionado: NINGUNO.
- `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; NCS M0 INCOMPLETE.
- No se ejecutaron tests, CI, syscalls, Termux/POCO, bootstrap, cleanup, readmisión ni efectos protegidos. No hay PASS/FAIL experimental ni CI-VERIFIED derivado de estos informes.


### 18.8 REVERIFICACIÓN READ-ONLY DE CONTINUITY-STORE Y ALCANCE REAL DE LA RETRY RACE (2026-12-22)

**Clasificación:** relectura estática de blobs remotos en ramas identificadas; sin ejecución. Esta sección refina §18.4 con la precisión causal de GM02 y registra exactamente qué cubren las pruebas existentes.

#### Snapshots y blobs consultados

| Rama / ref | Código Continuity | Test |
|---|---|---|
| `ncs-m0-active-closure-2026-11-28` @ `cff80bb783a23090d34c22dba358ce8e44ba24f0` | `src/nexo/core/continuity-store.mjs` blob `c1eb81bf74d2df576079b3269ac4db22d87fe7b6` | `tests/nexo/continuity-store.test.mjs` blob `1219b88a78d4c2994e004566905a778ad3b67183` |
| `ncs-m0-p01g-contextual-loader-classifier-2026-12-19` @ `00525243e01bf0c82bc8b42b6441caee6faba8ef` | facade blob `4a32531175ca42ea2bc34513d7be0fce640abd8c`; internal implementation `continuity-store-internal.mjs` blob `129ece5a2cd3d7cbe05e6cdac1dc7be653eb46d7` | test blob `5c622a3c3bd95ba996b57e7ee7037f43e33f06da` |
| `ncs-m0-b2-chronicle-lock-release-race-2026-11-29` @ `72fb60e375969f8c3a9ddb2e2fae5cfde85fb6c1` | internal implementation blob `c13cfc2b14d46880307b73179bac9f9134dae894` | test blob `b434443a3ff970e100273ddfa6f5fabc0c1fbe4f` |

En los tres snapshots consultados, la ruta de release lee/compara el token una vez y luego llama a `rm(lockPath, { recursive: true, force: true })`. Si esa llamada rechaza, el segundo intento vuelve a llamar `rm` sobre el mismo nombre sin volver a leer el owner/token ni vincular la eliminación a la identidad del objeto. En `contextual-loader`, el código fue separado entre facade pública e implementación interna y la lectura del owner distingue `not_owned`/ `unknown`; esa mejora no cambia la ausencia de revalidación antes del segundo `rm`.

#### Qué cubren realmente las pruebas existentes

En los tests consultados, el helper `makeLockReleaseFailureStore` intercepta el primer `rm` del lock y lanza `EACCES` **antes de delegar en el filesystem real**. El segundo intento delega en `fs.rm` y elimina el lock original. Las aserciones verifican `released_after_retry`, persistencia y desaparición del path. No se crea un propietario B, no hay lock sucesor real y no se comprueba que un sucesor sobreviva.

Por tanto, las pruebas existentes caracterizan el retry transitorio y la separación persistencia/release; no cubren el oráculo de identidad del sucesor B. Esto concuerda con GM02, adjudicación blob `d8d94eafcefa56598b391b9445a14a9a04343fa2`.

#### Precisión causal obligatoria de GM02

GM02 §2 establece límites que corrigen la formulación simplificada de §18.4:

- Con `force:true`, la mera ausencia del lock no provoca por sí sola el error que activa el retry en el filesystem real.
- Un primer `rm` que falla sin liberar el nombre no permite automáticamente que B adquiera ese nombre.
- La destrucción de un sucesor requiere una condición adicional: liberación parcial seguida de error, intervención de un removedor externo, intercalación durante esa ventana o sustitución previa.
- La manifestación/explotabilidad en R1 sigue UNKNOWN; no está reproducida.

Así, no afirmar que un `rm` real normalmente elimina el lock y luego devuelve error. La prueba adversarial, si se autoriza, debe declarar y controlar explícitamente la condición que libera/reemplaza el nombre entre el fallo inicial y el segundo cleanup. Un harness con actor externo/intercalación demuestra el comportamiento del seam bajo esa condición; por sí solo no demuestra que esa condición ocurra en R1 ni que el actor esté dentro del perímetro garantizado.

#### Próximo paso y límites

1. La relectura estática está completada; no repetirla mientras los blobs anteriores no cambien.
2. El gap de prueba está identificado: no existe en los tests consultados un sucesor B real ni un oráculo de preservación del token de B.
3. **No ejecutar aún.** Preparar únicamente el diseño del test harness-only con intercalación/removedor externo explícito y oráculo de preservación de B. Solicitar/confirmar autorización específica antes de ejecutar.
4. No modificar `src`, Core, contratos, workflows ni configuración. No ejecutar Termux/POCO, syscalls, CI, bootstrap, cleanup ni efectos protegidos.

**Estado:** defecto de flujo de control ya documentado; cobertura del sucesor ausente en los tests consultados; manifestación R1 UNKNOWN; ningún PASS/FAIL experimental nuevo. B2/O4 UNKNOWN/BLOCKING; B3/O1/O2/O5 GAP/UNKNOWN; B2+B3 UNKNOWN/BLOCKING; M0 INCOMPLETE; `authorization: NOT_EVALUATED`; protected effects STOP.


### 18.9 DISEÑO PREVIO DEL TEST HARNESS-ONLY — SUCESOR B ENTRE RELEASE Y RETRY (2026-12-22)

**Estado:** diseño documental; NO implementado, NO ejecutado, pendiente de autorización específica.

#### Seam de prueba disponible en el snapshot contextual-loader

- `tests/nexo/continuity-store.test.mjs` importa `createNexoContinuityStoreForTest` desde `tests/nexo/support/continuity-test-support.mjs`.
- El helper de soporte (blob `b329cea29b63e8642a9d6b58aa29a248fd7af5ff`) exporta `createNexoContinuityStoreInternal` como acceso exclusivo de tests.
- La facade productiva `src/nexo/core/continuity-store.mjs` (blob `4a32531175ca42ea2bc34513d7be0fce640abd8c`) rechaza `fsModule` como opción. No debilitar esa frontera ni añadir inyección al API productivo.
- El harness debe usar exclusivamente el soporte interno existente y un directorio temporal aislado.

#### Secuencia adversarial determinista que debe modelarse

1. Crear el store A con `fsModule` instrumentado y llamar a una operación que alcance su release normal (por ejemplo, initialize de un fixture temporal).
2. En la primera llamada instrumentada a `rm(lockPath)`, simular explícitamente un **removedor externo** usando el filesystem real no instrumentado: retirar el lock A y crear en el mismo path un directorio lock sucesor B con `owner.json` válido y token único B.
3. Después de esa intercalación, devolver a A un error inyectado (p. ej. `EACCES`) para que el flujo entre en el retry.
4. Dejar que la segunda llamada de A a `rm(lockPath)` se dirija al filesystem real.
5. Observar el path y el owner record después del retry.

La secuencia debe registrar separadamente la acción del actor externo y las llamadas de A. No describirla como si el filesystem real normalmente borrara un directorio y luego devolviera error; la intercalación es una condición adversarial controlada que representa el caso de sustitución/removedor externo identificado por GM02.

#### Oráculo y clasificación

- **Oráculo de seguridad:** el lock B y su token deben permanecer intactos después de que A complete su intento de release. Si desaparecen o cambian, el test demuestra que el retry por nombre puede afectar al sucesor bajo la intercalación modelada.
- Registrar: token A, token B, orden de eventos, número de llamadas `rm`, errores, contenido final de `owner.json` y existencia del directorio.
- Si B sobrevive, el resultado solo cubre esa secuencia concreta; no demuestra identidad universal ni cierra B2.
- Si B desaparece, el resultado es un FAIL del oráculo de harness bajo la intercalación explícita; no demuestra por sí solo que la intercalación sea alcanzable en R1 ni explotación en el POCO.
- No inferir B2 PASS/FAIL global, B3 ni B2+B3 de este test unitario.

#### Autorización y límites

No implementar el test, no editar tests, no ejecutar Node/npm/CI ni alterar código. La preparación documental no concede permiso de ejecución. Antes de ejecutarlo se requiere autorización explícita del propietario para el test aislado, indicando el snapshot/branch exacto. No requiere ni debe tocar Termux/POCO, objetos reales, bootstrap, cleanup operacional, readmisión ni efectos protegidos.
