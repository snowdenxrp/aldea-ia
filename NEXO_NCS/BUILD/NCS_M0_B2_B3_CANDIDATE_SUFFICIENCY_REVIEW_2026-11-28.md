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

