# GRAND MISSION 02 — Fragmento 01: Retry race de release (Continuity) + modelo B2 completo

**Área:** B2/B3, subárea retry race + modelo B2. **Método:** READ-ONLY. No se ejecutó código ni tests del repo, no se modificó el repo, no se selecciona mecanismo. Todo lo afirmado sobre comportamiento runtime es **análisis estático de rutas de código**, no exploit reproducido ni resultado de test.

**Anclas verificadas en esta misión:**

| Objeto | Ancla |
|---|---|
| Clon / worktree | `~/workspace/nexo-ncs/aldea-ia`, HEAD `14419197c3529cef744705eac3c3dc2615bb3578` (código idéntico a `e91212f` según el encargo; no reverificado aquí contra remoto) |
| Checkpoint | commit `361a2c6b`, `NEXO_NCS/RESEARCH/EXTERNAL_AI_REVIEWS/SNOW/M0_CLOSURE_INTELLIGENCE_MISSION_2026-12-17/NCS_CONTINUITY_ADJUDICATION_CHECKPOINT_2026-12-17.md`, blob `14889b6e` (prefijo dado en el encargo), §3 = hallazgo semilla |
| Continuity lock/release | `src/nexo/core/continuity-store-internal.mjs`, blob `129ece5a2cd3d7cbe05e6cdac1dc7be653eb46d7` |
| Chronicle lock/release | `src/nexo/core/chronicle-store.mjs`, blob `59d2fdebbcd6ddfb3bbe9524d8da7f52397b4e3a` |
| Lectura de owner | `src/nexo/core/resource-limits.mjs`, blob `98355d5dc8298695233495d4bab2264b3eeba7b3`, L33–55 |
| Tercer lock | `scripts/simulate.mjs`, blob `ec322cdff76392d7c99a4f45bf35f76a8b91b667`, L53–80 |
| Preflight bootstrap | `src/nexo/core/continuity-bootstrap-contract.mjs`, blob `84f357f8b91642b3ac09b8cc5c0137e0a915c2d7` |
| Facade producción Continuity | `src/nexo/core/continuity-store.mjs` L21, L43–48 (sin `fsModule` inyectable; solo `loadCurrent`/`commitIfCurrent`) |
| Tests Continuity | `tests/nexo/continuity-store.test.mjs`, blob `5c622a3c3bd95ba996b57e7ee7037f43e33f06da` |
| Tests Chronicle | `tests/nexo/chronicle-store.test.mjs`, blob `8e182932ae98ad40c3655f6be3bf5e0585bfac26` |
| Spec APP-OWNER / R-OBJ / R-NAME | `NEXO_NCS/BUILD/NCS_M0_D2_P07_V2_3_NORMATIVE_DELTA_2026-11-03.md` blob `7a6fcd2e3d1c93fc725b43dd903f1d117efb9ee3` §3, §7; `NEXO_NCS/DECISIONS/NCS_M0_P07_A_P05_O6_OWNER_DECISIONS_2026-11-27.md` blob `6cc5b21448abc3d31e284aebda0d1b7be3e32514` D1–D4; `NEXO_NCS/BUILD/NCS_M0_B2_B3_VERIFIABLE_DESIGN_PACKAGE_2026-11-28.md` blob `23d37c07686342b74734729d46856eb95d909274` §2 |
| Previo no repetido | `~/workspace/nexo-ncs-mision-nocturna-2026-12-17/fragments/A_P07C_B2_B3.md` (W1–W8, C-a…C-h, cadena de 5 eslabones) y `~/workspace/nexo-ncs-closure-intelligence/fragments/02_areaA_p07c.md`. Este fragmento profundiza la alcanzabilidad del retry y sistematiza el modelo; no re-inventaría lo ya cerrado. |

**Niveles:** DEMOSTRADO = verificable por inspección del blob/línea citados (demuestra el código, no runtime en R1); PARCIAL = garantía real pero acotada; NO DEMOSTRADO = el código no aporta la evidencia que el contrato exige; UNKNOWN = no resoluble con las fuentes locales, faltante explicitado.

**Estado conservado:** M0 INCOMPLETE; P07-C UNKNOWN/BLOCKING; B2 NO DEMOSTRADO; `authorization: NOT_EVALUATED`. Nada aquí declara PASS/CLOSED ni decide por el propietario.

---

## 1. Retry race: lectura línea a línea y alcanzabilidad real

### 1.1 El código exacto (Continuity, blob `129ece5a…`)

La clausura `release` se crea en `acquireLock` tras `mkdir(lockPath)` (L58) y `writeFile(owner.json)` (L60), y captura por clausura solo dos cosas relevantes: la cadena `lockPath = ${filePath}.lock` (L21–23, L42) y la cadena `token` (L53). No captura fd, dev, ino, nlink, tipo ni ningún ancla del objeto creado. DEMOSTRADO.

```text
L67  const release = async () => {
L68    const current = await readLockOwner(fsModule, lockPath);
L69    if (current?.token !== token) return { status: "not_owned" };
L70    try {
L71      await fsModule.rm(lockPath, { recursive: true, force: true });
L72      lockReleaseFailures.delete(lockPath);
L73      return { status: "released" };
L74    } catch (firstError) {
L78      await fsModule.rm(lockPath, { recursive: true, force: true });   // sin releer token
L79      lockReleaseFailures.delete(lockPath);
L80      return { status: "released_after_retry", initialCode: firstError?.code ?? … };
L84    } catch (secondError) {
L85      lockReleaseFailures.add(lockPath);
L86      return { status: "failed", code: …, initialCode: … };
```

Hechos línea a línea:

1. **Validación única y débil.** `readLockOwner` (L30–39) lee `path.join(lockPath,"owner.json")` vía `readUtf8FileBounded` (`resource-limits.mjs` L41: `open(filePath,"r")`, lectura, `close` en L52, sin `fstat`) y cualquier error de lectura/parseo colapsa a `null` (L38) ⇒ `not_owned`, sin borrar. Fail-closed ante owner ilegible: PARCIAL. Pero lo validado es igualdad de una cadena token (L69), sin esquema de owner (no se exige `pid` válido, a diferencia del contender L120–124), sin identidad de objeto. DEMOSTRADO.
2. **Catch amplio sin filtro.** El `catch (firstError)` de L74 no inspecciona `firstError.code` ni el tipo de error: **cualquier** rechazo —o throw síncrono— del primer `rm` dispara el segundo `rm` idéntico. No hay lista de errores transitorios, ni distinción entre «no se borró nada», «se borró parcialmente» y «se borró todo pero se reportó error». DEMOSTRADO. El comentario L75–76 declara la intención (no borrar el resultado de persistencia; reintentar una vez), pero la intención no acota el disparo.
3. **`force:true` y ENOENT.** Con la semántica documentada de Node, `fs.rm(path,{force:true})` ignora la ausencia del path: un lock ya desaparecido, por sí solo, **no** hace rechazar el primer `rm` real y por tanto no dispara el retry. PARCIAL (semántica de API documentada; versión exacta de Node/libuv en R1 no verificada en esta misión: UNKNOWN ese fingerprint). Corolario importante: la rama «el lock desapareció y el primer rm falló por ENOENT» no es alcanzable con el `fs` real; sí lo es con un `fsModule` inyectado que lance ENOENT, porque el catch no filtra — pero la facade de producción no admite inyección (`continuity-store.mjs` L21, L43–48), así que esa vía es de test/internal, no de producción. DEMOSTRADO el catch sin filtro; PARCIAL la semántica `force`.
4. **`recursive:true` sin cota.** Ambos `rm` destruyen el subárbol completo que en el instante del recorrido cuelgue del nombre `lockPath`, no el conjunto validado (`{contenido de owner.json}`). Hijos insertados/sustituidos tras L68, o presentes en un lock sucesor, entran en el conjunto destruido sin validación alguna. DEMOSTRADO como diseño; el orden exacto de recorrido de `fs.rm` en la versión Node de R1 es UNKNOWN sin fingerprint/ejecución autorizada.
5. **Sin pausa entre fallo y retry, pero con asincronía real.** Entre el rechazo del primer `rm` y la invocación del segundo no hay `await`, timer ni relectura: el catch invoca `fsModule.rm` en la misma continuación. Eso acota la ventana «de código», pero no la cierra, por tres razones independientes:
   - el segundo `rm` es asíncrono: su resolución de path y recorrido efectivos ocurren después de la invocación (cola del threadpool de libuv / scheduling del SO), y un sucesor puede adquirir en ese intervalo si el nombre ya quedó libre;
   - el proceso A puede ser desplanificado (preempción, GC, contención de CPU, throttling en Android/Termux, SIGSTOP) en cualquier punto, incluido entre la finalización efectiva del primer `rm` y la ejecución del catch, estirando la ventana sin límite de código;
   - el primer `rm` mismo tiene duración: durante su recorrido el nombre puede cambiar de objeto (ver §1.3, caso 4).
   DEMOSTRADO que el código no introduce serialización alguna frente a esas tres fuentes; la probabilidad/frecuencia en R1 es UNKNOWN (no medida, no ejecutado).
6. **El resultado enmascara.** Si el segundo `rm` resuelve, A devuelve `released_after_retry` (L80–83) y borra la marca `lockReleaseFailures` (L79) aunque lo destruido haya sido el lock de un sucesor: el resultado es indistinguible del retry legítimo. Solo si el segundo también rechaza se registra fallo (L85) en el `Set` process-local indexado por path léxico (L13, L43). DEMOSTRADO.

### 1.2 Qué errores disparan el retry y qué estado dejan

El disparo es incondicional ante rechazo (L74). Lo que importa para la alcanzabilidad es el estado del nombre tras el primer fallo. Cinco clases exhaustivas por estado resultante:

| # | Estado tras primer `rm` rechazado | ¿Puede B adquirir legítimamente antes del 2.º `rm` efectivo? | Ejemplos de causa (no exhaustivo) |
|---|---|---|---|
| 1 | Nada borrado; nombre sigue ligado al lock de A | **No por sí solo**: `mkdir` de B da `EEXIST` (L58/L101) y B espera (poll cada 10 ms, L11/L143). Requiere un tercer removedor que libere el nombre (limpieza externa/O6 manual, `simulate.mjs` reclaim L74, otra invocación de `release`, actor RAW) **y** que B gane la carrera contra el 2.º `rm` ya invocado/en cola, o que A esté desplanificado entre fallo y retry | `EACCES`/`EPERM` (padre sin escritura, sticky bit con otro dueño), `EROFS`, `EBUSY`, `EIO`, error inyectado sin efecto (el caso de los tests, §1.6) |
| 2 | Borrado parcial; el directorio lock de A sigue existiendo (p. ej. `owner.json` borrado, `rmdir` falló) | **No**: el nombre sigue ocupado; B obtiene `EEXIST`, lee owner ausente y hace `continue` inmediato (L112–114) en bucle apretado hasta deadline, sin clasificar stale a ninguna edad (ya registrado como C-b). El 2.º `rm` destruye el resto de A más cualquier hijo insertado entretanto | `ENOTEMPTY`/`EEXIST` por hijo concurrente, `EACCES` en un hijo, `EBUSY` en `rmdir` |
| 3 | Borrado completo del lock de A pero error reportado | **Sí, directamente**: el nombre está libre; B (contender en poll de 10 ms, o invocación nueva) hace `mkdir`+`writeFile(owner)` legítimos; si eso ocurre antes de que el 2.º `rm` resuelva/recorra el path, el 2.º `rm` destruye el lock de B | Con `fsModule` inyectado: demostrable por construcción (borrar y lanzar). Con `fs` real de Node: **UNKNOWN** si existe una ruta donde el recorrido completa el `rmdir` y aun así rechaza (error posterior en rimraf/libuv, FS de red/FUSE con `ESTALE`/`EIO` tardío); no hay evidencia en el repo ni se ejecutó nada |
| 4 | El primer `rm` actuó ya sobre un sustituto (swap entre L68 y L71: TOCTOU clásico) y rechazó | **Sí**: es la composición del swap clásico con el retry; tras el fallo el nombre puede quedar libre o sustituido de nuevo, B adquiere, y el 2.º `rm` —sin ni siquiera la comprobación de cadena— destruye a B o a un segundo sustituto | Sustitución de directorio lock, de un componente padre (symlink), o inserción de hijo que provoca `ENOTEMPTY` |
| 5 | Error antes de cualquier syscall efectiva | Equivale a la clase 1 (nombre intacto) | Throw síncrono de `fsModule` inyectado; con `fs` real, argumentos constantes y válidos (L71) hacen esta clase no alcanzable por validación de argumentos: PARCIAL |

Lectura de conjunto: la secuencia del encargo (A valida → primer `rm` falla → lock desaparece/sustituido → B adquiere → segundo `rm` sin revalidar destruye a B) es **alcanzable como ruta de código** (DEMOSTRADO el control de flujo: nada en L67–92 lo impide, ni relectura, ni guarda de un solo uso, ni serialización con adquirentes), pero su manifestación runtime exige una de estas condiciones exactas, ninguna de las cuales está demostrada en R1:

- **Condición α (clase 3):** el primer `rm` libera el nombre y aun así rechaza, y B adquiere antes del recorrido efectivo del segundo `rm`. Con inyección es construible; con `fs` real es UNKNOWN.
- **Condición β (clases 1/5 + removedor):** un tercer actor libera el nombre entre el fallo y el segundo `rm` efectivo, B adquiere, y A pierde la carrera de scheduling. El removedor puede ser cooperativo/operativo (limpieza manual que el propio código anticipa en el comentario L49: «Explicit external cleanup removed the previously failed lock»; reclaim de `scripts/simulate.mjs` L70–75 si comparte namespace), sin adversario. DEMOSTRADO que el código contempla limpieza externa como evento normal; UNKNOWN su frecuencia/orden real.
- **Condición γ (desplanificación):** A queda pausado entre la liberación del nombre (por cualquiera de las vías anteriores) y la ejecución del catch/segundo `rm`, mientras B completa `mkdir`+owner. No requiere adversario ni error exótico; requiere solo scheduling desfavorable. La ventana de código sin pausa es estrecha, pero el código no pone cota a la pausa del proceso.
- **Condición δ (clase 4):** sustitución previa (actor con escritura en el directorio; cobertura COVERED/RAW UNKNOWN por O7/P09) que convierte el primer fallo en antesala del segundo borrado sin validación.

En las cuatro, el segundo `rm` destruye el lock de B si B ya creó directorio+owner bajo ese nombre y el recorrido lo alcanza: `recursive:true` elimina `owner.json` de B y el directorio; `force:true` hace que incluso un B a medio crear (directorio sin owner, o owner sin directorio imposible) se borre sin error y A reporte `released_after_retry`. DEMOSTRADO como semántica del código invocado; no ejecutado.

Lo que **no** basta para la raza, y conviene no afirmar: un primer fallo tipo `EACCES` sin efecto (clase 1, el único caso que los tests inyectan) con B como único otro actor cooperativo **no** produce sucesor destruido, porque B no puede adquirir mientras el nombre siga ocupado y el segundo `rm`, al borrar por fin el lock de A, no vuelve a recorrer el nombre tras completarse. Si B crea su lock después de que el segundo `rm` terminó, está a salvo de A. La raza necesita liberación del nombre **antes** del recorrido efectivo del segundo `rm`, no solo «un error transitorio». Esta precisión acota el hallazgo semilla sin debilitarlo: el defecto de diseño (segunda destrucción sin revalidación ni identidad) es incondicional; su manifestación contra un sucesor legítimo es condicional a α/β/γ/δ.

### 1.3 Ventanas TOCTOU adicionales que el retry multiplica

No es una ventana, son cuatro, y el retry añade las dos últimas:

- **T1 — lectura→primer rm:** entre el cierre del handle de owner (`resource-limits.mjs` L52) y el recorrido de L71, el nombre (incluidos componentes padre, sin dirfd/`O_NOFOLLOW`; no-claim declarado Continuity L323–327, Chronicle L202–206) puede pasar a otro objeto. Swap clásico ya registrado.
- **T2 — dentro del recorrido recursivo:** la enumeración de hijos y su borrado no son atómicos; un hijo insertado/sustituido durante el recorrido (hardlink a protegido incluido) puede ser eliminado sin haber sido validado; borrar ese nombre decrementa `nlink` del protegido = afectación C3 (spec: decisiones D3/D4, blob `6cc5b214…`; design package §2, blob `23d37c07…`). DEMOSTRADO como ausencia de cota/enumeración previa; orden exacto del recorrido UNKNOWN en R1.
- **T3 — primer fallo→segundo rm:** la ventana propia del retry (§1.2). A diferencia de T1, aquí ni siquiera hay una comprobación de cadena que el sustituto deba superar: cualquier objeto bajo el nombre es destruido, incluido un lock sucesor con token distinto que en T1 habría producido `not_owned` si se hubiera releído.
- **T4 — dentro del segundo recorrido:** igual que T2, sobre el objeto que entonces ocupe el nombre (posiblemente B a medio adquirir: directorio creado, owner aún no escrito — B está entre su L58 y su L60 —; el `rm` de A lo elimina y el `writeFile` de B falla o recrea `owner.json` en un directorio ya condenado, según interleaving; en ambos casos la exclusión de B queda rota sin que B lo sepa hasta su propio release). DEMOSTRADO como interleavings posibles del código de ambos; no ejecutado.

Además, la clausura `release` no tiene guarda de un solo uso (L67–93): dos invocaciones concurrentes pueden ambas superar L69 y la segunda `rm` alcanzar un sucesor creado tras la primera — la misma forma de raza sin necesidad de error. Los wrappers actuales llaman una vez (Continuity L387/L470/L561; timeout L96; Chronicle L282/L377), así que es riesgo de seam/API interna: PARCIAL su alcanzabilidad en producción, DEMOSTRADA la ausencia de guarda.

### 1.4 Garantías comprometidas si la raza se manifiesta

1. **O4/R-OBJ y APP-OWNER:** se destruye un objeto (lock de B) no atribuido a la operación de A; el token validado en L69 no liga con el objeto afectado por L78. Es exactamente la definición B2 incumplida (design package §2; decisiones D3: token/nombre/PID/edad/hash aislados no bastan). NO DEMOSTRADO B2, con contraejemplo de diseño adicional al swap clásico.
2. **Exclusión mutua:** B cree poseer el lock mientras un tercero C ya puede adquirir el nombre liberado por A. Dos escritores concurrentes sobre el mismo store comparten además el temporal estable `${filePath}.tmp` (Continuity L208/L213–214): la comprobación de revisión (L524–527 aprox.) deja de ser condicional sobre el objeto leído y la publicación `rename` puede pisar la del otro — lost update sin detección necesaria. DEMOSTRADO el acoplamiento en código; manifestación UNKNOWN.
3. **Veracidad del resultado (O9):** A reporta `released_after_retry` (éxito) y borra la marca de fallo (L79); B descubrirá `not_owned` en su release (L69) y su wrapper lo convertirá en bloqueo con persistencia confirmada (Continuity L472/L563 aprox.), atribuyendo el problema a B. La separación persistencia/release (O9a, PARCIAL) sobrevive, pero el hecho «A destruyó el lock de B» no queda registrado en ningún resultado ni estado. DEMOSTRADO.
4. **Retención de residuos / O6:** el lock de B es un residuo vivo de una operación admitida; destruirlo sin expediente contradice D4 (retención indefinida, sin purga automática) y D2 (ninguna ausencia/token reclasifica; salida solo manual por incidente), blob `6cc5b214…`. DEMOSTRADO como contradicción normativa si se manifiesta.
5. **B3/readmisión:** la desaparición del nombre se trata como disponibilidad (adquisición normal; y en Continuity, marca de fallo + ENOENT ⇒ readmisión, L47–51). La raza fabrica esa ausencia destruyendo al sucesor, componiendo B2 con la readmisión por ausencia ya registrada. PARCIAL/DEMOSTRADO según eslabón.
6. **C3/nlink:** si el subárbol destruido contiene un hardlink a un inode protegido (insertado en el lock de B o en un sustituto), su borrado decrementa `nlink` aunque el contenido sobreviva: afectación aunque se restaure. DEMOSTRADO como semántica; presencia de tal hijo requiere actor con escritura: UNKNOWN cobertura.

### 1.5 Alcance: Continuity vs Chronicle vs resto de `src/nexo`

Grep exhaustivo en esta misión sobre `src/nexo` + `scripts` de `rm|unlink|rmdir|rename|mkdir|token|release` (HEAD `14419197`): los únicos locks con token son Continuity, Chronicle y `scripts/simulate.mjs`. DEMOSTRADO el inventario en ese perímetro; consumidores fuera del repo = UNKNOWN (P09).

| Sitio | Patrón | Retry sin revalidar |
|---|---|---|
| Continuity release L71→L78 | token→`rm`→(fallo)→`rm` | **Sí, único caso** |
| Continuity cleanup tras fallo de owner L64 | `rm` recursivo sin validación alguna (aún no hay owner legible), error tragado `.catch(()=>{})` | No es retry; es destrucción con cero eslabones (ya registrado W2) |
| Continuity temporales L199, L216; `unlink` L268/L310; `rename` L214 | borrado/publicación por nombre, sin token | No; misma clase B2 sin retry (§2.3) |
| Chronicle release L74–85 (blob `59d2fdeb…`) | token→un solo `rm`; fallo ⇒ `{status:"failed"}` sin reintento y sin marca persistente ni process-local | **No.** Ventana T1/T2 idéntica; T3 ausente. A cambio, el fallo no deja registro alguno (peor para B3, ya registrado) |
| Chronicle cleanup owner L71, temporales L178/L195, `rename` L193 | gemelos de Continuity | No |
| `scripts/simulate.mjs` release L61–64 | token→un solo `rm`, sin resultado | No |
| `scripts/simulate.mjs` reclaim L70–75 | clasifica stale por PID+edad y `rm` por nombre **sin token**, luego continúa | No es retry; es removedor automático con predicado prohibido como autoritativo — el actor β más concreto dentro del repo si comparte namespace (cobertura UNKNOWN, O7) |
| `scripts/simulate.mjs` temporales L246, `rename` L251, cleanup L253 | borrado por prefijo en `Promise.all`, sin atribución | No |

Conclusión de alcance: el retry sin revalidación es **específico de Continuity**; generalizarlo a Chronicle sería incorrecto (coincide con el checkpoint §3). Pero la clase «destrucción por nombre tras validación de cadena o sin validación» cubre los tres locks y todos los seams de temporales/publicación. DEMOSTRADO.

### 1.6 Qué pruebas lo detectarían y cuáles no

Existentes (leídas, no ejecutadas):

- **No detectan:** tests de retry Continuity L409–466 (blob `5c622a3c…`): inyectan `EACCES` una vez sin efecto sobre el lock (clase 1), sin sucesor, y asertan `released_after_retry` + ausencia final del `.lock` (L436–440, L462–466). Ese oráculo —ausencia final del nombre— es exactamente el que no discrimina entre «borró lo suyo» y «borró al sucesor». El test de fallo persistente L468–501 inyecta fallo en ambos intentos y aserta retención + bloqueo del mismo proceso: tampoco introduce sucesor entre intentos. El test `not_owned` L671–709 falsifica `open` para devolver otro token en la única lectura: demuestra la rama L69 con fs simulado, no supervivencia de un objeto real, y no combina con fallo del primer `rm`. El test interproceso L330–406 aprox. demuestra espera y reanudación tras retirada explícita, sin fallo de release intercalado.
- **Detectaría (diseño de oráculo, no ejecutado ni seleccionado como mecanismo):** `fsModule` inyectado cuyo primer `rm(lock)` (a) elimina realmente el lock de A y lanza `EACCES` (condición α construida), o (b) lanza sin efecto y el harness retira el lock externamente (condición β); barrera determinista que retiene el segundo `rm` de A hasta que B adquiere de verdad (`mkdir`+`owner.json` con token de B, identidad dev/ino y contenido registrados antes); después se libera el retry y se aserta: lock y owner de B intactos (mismo objeto, mismo contenido), A no reporta `released_after_retry` como éxito limpio, y C no puede adquirir mientras B posee. Con el código actual, la predicción estática es que B sería destruido y A reportaría éxito: el test **fallaría contra el blob `129ece5a…`** — predicción de análisis, no resultado. Variantes necesarias para no dar falso PASS a un arreglo parcial: sustituto centinela en vez de sucesor (T3), hijo hardlink a protegido dentro del lock sucesor (C3/nlink), swap tras una eventual relectura de token (demuestra que releer token cierra T3-sucesor pero no T1/T2), doble `release()` concurrente, y control Chronicle (sin retry: el sucesor sobrevive a ese seam concreto, no a T1).
- **No bastaría:** repetir el retry con sleeps probabilísticos sin barrera (un PASS puede ser scheduling afortunado), asertar solo ausencia/presencia final del nombre sin identidad de objeto, o inyectar el fallo sin liberar el nombre (clase 1: nunca crea sucesor).

### 1.7 Evidencia que refutaría la hipótesis

La hipótesis tiene dos capas; refutar una no refuta la otra:

- **Capa diseño** («la segunda destrucción no está ligada a identidad/atribución»): solo la refuta un blob distinto donde L78 esté condicionado a una verificación ligada al objeto afectado en el seam real, o donde el retry no exista. Ninguna evidencia runtime sobre el blob actual la refuta, porque es una propiedad del texto L67–92. DEMOSTRADO.
- **Capa manifestación** («un sucesor legítimo puede ser destruido sin adversario»): la refutaría, para un claim acotado y declarado, la conjunción de: (i) prueba de que con el `fs`/Node/FS del target el primer `rm` nunca libera el nombre rechazando (cierra α) **y** (ii) exclusión demostrada de todo removedor externo/`simulate.mjs`/limpieza manual del namespace durante release (cierra β/δ) **y** (iii) cota demostrada de desplanificación o serialización adquirente↔retry que impida a B completar la adquisición antes del segundo recorrido (cierra γ) **y** (iv) guarda de un solo uso de `release`. Hoy no existe ninguna de las cuatro en el repo: (i) UNKNOWN sin fingerprint R1, (ii) contradicha en intención por el comentario L49 y por `simulate.mjs` L74, (iii) ausente en código, (iv) ausente en código. Una ejecución donde la raza no ocurra no refuta nada (es una raza); un test con barrera que la fuerce y aun así el sucesor sobreviva sí refutaría la manifestación para ese seam — y con el código actual la predicción estática es la contraria (§1.6).

---

## 2. Modelo B2 completo

### 2.1 Objetos, roles y lifecycle (lo que APP-OWNER tendría que ligar)

Spec aplicable: APP-OWNER = atribución estricta objeto exacto ↔ operación admitida ↔ rol ↔ lifecycle; token/nombre/PID/edad/hash/FS-OWNER aislados no bastan; sin atribución demostrada, retener residuo y UNKNOWN/BLOCKED (decisiones D3, blob `6cc5b214…`; design package §2, blob `23d37c07…`). R-OBJ (identidad del objeto anclado/abierto) y R-NAME (el nombre aprobado sigue resolviendo a ese objeto) son claims separados y no fusionables (normative delta §3, blob `7a6fcd2e…`). FS-OWNER (UID/GID/mode/ACL) es capa distinta de APP-OWNER (ibíd. §7). Aliases de raíz/directorio (symlink, bind mount, ruta alternativa) ≠ aliases de archivo (hardlinks); raíz única aprobada, ambigüedad ⇒ STOP/UNKNOWN (decisiones D1). C3/G2: desplazamiento temporal de nombre protegido o delta de `nlink` de inode protegido = afectación aunque se restaure (design package §2; checkpoint §7).

Objetos reales del diseño actual y su lifecycle:

| Objeto (nombre) | Rol | Nace | Muere / se desplaza | Identidad capturada en código |
|---|---|---|---|---|
| Directorio padre / raíz | Namespace contenedor; su resolución define todos los demás | Preexistente (configuración `filePath` «trusted», Continuity L325–327) | Swap de componente/symlink/bind-mount lo redefine sin tocar nombres hijos | Ninguna en stores; preflight bootstrap Continuity: `lstat`+`realpath` de raíz y padres, rechazo de symlink (bootstrap-contract L41–56), sin fd retenido y solo en ese camino: PARCIAL |
| Store `filePath` | Documento canónico (revisión) | `rename(temp,filePath)` L214 / `copyFile EXCL` L282 (Continuity), `rename` L193 (Chronicle) | Cada commit desplaza el nombre a un objeto nuevo; el objeto leído para la revisión (L524 aprox.) no es el objeto publicado ni se liga a él | Ninguna (sin dev/ino/fd/nlink en `src/nexo`: grep §2.4) |
| Lock `${filePath}.lock` (directorio) | Exclusión cooperativa por existencia de nombre | `mkdir` L58 (Continuity) / L65 (Chronicle) / L59 (simulate) — única creación atómica por nombre del diseño | `rm` recursivo por nombre (L71/L78; Chronicle L78; simulate L63/L74) | Ninguna; solo la cadena del path |
| `owner.json` dentro del lock | Registro APP-OWNER pretendido `{pid,token[,createdAt]}` | `writeFile` por path L60/L67, sin modo restrictivo, siguiendo symlinks | Con el `rm` recursivo; o sustituible independientemente dentro del mismo directorio lock | Contenido leído y cerrado sin `fstat` (`resource-limits` L41–52); token = `${pid}-${Date.now()}-${Math.random()…}` L53/L61, legible por quien lea el archivo |
| Temporal estable `${filePath}.tmp` | Búfer de publicación compartido por nombre fijo | `writeFile` L213/L192 (trunca si existe; sigue symlink; escribe a través de hardlink) | `rename` a store, o `rm` de limpieza L216/L195, o barrido L199/L178 | Ninguna; ni siquiera único por operación |
| Temporales legacy `${base}.tmp-*` | Residuos de versiones/operaciones previas | Desconocido para el barrido | `removeStaleTemporaryFiles` L173–201 / L152–180: escaneo `opendir`, filtro `entry.isFile()`+prefijo (L188/L167), cierre, borrado por path de la lista (L199/L178) | Nombre y tipo Dirent en el instante del escaneo; nada al borrar |
| Temporal único de `initializeExclusive` | Fuente de revisión 0 | `open(wx,0o600)` L276 — creación exclusiva real | `copyFile(temp,filePath,COPYFILE_EXCL)` L282 leído **por nombre** tras `close` L279; `unlink(tempPath)` por nombre L268/L310 | Exclusividad de creación PARCIAL; identidad no retenida tras cerrar |

Lifecycle de una operación admitida (Continuity commit): adquirir nombre lock → escribir owner → leer store por nombre → barrer temporales por prefijo → escribir temporal estable → `rename` sobre store → release (token→`rm`, con retry). Ningún paso registra un identificador de operación ligado a los objetos creados; el token liga, como mucho, «quien escribió este owner» con «quien leyó esta cadena», no operación↔objeto↔rol↔fase. APP-OWNER: NO DEMOSTRADO en todos los objetos de la tabla. DEMOSTRADO por inspección de los seams citados.

### 2.2 Identidad de objeto vs identidad de ruta

- Todo el diseño opera sobre **cadenas de path** re-resueltas en cada operación (`mkdir`, `writeFile`, `open`, `stat`, `rm`, `rename`, `unlink`, `access`): cada syscall vuelve a resolver padre→…→componente final en el namespace vigente en ese instante. No hay dirfd, `openat`/`openat2`, `O_NOFOLLOW`, fd retenido del lock/store/padre, ni comparación dev/ino en ningún punto de `src/nexo` (grep en §2.4; únicos `lstat`/`realpath` = preflight bootstrap L41–56, L80–90, sin ancla posterior). DEMOSTRADO.
- Consecuencia: R-NAME no se comprueba nunca en el instante destructivo, y R-OBJ no existe como dato. La igualdad de token es una propiedad del **contenido** leído en t₁; la destrucción es una propiedad del **nombre** en t₂>t₁. Entre ambos no hay vínculo atómico ni siquiera de identidad débil (stat-antes-de-unlink tampoco existe; y aunque existiera, no sería compare-and-unlink: checkpoint §3, design package §4). NO DEMOSTRADO B2.
- Matiz de blast radius por componente: sustituir el **componente final** del lock por un symlink a un directorio protegido, con la semántica habitual de `fs.rm` recursivo (lstat del final), elimina el enlace, no el destino — PARCIAL/UNKNOWN según versión Node/FS de R1. Sustituir un **componente padre** por symlink redirige en cambio todas las operaciones (mkdir/write/read/rm/rename) al árbol destino: blast radius completo. Sustituir **hijos** dentro del lock real (owner symlink: la lectura lo sigue; hijo hardlink: el borrado decrementa `nlink`) afecta sin swap del directorio. El modelo debe tratar final/padre/hijo como clases distintas; un oráculo que solo swapee el directorio entero no cubre padre ni hijo. DEMOSTRADO el diseño por path; semántica fina de rimraf UNKNOWN en R1.

### 2.3 Sustitución, alias y desplazamiento por clase

- **Directorio/archivos:** swap de lock, store, temporal u owner entre validación y uso en cada seam de §2.1; inserción de hijos en el lock antes/durante el `rm` recursivo (T2/T4). Conjunto destruido ≠ conjunto validado en todo `rm` recursivo y en el barrido por prefijo. DEMOSTRADO como ventanas; explotación requiere escritura en el directorio (cobertura UNKNOWN).
- **Hardlinks (alias de archivo):** store, temporal estable, owner o hijo del lock como hardlink a inode protegido: `writeFile` trunca el contenido protegido a través del nombre; `rm`/`unlink`/`rename`-sobre decrementan `nlink` o desplazan el nombre = afectación C3 aunque el contenido se restaure. El código no lee `nlink` jamás. DEMOSTRADO ausencia; clase separada de alias de raíz según D1/normative delta §6.
- **Symlinks:** padre (redirige todo), final del lock (ver matiz §2.2), `owner.json` (lectura/escritura siguen el enlace: `writeFile` L60 puede truncar el destino si el enlace preexiste o se inserta tras `mkdir`), temporal estable symlink (el barrido lo salta por no ser `isFile()` en Dirent, L188, y luego `writeFile` L213 lo sigue y trunca el destino). Resistencia a symlink explícitamente no reclamada (Continuity L325–327; Chronicle L204–206). DEMOSTRADO.
- **Namespace:** dos `filePath` léxicamente distintos que resuelven al mismo store (symlink de padre, `..`, bind-mount, FS case-insensitive, mount distinto, chroot/container/Android sandbox con vistas distintas) producen dos locks distintos para un mismo objeto: exclusión dividida sin sustitución. A la inversa, el mismo path léxico en namespaces/mounts distintos son objetos distintos con el mismo nombre. `lockReleaseFailures` indexado por path léxico (L43/L85) ni siquiera reconoce el mismo objeto por alias en el mismo proceso. `processIsAlive` (L25–28) interpreta PID en el namespace PID del observador. Preflight bootstrap mitiga PARCIALMENTE solo Continuity-bootstrap y sin ancla temporal. DEMOSTRADO el diseño léxico; qué namespaces coexisten en R1 = UNKNOWN (O8).
- **Desplazamiento temporal de nombres:** `rename(temp,filePath)` desplaza el nombre del store sea cual sea el objeto que lo ocupe en ese instante (sustituto protegido incluido) = afectación C3 si ese nombre era protegido; `rm`+recreación desplaza el nombre del lock entre propietarios (la raza §1 es un desplazamiento consumado contra B); renombrar el lock de A a otro nombre y crear uno nuevo deja a A validando contra el nuevo (token distinto ⇒ `not_owned`, fail-closed PARCIAL) pero a su retry —si el primer `rm` sobre el nuevo fallara— destruyéndolo sin validación. «Se restauró después» no neutraliza (C3). DEMOSTRADO como rutas; frecuencia UNKNOWN.
- **`nlink`:** nunca leído, nunca asertado; ningún oráculo en tests registra dev/ino/nlink de centinelas (tests L409–709 leídos). Rol del inode desconocido ⇒ según spec debería ser UNKNOWN/BLOCKED sin cleanup; el código borra igual. NO DEMOSTRADO.

### 2.4 Carreras por fase

Grep de primitivas en `src/nexo` + `scripts/simulate.mjs` (esta misión): sin `fsync`/`datasync`/`flock`/`fcntl`/`openat`/`O_NOFOLLOW`/`nlink`/`ino`; `fsync` solo en comentarios de no-claim (Continuity L323, Chronicle L202); `lstat`/`realpath` solo bootstrap-contract; `stat` solo edad del lock (Continuity L126, Chronicle L119, simulate L69). DEMOSTRADO en ese perímetro.

- **Adquisición:** `mkdir` da exclusión atómica **del nombre** entre cooperativos con el mismo path léxico y mismo namespace: PARCIAL (diseño demostrado; runtime R1 no ejecutado aquí). Ventanas: `mkdir`→`writeFile(owner)` (lock vacío observable; contender en `continue` apretado L114; swap en esa ventana convierte la escritura del owner en escritura sobre destino), deadline vencido tras adquirir (release tardío L94–98, que hereda toda la raza §1), alias ⇒ doble lock (§2.3), marca de fallo previa esquivada por alias o por ENOENT (L43–51).
- **Validación:** contender valida esquema+PID+edad (L120–140) pero solo para esperar/fail-closed, nunca para reclamar en los stores (stale ⇒ `LOCK_STALE_RECOVERY_REQUIRED` L139; Chronicle L131, con comentario explícito del riesgo check-then-rm): PARCIAL, es la decisión correcta dentro del diseño. Release valida menos que el contender (solo token, L69). `simulate.mjs` sí reclama por PID+edad (L70–75): inconsistencia de perímetro.
- **Liberación:** T1–T4 (§1.3), doble release sin guarda, cleanup de owner-fallido sin validación (L64/L71 Chronicle), resultado que enmascara (§1.4.3). Chronicle sin retry pero sin registro de fallo.
- **Recuperación:** no hay procedimiento en código: stale/fallo ⇒ error y espera de limpieza externa manual sin gate (los tests la hacen con `fs.rm` directo, p. ej. Continuity test L501/L709); tras la limpieza, readmisión automática por ausencia. O6 exige expediente+decisión expresa previa (D2); el código no puede distinguir limpieza O6 de borrado por cualquier actor o pérdida FS. NO DEMOSTRADO enforcement O6.
- **Publicación (adyacente B2):** barrido por prefijo sin atribución (L199/L178), temporal estable compartido y truncable por symlink/hardlink, `rename` que desplaza el nombre destino sin ligar al objeto leído, `initializeExclusive` fuerte en destino (`COPYFILE_EXCL` L282) y abierto en fuente/residuo (swap del temporal único entre `close` L279 y `copyFile` L282 publica sustituto como revisión 0; `unlink` L268/L310 puede borrar sustituto). PARCIAL el destino exclusivo; NO DEMOSTRADO el resto.

### 2.5 Garantías: existentes / faltantes / imposibles con la arquitectura actual

**Existentes (PARCIAL, acotadas a cooperativos, mismo path léxico, mismo namespace):** exclusión por `mkdir`; no borrar si el token leído difiere o el owner es ilegible en el instante de lectura (L69, L38); fail-closed ante owner malformado/oversized y ante stale clasificado en los stores (sin auto-reclaim); separación resultado persistencia vs release en el reporte (O9a); límites de recursos al leer owner/store (`resource-limits` L17, L33–55); destino exclusivo en `initializeExclusive`; preflight de raíz solo bootstrap Continuity.

**Faltantes (NO DEMOSTRADO / AUSENTE):** identidad del objeto validado y del afectado (R-OBJ); continuidad de nombre en el instante destructivo (R-NAME); atribución APP-OWNER operación↔objeto↔rol↔lifecycle; cota del conjunto destruido a lo validado; guarda de un solo uso e idempotencia de `release`; revalidación —o mejor, ligadura— en el retry; oráculo centinela/nlink/namespace; seam interno instrumentado entre última verificación y syscall; enforcement O6 y retención D4 en código; registro veraz del hecho destructivo cuando afecta a terceros.

**Imposibles o no alcanzables sin cambiar arquitectura/claim (análisis, sin seleccionar mecanismo):**

1. **Compare-and-unlink por path con `fs/promises` tal como se usa:** ninguna composición check-por-path + `rm`-por-path es atómica frente a sustitución entre ambos; añadir relectura de token o stat previo estrecha la ventana (cerraría el caso sucesor de T3 si la relectura ve el token de B) pero no la elimina (swap tras la relectura, T1/T2 intactos). Afirmar lo contrario sería falso PASS.
2. **APP-OWNER desde token/nombre/PID/edad/hash:** por spec ratificada no bastan (D3); ningún endurecimiento de la cadena (longitud, aleatoriedad) convierte conocimiento de un secreto legible en atribución de objeto/operación/lifecycle.
3. **Prevención frente a actor RAW same-UID con escritura en el directorio:** quien puede `rm` el lock directamente no es detenido por un protocolo cooperativo de nombres; frente a esa clase solo caben caracterización honesta del límite o un claim/perímetro distinto (clases COVERED/RAW/PRIVILEGED/UNCLASSIFIABLE, normative delta §4). Reclamar prevención sin clasificar actores es imposible de sostener.
4. **Distinguir limpieza O6 de desaparición cualquiera** mientras la ausencia sea la única señal (L47–51): sin registro durable de estado (territorio B3), ENOENT no puede significar a la vez «recuperado con expediente» y «nunca readmitir por ausencia» (O5).
5. **Garantía sobre el subárbol recursivo** mientras el conjunto destruido se defina por recorrido del nombre en t₂ y el validado por contenido en t₁: son conjuntos de naturaleza distinta; ninguna validación previa por path los iguala.

### 2.6 Qué evidencia cerraría B2 (sin seleccionar mecanismo)

Coherente con design package §4 y con el fragmento previo §1.4, concretado a este análisis: claim y clases de actor por escrito; seam interno real por cada seam destructivo de §2.1 (incluido el retry como seam propio, con la intercalación sucesor de §1.6); matriz de sustituciones final/padre/hijo × symlink/hardlink/swap/inserción × adquisición/validación/liberación/recuperación/publicación; oráculo antes/después con identidad dev/ino, contenido, `nlink`, nombre protegido no desplazado ni temporalmente, y resultado reportado coherente; criterio por escenario: sustituto/centinela intacto **o** cleanup no ejecutado con residuo retenido y bloqueo explícito; controles positivo/negativo con barreras deterministas, no sleeps; evidencia ligada a SHA exacto y target declarado (CI Linux ≠ R1). No demostraría cumplimiento: relectura de token sola, stat-antes-de-unlink, dirfd solo, token más fuerte solo, inspección posterior, ni más tests con fs inyectado que falsifican lecturas sin intercambiar objetos reales.

---

## 3. Conclusiones del área

1. El retry de Continuity (blob `129ece5a…` L74–83) es una segunda destrucción recursiva por nombre sin revalidación ni identidad, disparada por **cualquier** rechazo del primer `rm` (catch sin filtro); `force:true` hace que la mera ausencia no lo dispare con `fs` real, y un `EACCES` sin efecto con B cooperativo como único actor no basta para destruir a un sucesor. La destrucción de un sucesor legítimo sin adversario es alcanzable como ruta de código bajo las condiciones exactas α (primer `rm` libera el nombre y rechaza: construible con inyección, UNKNOWN con `fs` real en R1), β (removedor externo/operativo libera el nombre y B gana la carrera), γ (desplanificación de A) o δ (sustitución previa); manifestación runtime NO DEMOSTRADA y no ejecutada. Etiqueta: **defecto de diseño DEMOSTRADO; exploit/manifestación UNKNOWN**.
2. Es específico de Continuity; Chronicle (blob `59d2fdeb…` L74–85) no reintenta, y ningún otro sitio de `src/nexo`+`scripts` replica el patrón token+retry. La clase general «destrucción por nombre sin identidad del objeto afectado» sí cubre ambos stores, `simulate.mjs` y todos los seams de temporales/publicación.
3. Modelo B2: el diseño valida contenido en t₁ y destruye nombres/subárboles en t₂, sin R-OBJ, sin R-NAME en el instante destructivo, sin APP-OWNER, sin `nlink`, sin cota del conjunto destruido y sin enforcement O6/D4; las garantías reales son solo cooperativas y acotadas (§2.5). Varias garantías exigidas son imposibles con la arquitectura actual sin cambiar claim o arquitectura (§2.5), y ninguna composición check+`rm` por path las aporta.
4. Los tests existentes de retry (blob `5c622a3c…` L409–501) no pueden detectar la raza: inyectan la clase que no crea sucesor y asertan ausencia final del nombre. El oráculo que la detectaría está descrito en §1.6; su predicción estática contra el blob actual es FAIL, sin ejecutar.
5. Sin cambios de veredicto: B2 NO DEMOSTRADO, P07-C UNKNOWN/BLOCKING, M0 INCOMPLETE, `authorization: NOT_EVALUATED`. Siguiente acción mínima: decisión del propietario sobre alcance del claim B2 (actores, namespace, target) y, en su caso, autorización expresa de diseño documental de oráculos contra §1.6/§2.6. Ningún mecanismo seleccionado.
