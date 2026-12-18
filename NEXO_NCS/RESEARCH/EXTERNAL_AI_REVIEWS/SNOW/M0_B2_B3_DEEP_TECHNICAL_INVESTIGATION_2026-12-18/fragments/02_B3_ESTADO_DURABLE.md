# GRAND MISSION 02 — B3: estado durable + ausencia ≠ AVAILABLE

**Método:** READ-ONLY. Sin ejecutar código/tests, sin modificar el repo, sin seleccionar mecanismo. **Snapshot:** clon `~/workspace/nexo-ncs/aldea-ia` HEAD `14419197c3529cef744705eac3c3dc2615bb3578` (código `e91212f` según checkpoint blob `14889b6ee3f4d66d0f9b4d4b7f49e7abece890c3`, commit `361a2c6b`, §1/§4/§10). **Previo profundizado, no repetido:** `nexo-ncs-mision-nocturna-2026-12-17/fragments/A_P07C_B2_B3.md` §2 (cortes C-a…C-h, readmisión ENOENT, niveles de durabilidad). Este fragmento añade: verificación línea a línea de los 5 puntos B3, cortes *dentro* de release, durabilidad escritura por escritura, enumeración de causas de ausencia indistinguibles, y tabla escenario→observable→correcta→actual.

**Niveles:** DEMOSTRADO = inspección del blob/línea citados (demuestra el código, no runtime R1); PARCIAL = garantía real acotada; NO DEMOSTRADO = sin la evidencia que B3 exige; UNKNOWN = no resoluble con fuentes locales, faltante explicitado.

**Blobs:** Continuity `src/nexo/core/continuity-store-internal.mjs` `129ece5a2cd3d7cbe05e6cdac1dc7be653eb46d7`; Chronicle `src/nexo/core/chronicle-store.mjs` `59d2fdebbcd6ddfb3bbe9524d8da7f52397b4e3a`; facade `continuity-store.mjs` `4a32531175ca42ea2bc34513d7be0fce640abd8c`; `lock-deadline.mjs` `60f80eeb5f213fff539f5e4224a387898899d668`; bootstrap `continuity-bootstrap-internal.mjs` `e23a6d001d79faef4d32ceff90e520788ed9d8af`; consumidor `src/nexo/application/chronicle-append.mjs` `898c5af1e93734666e2924a675503739ed17e9bf`; `scripts/simulate.mjs` `ec322cdff76392d7c99a4f45bf35f76a8b91b667`. Abreviaturas: **C**=Continuity, **H**=Chronicle (history).

**Veredicto anticipado:** garantía BLOCKED durable demostrable: **NO DEMOSTRADO / AUSENTE** (DEMOSTRADO por inspección que no existe el objeto que la soportaría). Lo que sobrevive a la muerte del propietario es un *residuo* (directorio `.lock` ± `owner.json`) cuya interpretación depende de PID+edad+forma del owner — predicados prohibidos como autoritativos (checkpoint §4/§7) — y cuya desaparición readmite. P07-C sigue UNKNOWN/BLOCKING; M0 INCOMPLETE; `authorization: NOT_EVALUATED`.

---

## 1. Verificación de los 5 puntos B3 en código

### 1.1 Set process-local — DEMOSTRADO, y más débil de lo registrado

- Única memoria de «release fallido»: `const lockReleaseFailures = new Set()` a nivel de módulo (C L13), alta solo tras **doble** fallo de `rm` en release (C L84–85), baja al liberar (L72/L79) o al observar ENOENT (L50). Indexado por **path léxico** `lockPath` (L42–43, L85): un alias léxico del mismo objeto no encuentra la marca ni en el mismo proceso (ya registrado en nocturna §2.1; se confirma).
- Chronicle **no tiene Set ni equivalente** (H L74–86): release fallido solo existe en el objeto resultado devuelto al llamador en memoria. Si ese resultado se pierde o el proceso muere, no queda marca alguna, ni siquiera process-local. DEMOSTRADO.
- Dos agujeros nuevos dentro del propio Set:
  - **`not_owned` no marca nada** (C L68–69, H L75–76). `readLockOwner` traga *todo* error y devuelve `null` (C L30–39, H L48–57): owner ausente, truncado, malformado, oversized, permiso denegado o token ajeno colapsan en el mismo `not_owned`, sin alta en el Set. Los wrappers lo tratan como release fallido para *esa* operación (C L388–390/L472/L563, H L284/L379), pero la siguiente adquisición del mismo proceso no consulta marca alguna: si el lock desapareció entretanto, readmite; si persiste vacío, cae en el bucle ENOENT (§1.4). Es decir: la clase de fallo de liberación *más* ambigua (no se sabe de quién es el lock) es la que menos memoria deja. DEMOSTRADO.
  - **Cleanup de owner-fallo traga su propio fallo**: si `writeFile(owner.json)` falla, el `rm` de limpieza lleva `.catch(() => {})` (C L64, H L71) y se propaga el error original. Si ese `rm` también falla, queda lock vacío/parcial sin marca en Set y sin señal distinguible. DEMOSTRADO.

### 1.2 Stale por PID+edad — DEMOSTRADO, con la edad tomada de `mtime`, no de `createdAt`

- Constante `LOCK_STALE_MS = 60_000` (C L12, H L9). Stale ⇔ `age > 60_000 && !processIsAlive(pid)` (C L133–135, H L126), donde `age = Date.now() - stat(lockPath).mtimeMs` (C L126, H L119).
- Continuity escribe `createdAt: Date.now()` en el owner (C L54) pero **ningún código lo lee** (grep `createdAt` en `src/nexo`: único hit, C L54). La «edad» es el `mtime` del directorio lock, que cambia al crear/borrar hijos: la creación de `owner.json` lo refresca (aproxima el nacimiento), pero cualquier inserción/borrado posterior de un hijo lo vuelve a refrescar y retrasa el stale; un `utimes` puede adelantarlo (stale inmediato si el PID no vive) o ponerlo en el futuro (edad negativa: nunca stale). Chronicle ni siquiera escribe `createdAt` (H L67). DEMOSTRADO.
- `processIsAlive` = `process.kill(pid, 0)`, vivo si no lanza o si lanza `EPERM` (C L25–28, H L42–46). Consecuencias DEMOSTRADAS como semántica del predicado: PID reutilizado por proceso ajeno vivo ⇒ nunca stale (timeout perpetuo: fail-closed pero sin descubrimiento); zombie no cosechado ⇒ «vivo» hasta el reaping; PID de otro namespace/contenedor/arranque ⇒ número sin referente o referente equivocado; owner forjado con PID vivo ajeno ⇒ bloqueo indefinido, con PID muerto y `mtime` viejo ⇒ `STALE_RECOVERY_REQUIRED` aunque el lock sea reciente y legítimo en origen. El token no interviene en la clasificación stale del contender (solo esquema pid/token, C L120–124, H L113–117).
- Antes de 60 s, lock huérfano y lock de dueño vivo lento son **indistinguibles** para el tercero: espera hasta deadline (default 2 000 ms, `lock-deadline.mjs` L3) y timeout. La clasificación «stale» no descubre un estado registrado: infiere de dos predicados no autoritativos. PARCIAL como fail-closed cooperativo; NO DEMOSTRADO como descubrimiento B3.

### 1.3 Sin fsync en `src/nexo` — DEMOSTRADO

Grep `fsync|datasync|\.sync\(|syncfs|flock|fcntl` sobre `src/nexo` y `scripts` en este HEAD: únicos hits, los comentarios de no-claim (C L323: «does not claim fsync/power-loss durability»; H L202: idéntico). Ningún `FileHandle.sync/datasync`, ningún fsync de directorio tras mkdir/rename/rm, en ningún consumidor. Inventario completo de escrituras de ambos stores en §3. DEMOSTRADO como ausencia en código; el comportamiento resultante ante crash de SO/power-loss es UNKNOWN por FS/mount de R1 (O8), pero la *garantía* es AUSENTE por construcción: sin sync no hay compromiso de persistencia ni de orden que el código pueda reclamar.

### 1.4 ENOENT readmite — DEMOSTRADO, inventario completo de rutas

1. **Marca + ENOENT ⇒ marca borrada y adquisición continúa** (C L43–51). El comentario (L49) lo atribuye a «explicit external cleanup», pero el código solo observa ausencia: no distingue limpieza O6 de borrado por cualquier actor, pérdida FS, sustitución de padre o `rm` de `simulate.mjs`. Es readmisión automática por ausencia en su forma más literal. DEMOSTRADO.
2. **Ausencia de lock = adquisición normal** para proceso nuevo (C L57–58, H L64–65): no hay tombstone/registro que consultar antes del `mkdir`. DEMOSTRADO.
3. **Owner ENOENT ⇒ `continue`** (C L112–114, H L105–107): no readmite, pero salta *antes* de todo chequeo de edad/esquema, así que un lock vacío de cualquier antigüedad produce timeout repetido y jamás clasifica stale/BLOCKED (nocturna C-b). Además el bucle no duerme en esta rama (`continue` directo al `while`, C L55/L114): reintenta `mkdir`+lectura en caliente hasta el deadline. DEMOSTRADO.
4. **`stat(lockPath)` ENOENT tras EEXIST ⇒ `continue`** (C L127–130, H L120–123): razonable para liberación cooperativa en curso; indistinguible de desaparición por sustitución/pérdida. DEMOSTRADO.
5. **Store ENOENT en initialize ⇒ revisión 0** (§1.5). DEMOSTRADO.
6. Contrapeso PARCIAL: owner malformado/oversized/no-ENOENT ⇒ `LOCK_STATE_UNKNOWN` fail-closed (C L115–124, H L108–117); lock sustituido por archivo regular ⇒ lectura de `owner.json` da `ENOTDIR` ≠ ENOENT ⇒ `LOCK_STATE_UNKNOWN` (derivado de C L112–115/H L105–108). El fail-closed existe para *presencia corrupta*, no para *ausencia*: exactamente al revés de lo que B3 necesita, porque la ausencia es el estado al que convergen tanto la liberación legítima como la pérdida.

### 1.5 Bootstrap revisión 0 — DEMOSTRADO, con superficie exacta

- Continuity internal: `access(filePath)` ENOENT ⇒ envelope `storeRevision: 0` y publicación (C L431–445; exclusiva con `COPYFILE_EXCL` L443/L282, o `writeEnvelope` L444). La facade de producción **no expone** initialize (facade L43–48: solo `loadCurrent`/`commitIfCurrent`), pero el bootstrap interno sí lo alcanza: `bootstrapNexoContinuityStoreInternal` → `initializeExclusive(emptySnapshot())` (bootstrap-internal L21, con preflight de destino L9–15). DEMOSTRADO.
- Chronicle: `access` ENOENT ⇒ documento revisión 0 vacío (H L263–272), expuesto en el store (H L391) y alcanzado por el consumidor solo si `initializeChronicle=true` (default `false`, chronicle-append L38–40; preflight L319–330; initialize L343–352). DEMOSTRADO.
- Ninguna de las dos rutas puede distinguir «nunca existió» de «existió y desapareció»: no hay registro previo, epoch ni marca de historia que sobreviva al store. Si el store se pierde tras operar (borrado, power-loss sin fsync, sustitución de padre), el siguiente bootstrap autorizado recrea AVAILABLE en revisión 0 sin señal de discontinuidad; el preflight del consumidor (chronicle-append L317–330) solo evita bootstrap parcial entre stores compañeros, no detecta historia perdida. La mitigación real es de *alcance* (facade sin initialize; flag default false; bootstrap separado, chronicle-append L293–298): PARCIAL como contención de superficie, AUSENTE como detección. Si la superficie bootstrap entra o no en el claim es decisión del propietario (UNKNOWN, ya registrado).

---

## 2. Terminación durante la liberación: cada punto de corte del release

Release Continuity C L67–93; Chronicle H L74–86 (sin reintento, sin Set). «Muere» = SIGKILL/crash del propietario en ese punto, FS vivo. Tercero = proceso independiente posterior, mismo path léxico.

| Corte | Residuo observable | Clasificación del código al tercero | Nivel |
|---|---|---|---|
| R0 Antes de invocar release (negocio ya commiteado o no) | Lock + owner íntegros | Espera/timeout; stale solo >60 s + PID muerto | DEMOSTRADO (C L133–140, H L126–132) |
| R1 Durante `readLockOwner` (L68/L75) | Lock + owner íntegros (lectura no muta) | Como R0. Si no muere pero la lectura falla: `not_owned` sin marca (§1.1) | DEMOSTRADO |
| R2 Token no coincide → `not_owned`, proceso sigue vivo | Lock intacto, **sin alta en Set** | Tercero: como R0. Mismo proceso reintentando: sin memoria del episodio | DEMOSTRADO (C L69, H L76) |
| R3 Token coincide, muere antes del `rm` (L70–71/L77–78) | Lock + owner íntegros | Como R0: indistinguible de «nunca intentó liberar» | DEMOSTRADO |
| R4 Muere *durante* `rm` recursivo, owner borrado primero | Directorio lock vacío (± hijos) | Bucle owner-ENOENT → timeout a **cualquier** edad; nunca stale/BLOCKED (§1.4.3). La liberación parcial *degrada* el descubrimiento respecto a R0 | DEMOSTRADO el bucle; UNKNOWN el orden de recorrido de `fs.rm` en Node/R1 |
| R5 Muere durante `rm`, owner sobrevive, otros hijos borrados | Lock + owner | Como R0 (stale por PID+`mtime`; ojo: borrar hijos refresca `mtime`, la edad puede reiniciarse) | DEMOSTRADO el predicado; PARCIAL el efecto `mtime` (semántica FS) |
| R6 `rm` completa, muere antes de retornar/reportar (antes de L72–73/L79) | Nada | Adquisición normal = AVAILABLE. Correcto solo si negocio commiteó *y* el resultado llegó a quien debía; si el reporte se perdió, nadie puede saber que hubo operación (sin journal de resultado: O9b/O9c) | DEMOSTRADO |
| R7 Primer `rm` lanza (C), muere antes del reintento | Lock total o parcial según qué alcanzó el primer `rm` | R0 o R4 según residuo; sin marca (el Set solo se toca tras el segundo fallo, L85) | DEMOSTRADO |
| R8 Primer `rm` lanza, sucesor legítimo adquiere, reintento `rm` sin revalidar token (C L78) | Lock del sucesor destruido por el reintento | Reporta `released_after_retry` (L80–83) y borra la marca: **éxito falso**; el sucesor opera sin lock y un tercero puede entrar en concurrencia. Sin adversario | DEMOSTRADO como flujo (checkpoint §3); manifestación runtime UNKNOWN (no ejecutado) |
| R9 Doble fallo de `rm`, muere entre segundo fallo y `Set.add` (L84–85) o después | Lock remanente; marca muere con el proceso en ambos casos | Tercero: solo residuo (R0/R4). La ventana pre-`add` es irrelevante para terceros: la marca nunca fue observable fuera del proceso | DEMOSTRADO |
| R10 Release por deadline expirado tras adquirir (C L94–98, H L87–91), muere en ese release | Como R3/R4/R6 según punto | Ídem; además la operación nunca despachó negocio, pero el residuo es indistinguible de una que sí | DEMOSTRADO |
| R11 Chronicle: único `rm` lanza → `failed` en memoria (H L80–85), proceso muere después | Lock remanente, cero marca | Tercero: R0/R4. Ni siquiera el proceso vivo recuerda: reintento posterior solo encuentra el directorio | DEMOSTRADO |
| R12 Doble `release()` concurrente (sin guarda single-use, C L67/H L74) | Segunda llamada puede borrar lock sucesor creado tras la primera | `released` en ambas; alcanzabilidad en producción UNKNOWN (wrappers llaman una vez: C L387/L470/L561, H L282/L377) | DEMOSTRADO el seam; UNKNOWN la ruta |

**Lectura B3:** ningún corte de release *registra* BLOCKED. Los cortes o dejan residuo interpretable solo por PID+edad (R0/R3/R5), o residuo indescubrible (R4), o nada (R6), o éxito falso (R8). La liberación es una operación destructiva sin fase registrada: no existe «liberación en curso/incierta» como estado observable, así que su interrupción no puede descubrirse como tal. NO DEMOSTRADO B3 en todo el release.

---

## 3. Escritura parcial y durabilidad, escritura por escritura

Tres niveles que no deben mezclarse: **(i) muerte de proceso** (kernel y page cache vivos: lo ya entregado al kernel es visible; lo no emitido, no existe); **(ii) crash de SO / reinicio no ordenado**; **(iii) power loss**. Sin fsync (§1.3), en (ii)/(iii) el código no compromete ni persistencia ni orden: el resultado concreto depende de FS/mount/journal de R1 (UNKNOWN, O8), pero el *conjunto de resultados no excluidos* incluye pérdida, resurrección y reordenación de cada operación siguiente. «No excluido» = la garantía no lo prohíbe; no es predicción de frecuencia.

| Escritura | Muerte de proceso a mitad | Crash SO / power loss sin fsync |
|---|---|---|
| `mkdir(lock)` C L58 / H L65 | O existe el directorio o no; si existe sin owner → corte R4/C-b (timeout eterno) | Puede perderse (lock nunca existió para el tercero ⇒ AVAILABLE con negocio quizá despachado) o persistir sin owner. Orden mkdir→owner→I/O no comprometido |
| `writeFile(owner.json)` C L60 / H L67 | Owner truncado/parcial posible (apertura con truncado + escritura): contender lo clasifica `LOCK_STATE_UNKNOWN` si no parsea (fail-closed PARCIAL), o esquema inválido ídem; release del propio dueño daría `not_owned` sin marca | Owner puede aparecer vacío/parcial/ausente con directorio presente (→ bucle ENOENT o UNKNOWN según forma), o perderse el conjunto. Ninguna forma clasifica BLOCKED |
| `rm` lock (cleanup C L64/H L71; release C L71/L78, H L78) | Residuo parcial R4/R5; `force:true` enmascara ausencias parciales en el resultado | Borrado puede **resucitar** (lock liberado reaparece tras reinicio: bloqueo fantasma por PID+edad) o persistir borrado aunque el negocio asociado se pierda (AVAILABLE sobre historia perdida). Ambos sentidos no excluidos |
| `rm` temporales C L199 / H L178 (escaneo previo C L182–196/H L161–175) | Algunos temporales borrados, otros no; store viejo intacto. El siguiente escritor re-escanea y borra por nombre sin atribución | Borrados pueden resucitar: temporales reaparecidos serán borrados por el próximo `writeEnvelope`/`writeDocument` (C L211/H L190) o, en initializeExclusive, disparan `TEMPORARY_STATE_UNKNOWN` (C L237–238) — fail-closed PARCIAL, pero por presencia de temporal, no por estado BLOCKED |
| `writeFile(tmp estable)` C L213 / H L192 | Temporal truncado/parcial; store anterior intacto hasta el rename. Pero el temporal es **estable y reutilizado** (`${filePath}.tmp`): truncar destruye el temporal anterior, no hay generación previa que recuperar | Temporal puede persistir parcial (inofensivo hasta que un rename lo publique: no ocurrirá sin proceso) o perderse. El riesgo real es el rename siguiente |
| `rename(tmp, store)` C L214 / H L193 | Atómico en FS vivo: tercero ve store viejo o nuevo, nunca mezcla. PARCIAL real de *visibilidad*, no de durabilidad | **Atomicidad ≠ durabilidad:** sin fsync del temporal antes ni del directorio después, tras power loss puede reaparecer el store viejo (commit «confirmado» al llamador se pierde: revisión retrocede), perderse el nombre, o persistir el nuevo con contenido no sincronizado (parcial/ceros según FS). El llamador ya recibió `committed` (C L543/H L354) sin que nada lo ligue a persistencia real |
| `rm(tmp)` tras error C L216 / H L195 (`.catch` tragado) | Temporal residual posible, sin señal | Ídem resurrección/pérdida; el error original ya se propagó, el residuo no se registra |
| `open(wx,0o600)` + `handle.writeFile` + `close` temporal único C L276–279 | Temporal único parcial posible; destino intacto. `close` sin `sync`: entrega al kernel, no al medio | Contenido puede no persistir aunque `copyFile` posterior «publique» desde page cache |
| `copyFile(tmp, store, COPYFILE_EXCL)` C L282 | No atómico en visibilidad (el propio código lo declara, C L258–261; por eso `loadCurrent` Continuity toma lock): muerte a mitad puede dejar **destino parcial presente**. Después: initialize → `conflict/ALREADY_EXISTS` (C L431–432, L285–291), load → JSON inválido fail-closed; nadie clasifica BLOCKED ni puede reintentar bootstrap sobre el parcial sin intervención | Destino parcial puede persistir sin lock (lock perdido en el mismo evento): historia en revisión «0 corrupta» indistinguible de sustitución; o destino perdido ⇒ bootstrap recrea revisión 0 (§1.5) |
| `unlink(tmp único)` C L268/L310 | Temporal residual; si ya publicó, resultado `failed` con `persistenceStatus:"committed"` (C L293–302): separación O9a PARCIAL en memoria, sin registro durable | Resurrección del temporal ⇒ siguiente initializeExclusive fail-closed por temporal (arriba); pérdida ⇒ nada |

**Conclusión de la tabla:** en muerte de proceso, el diseño cooperativo es razonablemente fail-closed *salvo* R4/R6/R8 y la ausencia-readmite; en crash de SO/power loss no hay **ninguna** de las tres propiedades que B3 necesitaría —ni que BLOCKED persista, ni que AVAILABLE sea verdad, ni que el orden admisión→I/O→liberación se conserve— y el código lo declara (C L323, H L202). Un test SIGKILL en CI no demostraría (ii)/(iii), y extrapolar FS de CI a R1/Termux es inválido sin fingerprint. NO DEMOSTRADO para (ii)/(iii); PARCIAL para (i).

**Reinicio ordenado del sistema:** el SO normalmente vuelca page cache al apagar, así que el residuo suele persistir como en muerte de proceso — pero eso es comportamiento del entorno, no garantía del código (UNKNOWN como claim). Tras reinicio, además: todos los PID del owner son de un arranque anterior (muertos o reutilizados por procesos sin relación), la edad por `mtime` suele superar 60 s, y el reloj de pared puede haber saltado (NTP/manual) en cualquier dirección. Resultado típico: `STALE_RECOVERY_REQUIRED` si el PID no vive — descubrimiento por inferencia, no por registro — o timeout perpetuo si el PID fue reutilizado. La «recuperación» sigue siendo `rm` manual sin gate en código, tras el cual la readmisión es automática (§1.4.1–2). DEMOSTRADO el flujo; UNKNOWN el entorno R1.

**Proceso independiente que llega después:** solo puede mirar el mismo path léxico. Mismo path: clasifica según residuo (§2, §4). Alias léxico del mismo objeto (symlink de padre, `..`, bind-mount, FS case-insensitive): lock distinto, ve AVAILABLE y puede escribir en concurrencia con el dueño del otro alias — exclusión dividida sin sustitución alguna (C L21–23, H L40; preflight bootstrap Continuity mitiga PARCIAL solo ese camino y sin ancla temporal). Lector Chronicle: `loadCurrent` no toma lock ni consulta estado (H L234–237): entrega datos a través de lock vivo, huérfano o stale por igual — descubrimiento ausente para lectores. Lector Continuity: toma el lock (C L357–393), así que descubrir contención le cuesta mutar el namespace, y si muere leyendo fabrica el huérfano R0/R4 que bloqueará escritores sin haber escrito nada. Ninguna de las dos conductas es descubrimiento de BLOCKED. DEMOSTRADO.

**Desaparición/sustitución del objeto de coordinación:** lock borrado ⇒ readmisión (§1.4.1–2); owner borrado ⇒ timeout eterno (§1.4.3); owner sustituido válido ⇒ clasificación por PID/edad del sustituto, release propio `not_owned` sin marca; lock sustituido por archivo ⇒ `LOCK_STATE_UNKNOWN` fail-closed; lock sustituido por symlink a directorio con owner ⇒ se sigue el enlace (sin `O_NOFOLLOW`, no-claim C L325–327/H L204–206) y se clasifica el destino; padre sustituido/movido ⇒ el path resuelve a otro objeto: AVAILABLE fresco o `PARENT_PATH_UNAVAILABLE` (C L416–418/L505–507, H L251–253/L311–313) según exista; store sustituido por revisión menor ⇒ commit detecta conflicto solo si la revisión difiere de la esperada (C L526–528), initialize ve `conflict`; store borrado ⇒ §1.5. En ningún caso la sustitución produce un estado BLOCKED registrado: produce la clasificación que el objeto sustituto merezca por sí mismo. DEMOSTRADO por inspección de rutas; cobertura de actores (quién puede sustituir) UNKNOWN por O7/P09.

---

## 4. Tabla escenario → observable → clasificación correcta → clasificación actual

«Correcta» = la que B3/O1/O2/O5/O6 exigen (checkpoint §4/§7): tras admisión incierta, BLOCKED/UNKNOWN-STOP durable y descubrible, salida solo por reclasificación manual del propietario (O6); AVAILABLE solo con procedencia demostrada. «Actual» = lo que el código hace hoy (tercero independiente, mismo path, deadline default).

| # | Escenario | Observable por tercero | Correcta | Actual del código | Nivel |
|---|---|---|---|---|---|
| 1 | Virgin real, bootstrap autorizado, sin historia | Sin store, sin lock | AVAILABLE/initialize | Initialize revisión 0 | PARCIAL (correcto solo por procedencia externa al código) |
| 2 | Dueño vivo operando | Lock + owner válido, edad <60 s | No disponible (contención) | Espera → timeout | PARCIAL |
| 3 | Dueño muere tras owner, antes de I/O, tercero llega <60 s | Lock + owner, PID muerto | BLOCKED durable descubrible | Timeout, indistinguible de #2 | NO DEMOSTRADO |
| 4 | Ídem, tercero llega >60 s, PID no reutilizado | Lock + owner viejo, PID muerto | BLOCKED (salida O6) | `STALE_RECOVERY_REQUIRED` por inferencia PID+edad; tras `rm` manual, readmisión automática sin expediente | PARCIAL fail-closed; NO DEMOSTRADO B3 |
| 5 | Ídem, PID reutilizado por proceso vivo ajeno | Lock + owner viejo, PID «vivo» | BLOCKED | Timeout perpetuo, sin descubrimiento | NO DEMOSTRADO |
| 6 | Muere tras `mkdir`, antes de owner (o R4) | Lock vacío, cualquier edad | BLOCKED | Bucle ENOENT → timeout eterno, nunca stale | NO DEMOSTRADO (DEMOSTRADO el bucle) |
| 7 | Muere durante escritura de temporal | Lock+owner; temporal parcial | BLOCKED con fase conocida | Como #3/#4; fase indistinguible; temporal borrado por nombre en próxima escritura | NO DEMOSTRADO |
| 8 | Muere tras rename commit, antes de release | Store nuevo + lock huérfano | BLOCKED; commit y readmisión separados (O9) | Como #3/#4; revisión sugiere commit sin registro que lo ligue | NO DEMOSTRADO |
| 9 | Muere durante release (R4/R5) | Lock vacío o lock+owner | BLOCKED «liberación incierta» | Timeout eterno o stale por inferencia | NO DEMOSTRADO |
| 10 | Release completa, reporte perdido (R6) | Nada | UNKNOWN hasta reconciliar resultado | AVAILABLE, adquisición normal | NO DEMOSTRADO |
| 11 | Release doble-fallo, proceso muere (R9/R11) | Lock remanente, sin marca | BLOCKED durable | Solo residuo: #4/#5/#6 según forma | NO DEMOSTRADO |
| 12 | Release `not_owned` por owner ilegible, luego lock desaparece | Nada | UNKNOWN (nunca se supo de quién era) | AVAILABLE; ni el mismo proceso recuerda | NO DEMOSTRADO |
| 13 | Lock borrado por actor externo tras huérfano | Nada | Sigue BLOCKED/UNKNOWN (O5) | AVAILABLE; si había marca Set, ENOENT la borra (§1.4.1) | NO DEMOSTRADO (DEMOSTRADA la ruta) |
| 14 | `simulate.mjs` clasifica stale y borra el lock (L70–75) | Nada | BLOCKED/UNKNOWN | AVAILABLE para el siguiente; removedor automático por predicado prohibido si comparte namespace (perímetro UNKNOWN, O7) | DEMOSTRADO el código; UNKNOWN el perímetro |
| 15 | Store borrado/perdido tras operar, bootstrap invocado | Sin store, sin lock | UNKNOWN-STOP, jamás revisión 0 sobre historia | Revisión 0 recreada (§1.5) | NO DEMOSTRADO |
| 16 | Power loss tras commit confirmado, rename no persistió | Store viejo o ausente, lock quizá ausente | UNKNOWN (commit incierto) | Revisión retrocedida aceptada como verdad, o revisión 0; AVAILABLE | NO DEMOSTRADO; resultado concreto UNKNOWN por FS |
| 17 | Power loss, lock liberado resucita | Lock + owner de arranque anterior | AVAILABLE si liberación y commit persistieron; UNKNOWN si no se puede saber | Stale/timeout por PID+edad del arranque anterior: bloqueo fantasma o inferencia | NO DEMOSTRADO |
| 18 | Reinicio ordenado con huérfano | Lock+owner, edad ≫60 s, PID de otro arranque | BLOCKED descubrible | Stale si PID libre; timeout si reutilizado (§3) | PARCIAL/NO DEMOSTRADO |
| 19 | Tercero llega por alias léxico con dueño vivo en otro alias | Sin lock en su path | No disponible (mismo objeto) | AVAILABLE: exclusión dividida, concurrencia posible | NO DEMOSTRADO |
| 20 | Lector Chronicle con lock huérfano/stale | Store legible | Descubrir BLOCKED o lectura marcada no-admitida | `loaded` normal, lock ignorado (H L234–237) | NO DEMOSTRADO |
| 21 | Owner corrupto/truncado presente | Lock + owner ilegible | UNKNOWN-STOP | `LOCK_STATE_UNKNOWN` fail-closed | PARCIAL (única fila fail-closed por estado, y es por presencia corrupta) |
| 22 | Lock sustituido por archivo regular | Archivo en path `.lock` | UNKNOWN-STOP | `LOCK_STATE_UNKNOWN` (ENOTDIR) | PARCIAL |
| 23 | Padre sustituido por directorio vacío | Sin store, sin lock | UNKNOWN (namespace no demostrado) | AVAILABLE/bootstrap revisión 0 en el nuevo objeto | NO DEMOSTRADO |

Patrón de la tabla: el código acierta cuando hay **presencia** que clasificar (contención, corrupción) y falla sistemáticamente cuando la evidencia es **ausencia** (#10, #12–#16, #23) o **residuo sin fase** (#3, #6–#9). B3 es exactamente la garantía sobre esos dos casos.

---

## 5. Por qué la ausencia no puede interpretarse AVAILABLE

La ausencia de lock/registro/store es un observable con **muchas causas** que el código no puede discriminar porque no existe registro previo contra el que contrastarla. Enumeración de causas indistinguibles desde el observable «no hay lock» (todas convergen en adquisición normal, §1.4.2):

1. Nunca hubo admisión (virgin real) — única causa que legitima AVAILABLE.
2. Hubo admisión, negocio commiteó, liberación completó y se reportó (final feliz).
3. Liberación completó pero el reporte/resultado se perdió (R6): negocio quizá commiteado, nadie lo sabe.
4. El propietario murió antes de crear el lock pero después de despachar efectos fuera del store (el orden admisión→dispatch no está registrado en ningún sitio durable).
5. El lock existió y fue borrado por limpieza O6 legítima del propietario.
6. El lock existió y fue borrado por actor externo/cooperativo erróneo/`simulate.mjs` (§4 #13–#14) sin O6.
7. El reintento de release destruyó el lock de un sucesor (R8): ausencia fabricada por el propio protocolo.
8. Power loss/crash de SO perdió el lock (y quizá el commit) por falta de fsync (§3).
9. El lock existe pero en otro path: alias léxico, padre movido/sustituido, mount distinto, namespace distinto (§4 #19/#23).
10. El lock fue sustituido y el sustituto ya fue liberado/borrado: ausencia con historia de sustitución invisible.
11. FS recovery/rollback (snapshot, restauración, sincronización) revirtió el directorio a un estado anterior a la admisión.
12. El store y el lock desaparecieron juntos (borrado de directorio): indistinguible de virgin, bootstrap revisión 0 (§1.5).
13. Permisos/visibilidad: el tercero no puede ver el lock (otro usuario/mount namespace) y el `mkdir` en su vista tiene éxito sobre otro objeto. (Alcanzabilidad según despliegue: UNKNOWN.)
14. La marca de fallo existió solo en el Set de un proceso ya muerto (§1.1): ausencia de marca ≠ ausencia de fallo.

Formalmente: AVAILABLE es una afirmación sobre **historia** («no hay admisión incierta pendiente»), y la ausencia es una observación sobre **presente** («este nombre no resuelve»). Sin un registro durable escrito *antes* de la admisión y cuya ausencia también sea imposible o detectable, la inferencia presente→historia es inválida: las causas 2–14 producen el mismo observable que la 1. El código actual hace esa inferencia en tres sitios (§1.4.1, §1.4.2, §1.5), y en uno de ellos la escribe como comentario («Explicit external cleanup removed…», C L49) sin que exista evidencia que lo sostenga. DEMOSTRADO como análisis de las rutas; la lista de causas es exhaustiva respecto a las rutas del código inspeccionado, no respecto a entornos no fingerprintados (UNKNOWN O8).

Corolario para el diseño de evidencia (sin seleccionar mecanismo): cualquier B3 demostrable necesita que la ausencia sea *imposible de confundir*, es decir, un estado no-disponible comprometido durablemente antes de store I/O/dispatch, cuya desaparición/corrupción clasifique UNKNOWN y nunca AVAILABLE, y cuya única salida sea O6 registrada. Hoy no existe ninguno de los tres elementos.

---

## 6. ¿Garantía BLOCKED durable demostrable hoy? No. Qué evidencia la demostraría

**Hoy: NO DEMOSTRADO / AUSENTE.** No hay objeto de estado de admisión, no hay commit durable previo a I/O, no hay fsync, la única marca de fallo es process-local y parcial (§1.1), el descubrimiento es inferencia PID+`mtime` (§1.2), y la ausencia readmite (§1.4, §5). Los tests existentes no cubren el hueco: el SIGKILL de `tests/nexo/continuity-store.test.mjs` (blob `5c622a3c…` L396–402) es un watchdog sobre el *contender*, no la muerte del propietario poseedor; el stale se prueba con lock fabricado y `rm` manual (L325–328), que es exactamente la readmisión por ausencia sin gate. PARCIAL como caracterización cooperativa; NO DEMOSTRADO como B3. (Tests no ejecutados en esta misión.)

**Evidencia/pruebas que demostrarían B3** (sin seleccionar mecanismo; todo ligado a SHA exacto y target declarado, CI Linux ≠ R1):

1. **Crash real del propietario poseedor** (SIGKILL + reaping confirmado por el harness) en cada corte: antes/después del commit de estado no-disponible, tras owner, durante temporal, tras rename, y cada corte de release R0–R11, con barrera determinista en el seam interno real (no sleeps). Tercero independiente posterior debe fallar cerrado descubriendo el estado **sin** predicado PID/edad/ausencia. Variantes obligadas: PID reutilizado vivo, zombie, reloj adelantado/atrasado, `mtime` manipulado (`utimes` pasado/futuro), hijo insertado que refresca `mtime`.
2. **Anti-ausencia:** tras BLOCKED, borrar/sustituir/corromper lock, registro y store por separado y en conjunto (incl. padre sustituido y alias léxico): todo ⇒ sigue BLOCKED o UNKNOWN, jamás adquisición ni revisión 0. Bootstrap sobre historia previa ⇒ STOP demostrado.
3. **Orden:** estado no-disponible durable confirmado *antes* de store I/O y de cualquier dispatch; muerte antes de ese commit ⇒ oráculo de efectos demuestra que nada se despachó; muerte después ⇒ BLOCKED descubrible aunque lock y store desaparezcan.
4. **Release incierto como estado:** interrupción en cada corte R0–R12 deja estado descubrible equivalente a BLOCKED/UNKNOWN, incluido R6 (reporte perdido) y R8 (sucesor presente: su lock sobrevive o el resultado no es éxito falso).
5. **Niveles de durabilidad nombrados y separados:** muerte de proceso, reinicio, FS recovery, power loss. Cada nivel reclamado probado en el target del claim (ventana R1 autorizada si el claim lo incluye; fingerprint FS/mount/Node previo, O8); lo no probado, excluido del claim por escrito. Incluir resurrección de lock liberado y retroceso de revisión (§4 #16–#17) como escenarios con oráculo, no como imposibles asumidos.
6. **Salida única O6:** demostrar que ninguna ruta autónoma (TTL, PID, edad, ENOENT, restart, release, bootstrap, `simulate.mjs` en perímetro o excluido por escrito) restaura admisión; la reclasificación manual deja expediente y es la única transición a AVAILABLE.
7. **Lectura definida:** qué hace `loadCurrent` ante BLOCKED en ambos stores (hoy: Continuity crea lock, Chronicle ignora, §3), probado sin mutar namespace ni entregar estado como admitido.
8. **Separación O9 observable tras cada corte:** commit de negocio, resultado de release y readmisión como hechos independientes recuperables por tercero, no solo en el objeto resultado en memoria.
9. **Revisión adversarial independiente** de código+tests y CI exact-SHA; evidencia runtime en el target del claim o claim reducido en consecuencia.

Lo que **no** demostraría B3 aunque se añada: fsync solo sobre el lock actual (persistiría mejor un residuo que sigue sin fase ni semántica BLOCKED y cuya ausencia seguiría readmitiendo), TTL/reclaim automático más agresivo, token más fuerte, marca en disco borrada por el propio release sin registro de salida O6, más tests con fs inyectado o locks fabricados sin muerte real del poseedor.

---

## 7. UNKNOWNs que quedan abiertos

- UNKNOWN: mecanismo de estado durable (ninguno seleccionado; prohibido inferirlo), su orden de persistencia y su interacción con rename/copyFile.
- UNKNOWN: fingerprint R1 (FS/mount, semántica fsync, Node/libuv, orden de `fs.rm` recursivo) y qué nivel de durabilidad reclama el propietario (§3 ii/iii).
- UNKNOWN: procedimiento O6 operativo y su enforcement (hoy `rm` manual sin gate; §1.4.1 lo presume sin verificarlo).
- UNKNOWN: si bootstrap/initialize (internal + Chronicle con flag) entra en el claim o queda superficie excluida declarada (§1.5).
- UNKNOWN: perímetro de actores sobre el namespace (O7/P09), incluido `simulate.mjs` como removedor automático y la causa de ausencia #13 (visibilidad).
- UNKNOWN: alcanzabilidad en producción de doble `release()` (R12) y manifestación runtime de R8 (flujo DEMOSTRADO, ejecución no autorizada).

Sin cambios de veredicto respecto al checkpoint §10: B3/O1/O2/O5 GAP/UNKNOWN, P07-C UNKNOWN/BLOCKING, M0 INCOMPLETE, sin PASS nuevo. Siguiente acción mínima: decisión del propietario sobre alcance del claim B3 (niveles de durabilidad y actores) y autorización expresa de oráculos §6 antes de cualquier mecanismo.
