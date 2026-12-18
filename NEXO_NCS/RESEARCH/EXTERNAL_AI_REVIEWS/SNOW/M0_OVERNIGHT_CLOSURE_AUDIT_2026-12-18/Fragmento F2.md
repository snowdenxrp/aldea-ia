# GRAND MISSION 03 — FASE II A–C: refutación adversarial (B2 / B3 / P01-G)

**Método:** READ-ONLY, análisis estático. No se ejecutó código ni tests, no se modificó el repo, no se implementa corrección ni se selecciona mecanismo. Los informes previos (GM02, Misión Nocturna, Overnight Audit fragmentos A/B) se trataron como afirmaciones a atacar, no como evidencia. Toda afirmación de código se corroboró en el clon.

**Anclas verificadas en esta pasada:**

| Objeto | Ancla |
|---|---|
| Worktree | `~/workspace/nexo-ncs/aldea-ia` HEAD `14419197c3529cef744705eac3c3dc2615bb3578`, árbol limpio |
| Continuity | `src/nexo/core/continuity-store-internal.mjs` blob `129ece5a2cd3d7cbe05e6cdac1dc7be653eb46d7` (580 líneas) |
| Chronicle | `src/nexo/core/chronicle-store.mjs` blob `59d2fdebbcd6ddfb3bbe9524d8da7f52397b4e3a` |
| Fachada | `src/nexo/core/continuity-store.mjs` blob `4a32531175ca42ea2bc34513d7be0fce640abd8c` |
| Guard P01-G | `tests/nexo/p01g-continuity-no-bypass-guard.test.mjs` blob `aca865e7fdc13f2375fb46cc1c9db775e7e22dca` (542 líneas) |

**Niveles usados:** DEMOSTRADO (propiedad del texto/fuente citada) · CONTRADICHO · UNKNOWN (sin fuente que lo resuelva; no se eleva) · para C, la escala de 5 niveles pedida: **N1 defecto del scanner · N2 posibilidad sintáctica (JS válido colocable en raíz declarada) · N3 ocultación de un loader frente al guard · N4 loader/canal presente en el árbol · N5 bypass demostrado** (importador no autorizado efectivo). Ningún hallazgo de esta fase alcanza N5.

---

## A. Continuity / B2 — retry race y modelo de identidad

### A-1. El núcleo previo sobrevive: segundo `rm` por nombre sin revalidar (CONFIRMADO)
- **Evidencia primaria:** blob `129ece5a…` L67–92. La clausura `release` captura solo la cadena `lockPath` (L21–23, L42) y la cadena `token` (L53); ningún fd/dev/ino/nlink/tipo. Única validación L68–69 (igualdad de cadena `current?.token !== token`). Primer `rm(lockPath,{recursive:true,force:true})` L71; `catch` L74 sin inspeccionar `firstError.code`; segundo `rm` idéntico L78 sin releer owner ni identidad; éxito reportado como `released_after_retry` L80–83 y marca borrada L79.
- **Refutación intentada y fallida:** ¿guarda en consumidores o en la fachada? Los tres consumidores llaman `releaseLock()` una vez en `finally` (L387, L470, L561) y la fachada de producción no admite `fsModule` (blob `4a325311…` L21, L43–48: solo `filePath/lockDeadline/lockWaitMs`, expone solo `loadCurrent/commitIfCurrent`). Eso acota la inyección de fallos, no el defecto: el segundo `rm` sigue sin ligadura al objeto validado en L68.
- **DEMOSTRADO:** defecto de diseño (propiedad del texto). **UNKNOWN:** manifestación runtime en R1 (qué error real de `fs.rm` con `force:true` libera el nombre entre intentos; frecuencia de limpieza externa concurrente). Sin ejecución autorizada no hay exploit confirmado, y ninguno se afirma.

### A-2. Corrección de encuadre: el retry no es la única ventana; el primer `rm` ya es TOCTOU por nombre (NUEVO matiz contra el énfasis previo)
Los informes previos centran la raza en el *segundo* intento. Por inspección, la ventana existe ya entre la validación L68–69 y el primer `rm` L71: lo validado es el contenido de `owner.json` leído en un instante; lo destruido es «lo que el nombre `lockPath` resuelva cuando `rm` recorra el árbol». No hay identidad de objeto en ningún punto (grep propio en `src/nexo`: sin `fsync/datasync/flock/openat/O_NOFOLLOW/nlink/.ino` salvo no-claims en comentarios L323 y Chronicle L202). El retry **amplía** la ventana (añade un fallo intermedio y un segundo recorrido sin revalidar), no la crea. Consecuencia: una «corrección» que solo revalidara el token antes del retry seguiría sin ligar objeto afectado ↔ objeto validado; revalidar cadena no es identidad. Esto refuerza B2 NO DEMOSTRADO y debilita cualquier lectura de que el defecto es solo el retry.

### A-3. Alcance real de la «validación de propietario»: solo igualdad de token, sin forma ni pid (CONFIRMADO, más débil de lo que sugiere «owner»)
- `readLockOwner` L30–39 colapsa **todo** error (ENOENT, JSON inválido, límite de bytes, EACCES) a `null` ⇒ `not_owned` sin borrar: fail-closed parcial real, correctamente registrado antes.
- Pero en `release` no se valida forma del objeto, ni `pid`, ni `createdAt` (escrito L54, nunca leído en `src/nexo` según grep): basta que el JSON parseado tenga `token` igual. El token es legible por cualquier proceso con acceso al directorio y su entropía es `Math.random().toString(36).slice(2)` (L53, no CSPRNG, longitud variable). Por tanto la validación demuestra «quien escribió este `owner.json` conocía/copió la cadena», no «este directorio es el que creó esta clausura». Bajo el límite R1 ratificado (actor malicioso mismo-UID fuera de modelo, ver auditoría A-11) esto no es por sí solo incumplimiento; sí impide leer L68–69 como prueba de identidad de objeto.
- Contraste interno: el contendiente sí valida forma completa (L120–124: objeto, pid entero seguro, token no vacío) antes de clasificar stale; el poseedor al liberar valida menos que el contendiente al observar. Asimetría DEMOSTRADA por inspección.

### A-4. Otros `rm`/unlink por nombre sin ligadura que el inventario previo subordina (NUEVO / completado)
1. **L64:** si `writeFile(owner.json)` falla tras `mkdir`, `rm(lockPath,{recursive,force})` sin revalidar nada. El comentario presume «este proceso creó el directorio», pero entre `mkdir` L58 y ese `rm` el nombre pudo ser sustituido; se destruye por nombre un subárbol no verificado. Misma clase que A-2, sin token siquiera.
2. **Temporales por prefijo L173–201:** `removeStaleTemporaryFiles` escanea, acumula rutas por nombre/prefijo (`<base>.tmp`, `<base>.tmp-*`, solo `entry.isFile()`) y borra después por nombre (L198–200): ventana escaneo→borrado y atribución por prefijo, sin propietario. Se invoca dentro de `writeEnvelope` L211 bajo lock del store, lo que excluye escritores cooperativos del mismo store, no a terceros que escriban en el directorio.
3. **Temporal estable L208–216:** `<file>.tmp` compartido, truncado por `writeFile` y borrado por nombre en error; dos stores con distinto `filePath` que aliasen el mismo destino compartirían temporal sin coordinación (alias = UNKNOWN de despliegue).
4. **Temporal único inicial L262–310:** nombre con pid+timestamp+`Math.random`, creado `wx` 0o600 (L276) — la única creación exclusiva real — pero su limpieza `unlink(tempPath)` L268/L310 sigue siendo por nombre sin verificar identidad; el riesgo es menor por unicidad del nombre, no nulo por construcción.
- Ninguno de estos crea por sí solo destrucción de sucesor demostrada; todos confirman el modelo: **identidad = ruta re-resuelta en cada syscall**.

### A-5. Doble invocación concurrente de `release()`: defecto latente, no presente en el árbol (NUEVO, acotado)
La clausura no tiene guarda de un solo uso. Dos invocaciones concurrentes podrían ambas pasar L68–69 con el mismo token, la primera liberar, un sucesor adquirir, y la segunda ejecutar su `rm` L71 sobre el lock del sucesor — sin fallo intermedio ni adversario, solo doble llamada. **Refutación parcial de su relevancia hoy:** grep de consumidores muestra una sola llamada por operación (L387/L470/L561) y la clausura no se expone fuera de `acquireLock` (el timeout L94–97 devuelve el *resultado*, no la función). Clasificación: defecto de diseño DEMOSTRADO en la clausura; alcanzabilidad en producción UNKNOWN/no presente según el árbol actual. No debe citarse como raza cooperativa existente.

### A-6. La marca `lockReleaseFailures` es por cadena de ruta, no por objeto (NUEVO)
El `Set` process-local (L13) se clavea por la cadena `lockPath` derivada de `filePath` tal cual se configuró (L21–23, L42–51). Dos grafías del mismo destino (`./x.json` vs `x.json`, `dir/../dir/x.json`, symlink de padre) producen claves distintas: la readmisión por ENOENT de L43–51 puede esquivarse cambiando la grafía, y dos instancias del mismo proceso con grafías distintas no comparten marca. No hay canonicalización (`realpath` solo en preflight bootstrap, fuera de este blob). Esto acota aún más el parcial que B3/P05 pudieran reclamar de la marca: ni siquiera es por-recurso dentro del proceso, es por-cadena. Alias real en despliegue: UNKNOWN.

### A-7. Taxonomía α/β/γ/δ y claim de actores: se mantiene la corrección de la auditoría (CONFIRMADO)
No se re-deriva: γ es amplificador, no condición suficiente; δ presupone adversario y colapsa a α/β+adversario; el límite R1 ratificado excluye al malicioso mismo-UID, y lo UNKNOWN es la membresía COVERED y la clasificación del actor desviado/limpieza externa. Añadido de esta pasada: con A-2, incluso sin α–δ la ventana validación→primer `rm` existe como propiedad del diseño frente al oráculo de sustitución; lo que α–δ gobiernan es la *manifestación cooperativa*, no la existencia de la ventana. Comunicar «destrucción de sucesor sin adversario» sin esa distinción sigue siendo exageración.

**Veredicto A:** B2 **NO DEMOSTRADO** (sin cambio). DEMOSTRADO: retry sin revalidar, TOCTOU ya en el primer `rm`, validación = igualdad de token legible, destrucción por nombre en lock/temporales, marca por cadena. CONTRADICHO: que el defecto sea solo el retry; que L68–69 pruebe identidad/propiedad del objeto. UNKNOWN: manifestación α con `fs` real en R1, limpieza externa concurrente, alias de rutas en despliegue, doble `release()` en producción, fingerprint R1.

---

## B. B3 — residuo durable y garantía BLOCKED

### B-1. «B3 AUSENTE» sigue refutado como etiqueta; hay residuo durable parcial real (CONFIRMADO)
Ante muerte de proceso con kernel vivo, persiste el directorio `<file>.lock` + `owner.json` (creados L58/L60) y el sobre del store si existía. Un tercero cooperativo no readmite en silencio en varios casos:
- owner válido + edad >60 s + pid muerto ⇒ `LOCK_STALE_RECOVERY_REQUIRED` sin auto-reclaim (L133–140, con comentario explícito del riesgo check-then-rm);
- owner corrupto/forma inválida ⇒ `LOCK_STATE_UNKNOWN` (L115–124);
- lock sustituido por no-directorio ⇒ lectura de `owner.json` falla no-ENOENT ⇒ UNKNOWN (L112–116).
Eso es estado durable parcial con fail-closed parcial. La etiqueta canónica correcta es **GAP/UNKNOWN**, no AUSENTE. AUSENTE solo es defendible para el objeto que B3 exige y no existe: un registro BLOCKED previo a la I/O con fase, descubrimiento sin inferencia y salida solo por procedimiento autorizado.

### B-2. Pero el parcial es inferencia, no garantía: descubrimiento por pid/edad/ausencia (CONFIRMADO)
- La clasificación stale depende de `mtime` del directorio (L126) + `processIsAlive(pid)` (L25–28: `kill(pid,0)`, EPERM = vivo). Pid reutilizado, namespace de pid distinto, reloj/mtime manipulado o holder vivo >60 s cambian la clasificación sin que el residuo lo declare. `createdAt` se escribe y nunca se lee: el residuo no se autodescribe.
- **Lock vacío (muerte entre `mkdir` L58 y `writeFile` L60):** el contendiente lee owner ENOENT y hace `continue` (L112–114) sin llegar nunca a la comprobación de edad; cada intento agota su deadline y devuelve timeout. Resultado: bloqueo permanente de facto, indistinguible de contención legítima larga, sin clasificación stale ni salida registrada. Es a la vez «más fail-closed» de lo que sugiere GAP y peor como garantía: BLOCKED sin nombre, sin fase y sin procedimiento de salida en código.
- **Ausencia readmite:** marca de fallo + ENOENT borra la marca y continúa (L43–51, comentario que presume limpieza externa legítima sin verificarla); adquisición normal sin lock no distingue «nunca hubo» de «hubo y se limpió»; store ausente en initialize ⇒ revisión 0 sin distinguir virgen de historia perdida (initialize L431–445 aprox.; `loadCurrent` NOT_FOUND). Son 3 rutas de readmisión por ausencia (corrección de conteo de la auditoría A-10, verificada contra L43–51/L57–58/initialize), no 6.
- **La marca de doble fallo muere con el proceso** (Set L13, alta solo L84–85) y además es por cadena (A-6): reinicio ⇒ olvido total del fallo de release si el nombre ya no existe.

### B-3. Lectura independiente y reinicio/pérdida (CONFIRMADO por inspección)
- El lector cooperativo `loadCurrent` toma el mismo lock (L359–387): no hay lectura independiente del estado BLOCKED; o espera/timeout, o recibe stale/unknown. `owner.json` es legible por fuera, pero no contiene fase, operación, revisión esperada ni resultado: un lector independiente puede inferir «alguien estuvo», no «qué quedó bloqueado ni qué no debe readmitirse».
- Reinicio de proceso: sobrevive sobre+lock+temporales; no sobrevive la marca ni ningún resultado de release/commit en memoria. El resultado de una operación interrumpida entre `rename` L214 y el reporte al caller no queda registrado en ningún objeto durable: read-after-error solo distingue dentro de la misma llamada (commit L524–557 aprox.).
- Temporales residuales: `initializeExclusive` los trata como UNKNOWN (L223–247, L256), pero `commitIfCurrent`/`writeEnvelope` los **borra por prefijo** (L211) y `loadCurrent` los ignora. El mismo residuo es BLOCKED, basura borrable o invisible según la operación: no hay semántica única de residuo.
- Power-loss: sin `fsync/datasync` en `src/nexo` (grep: solo no-claims L323/Chronicle L202) y con no-claim explícito del propio código (L323–327: sin durabilidad power-loss, `filePath` configuración confiable, sin resistencia symlink). Contar power-loss como fallo B3 es dependiente del claim que el propietario fije; el comportamiento concreto en R1 es UNKNOWN (FS/mount desconocidos).

### B-4. Tabla de etiquetas por sub-garantía (sustituye cualquier etiqueta única)
| Sub-garantía B3 | Etiqueta | Base |
|---|---|---|
| Residuo físico tras muerte de proceso | PRESENTE (parcial) | lock+owner+sobre persisten L58/L60 |
| Fail-closed ante owner corrupto / stale | PRESENTE (parcial) | L115–140, sin auto-reclaim |
| Registro BLOCKED previo a I/O con fase | **AUSENTE** | ningún objeto tal en el blob |
| Descubrimiento sin pid/edad/ausencia | **GAP** | L25–28, L126, L133–135 |
| Anti-readmisión tras limpieza/ausencia | **GAP** (contradicho en 3 rutas) | L43–51, adquisición, initialize |
| Salida solo por procedimiento autorizado (O6) | **GAP** | limpieza externa presumida L49, sin gate |
| Lock vacío clasificado | **GAP** (bloqueo sin nombre) | L112–114 nunca llega a edad |
| Durabilidad power-loss | **GARANTÍA NO DEMOSTRADA** / no-claim | L323, sin fsync |
| Comportamiento en R1 | **UNKNOWN** | sin fingerprint |
| Garantía B3 completa | **BLOCKED / NO DEMOSTRADA** | conjunción de lo anterior |

Chronicle (blob `59d2fdeb…`) replica el patrón sin Set y sin retry (un solo `rm` L74–86, stale fail-closed L126–132), pero está fuera del perímetro protegido ratificado al nivel de Continuity (auditoría A-12): sus hechos cuentan como interferencia/colisión de namespace, no como B3 propio con igual peso de gate.

**Veredicto B:** B3 **GAP/UNKNOWN, garantía BLOCKED durable NO DEMOSTRADA** (sin cambio de gate). CONTRADICHO: «B3 AUSENTE» literal y los conteos 6 rutas / «solo 1 causa legitima». DEMOSTRADO: residuo parcial + inferencia pid/edad/ausencia + readmisión por ausencia + marca volátil por cadena + residuo temporal con semántica según operación. UNKNOWN: power-loss en R1, nivel de durabilidad reclamado, procedimiento O6 operativo, colisión de namespace en despliegue.

---

## C. P01-G guard (blob `aca865e7…`) — scanner adversarial

### C-1. El HIGH canónico sobrevive (CONFIRMADO, N1+N2+N3)
`canStartRegex` L23–44 decide solo por el token anterior: id en lista cerrada L28–31, o punct en conjunto L40–43 que **no** incluye `)`, `}`, `]`, `.`. Tras cabecera de control `if (c) /\\/\\//.test(v); import("../core/continuity-store-internal.mjs");` el `/` se clasifica división, el interior se re-tokeniza y el par `//` resultante dispara la rama de comentario L96–101, tragando el `import()` de la misma línea: ni `specifiers()` L213–247 ni `hasComputedLoader()` L249–260 ven token alguno. Igual para bloque `} /…/`, interpolación multilínea y demás variantes ya trazadas. N4/N5: grep en esta pasada sobre `src/nexo` + `scripts/nexo*.mjs` — sin `createRequire`, sin `require(`, sin `import(`; las únicas menciones a los módulos internos son los importadores de la allowlist (bootstrap interno, fachada, launcher, test-support). **Defecto demostrado, bypass real no demostrado.** CI verde sobre un árbol sin el patrón no lo refuta.

### C-2. Contraejemplos nuevos de la misma clase (N1+N2+N3), no registrados antes
Todos JS válido, colocables en raíz declarada, trazados token a token contra L23–44/L96–109:
1. **Spread:** `const x = [.../\\/\\//.source]; import("./internal.mjs");` — tras el tercer `.` de `...` (punct `.` ∉ conjunto L40–43) el `/` es «división» y el `//` interior abre comentario que traga el loader. La corrección propuesta centrada en paréntesis/llaves no cubre `.` de spread.
2. **Doble signo unario:** `const q = a + +/\\/\\//.source.length; import("./internal.mjs");` — la guarda anti-`++` L35–38 mira solo los dos tokens previos (`+`,`+`) y devuelve `false`, pero gramaticalmente es `a + (+/re/)`: regex válido tras `+` unario. Ídem `a - -/re/`. La heurística confunde `++` postfix con dos operadores.
3. **Keywords ausentes de la lista L28–31:** `export default /\\/\\//; import("./internal.mjs");` y `class A extends /\\/\\//.constructor {} import("./internal.mjs");` — `default`/`extends` ∉ lista ⇒ división ⇒ comentario espurio. (`new /…/` también clasifica mal pero lanza en runtime antes del loader: N2 sí, canal ejecutable no demostrado; se mantiene la salvedad previa.)
4. **Alias por desestructuración/asignación (fuera del regex):** `const { require: r } = module; r("../core/continuity-store-internal.mjs");` y `const r = require; r("…");` en `.cjs` de raíz escaneada — ningún id buscado va seguido de `(`; specifier literal invisible. Amplía B-03 (alias de `createRequire`) a alias del propio `require`.
5. **`require.call`:** `require.call(null, "../core/continuity-store-internal.mjs")` en `.cjs` — `require` seguido de `.`, no de `(` (L242/L255 exigen `(` inmediato). Mismo binding en runtime. Ídem `Reflect.apply(require, null, ["…"])`.

### C-3. Loaders silenciosos ya identificados: se confirman y se acota su nivel (N1+N2+N3)
Alias `createRequire as cr`, `createRequire?.()`, `(require)()`, `require?.()`, `module["require"]()`, escape Unicode en propiedad (`module.requ\u0069re()`; el tokenizador de ids L176–180 solo admite `[A-Za-z_$][A-Za-z0-9_$]*`, así que `requ\u0069re` ni siquiera tokeniza como un id) — todos con specifier literal, ninguno necesita loader calculado, luego no caen en la exclusión «calculated/reflective» sin adjudicación expresa de alcance. Vecinos que sí fail-closed (verificado por lectura): `import("./x",{…})`, `import(("./x"))`, `require("./x",)` caen en computed L255–258; `module?.require("./x")` **sí** se ve (el id `require` va seguido de `(`); `(import)(…)` no es JS válido. `import.meta.resolve("./internal")` solo resuelve, no carga; combinado con `import(...)` cae en computed.

### C-4. Canales de carga fuera del modelo de specifiers (N2; uno con canal N4, ninguno N5)
- **Proceso hijo:** `scripts/nexo.mjs` blob `e471eb47…` L3/L188–189 ya usa `spawnSync(process.execPath,[entrypoint,…])` dentro de raíz declarada: el canal «ejecutar otro módulo por ruta en string» **existe en el árbol** (N4 como canal, apuntando hoy a `nexo-chronicle-session.mjs`, también escaneado por prefijo `nexo`). El guard no modela `child_process`/`Worker`: `new Worker("../core/continuity-store-internal.mjs")` o `spawnSync(process.execPath,["../core/…"])` serían invisibles (N3) si aparecieran. Si eso está dentro del claim no-bypass es adjudicación de alcance pendiente, no inferencia.
- **`eval`/`Function`:** string opaco para el scanner; reflectivo/calculado, plausiblemente fuera del claim registrado, pero la frontera no está adjudicada forma a forma.
- **Raíces y walk:** `walk` L10–18 solo recoge `.mjs/.js/.cjs` y solo `isDirectory()/isFile()`: un symlink a archivo/directorio bajo `src/nexo` se salta (si algo lo importa por ruta relativa, `resolve` L325–342 canonicaliza con `realpath` y el importador se registra; sin importador es código muerto no escaneado). Extensiones `.ts/.mts` invisibles. En el árbol actual: 105 `.mjs`, 3 `.js`, 4 `.py` en `src/nexo`+`scripts`+`tests/nexo`, sin `.cjs/.ts` ni symlinks (git ls-tree): N2, no N4.
- **Entradas package.json:** la regex de raíces L354–362 solo captura `node scripts/<…>.mjs`: `node ./scripts/x.mjs`, `node --flag scripts/x.mjs` o `node scripts/x.ts` no entrarían como raíz (salvo que el archivo caiga bajo `src/nexo` o sea alcanzado por imports). Posibilidad sintáctica/declarativa, no presente según el `package.json` actual leído.

### C-5. Falsos positivos (dirección fail-closed; acotan la «corrección mínima»)
- **División tras keyword-propiedad:** `const q = obj.return / 2; import("./x.mjs");` — `return` ∈ lista L28–31 ⇒ `/` clasificado regex, consume hasta el siguiente `/` (el del specifier) y desincroniza (throw o tokens espurios según la cola). Ídem todo el conjunto como propiedad (`obj.in`, `obj.of`, `obj.await`…). Defecto N1 en dirección contraria: código legítimo puede hacer lanzar el guard.
- **Hashbang:** `#!/usr/bin/env node` tokeniza `#`,`!` y el primer `/` como regex (previo `!` ∈ conjunto) consumiendo `/usr/` + flags `bin`: desincronización en la primera línea de un script legítimo; el loader de la línea siguiente sobrevive en la traza simple, pero el scanner no modela hashbang. Sin hashbangs hoy en `scripts/nexo*.mjs` (verificado).
- **Loaders legítimos marcados computed:** `import("./x",{with:{…}})`, `require("./x",extra)`, cualquier `obj.import(target)` / `x.createRequire()` (el scanner no distingue receptor, L227–260) ⇒ fail-closed sobre código que no es loader del perímetro. Y `obj.import("./internal.mjs")` crearía una arista de grafo falsa contra la allowlist.
- **Resolver:** `require("./helper")` con solo `helper.cjs`/`index.cjs` en disco no resuelve (candidatos L338: base, `.mjs`, `.js`, `index.mjs`) ⇒ `resolveRequired` lanza: fail-closed, pero rompe CJS legítimo extensionless. Bare specifiers y `#imports` lanzan por diseño (fail-closed declarado).
- Subcasos previos exagerados se mantienen corregidos: comilla en cuerpo tras cabecera y `/=/` tal como estaban escritos producen **throw**, no ocultación limpia (string lanza en terminador L135; `/=/` desincroniza sin cola artesanal); el backtick sí traga multilínea. Todo fixture debe etiquetarse throw vs ocultación.

### C-6. Template interpolation: sólido en lo fijado, con bordes no fijados
Confirmado por lectura: raw opaco, interpolación recursiva con `braceDepth` propio (L57–81, L83–186), anidados, escapes R–U, malformados E1–E8 fail-closed. Bordes: (a) la clasificación regex/división dentro de interpolación hereda todos los defectos C-1/C-2 (p. ej. spread o cabecera dentro de `${…}`); (b) `contextStart` L84 hace que el primer token de cada interpolación pueda iniciar regex (correcto) pero el contexto exterior tras cerrar interpolación depende del último token emitido, sin modelar que el cierre `}` no se emite (L172): trazas exóticas de división tras template quedan sin fixture; (c) llaves en regex/string/comentario dentro de interpolación están cubiertas por fixtures, pero no llaves de clase/función con regex de cabecera dentro. Nivel: N1 potencial sin contraejemplo limpio nuevo más allá de heredar C-1/C-2; no se afirma ocultación adicional demostrada por esta vía.

### C-7. Suficiencia de la corrección propuesta previa: insuficiente (CONFIRMADO y ampliado)
La pila paréntesis/llaves propuesta antes no cubre: spread `.` (C-2.1), doble signo (C-2.2), `default/extends` (C-2.3), alias/`?.`/`require.call` (C-2.4–5, C-3), canal proceso/Worker (C-4), ni su propia contradicción `{` tras `:` vs switch/label/ternario, `for await (…)`, `catch {}`/`static {}`, división tras expresión función/clase. No se implementa ni se prescribe corrección aquí; la elección (contexto gramatical ampliado vs parser real vs fail-closed amplio + adjudicación de alcance alias/canal) es del propietario/NEXO con revisión independiente.

**Veredicto C:** P01-G **OPEN, HIGH confirmado** en blob `aca865e7…`. Niveles: N1+N2+N3 demostrados por traza para C-1/C-2/C-3; N4 solo como canal proceso hijo genérico ya presente apuntando a módulo escaneado; **N5 bypass demostrado: NO** (sin importador no autorizado en el árbol según grep acotado). CONTRADICHO: que corregir `canStartRegex` baste; que R7/R8 escritos sean ocultación silenciosa. UNKNOWN: alcance adjudicado (alias/`?.`/escape/Worker/spawn/eval dentro o fuera de «sintaxis reconocida»), estrategia de corrección, criterios residuales de cierre.

---

## Refutaciones consolidadas contra informes previos
1. «El defecto es el retry» → incompleto: TOCTOU ya en el primer `rm` y en L64/temporales (A-2, A-4).
2. «Validación de propietario» como identidad → solo igualdad de token legible, menos forma que la exigida al contendiente (A-3).
3. «B3 AUSENTE», «6 rutas ENOENT», «solo 1 causa legitima» → falsos como etiquetas/conteos; GAP/UNKNOWN con parcial real (B-1, B-2).
4. α/β/γ/δ como alternativas suficientes y claim de actores «sin firmar» → corrección previa confirmada (A-7).
5. «Corregir `canStartRegex`/pila paréntesis-llaves basta» → falso: spread, doble signo, `default/extends`, alias, `require.call`, canal proceso (C-2, C-4, C-7).
6. R7/R8 como falsos negativos silenciosos escritos → throw, no ocultación (C-5).
7. Inventario de seams completo → faltaban doble `release()` latente, marca por cadena, lock vacío sin clasificación, semántica de temporal según operación (A-5, A-6, B-2, B-3).

## UNKNOWNs que permanecen (sin elevar)
- Manifestación runtime en R1 de A-1/A-2/A-5; error real que libere el nombre entre intentos; fingerprint R1 (FS, mount, Node/libuv, orden de `fs.rm` recursivo, semántica symlink/hardlink del recorrido).
- Membresía COVERED y clasificación de limpieza externa/actor desviado; alias de rutas/namespace en despliegue real.
- Nivel de durabilidad reclamado para B3 (power-loss dentro/fuera); procedimiento O6 operativo y su enforcement.
- Alcance adjudicado del claim P01-G (alias, `?.`, escape Unicode, Worker/spawn, eval/Function, `.ts`, symlinks, entradas package.json no capturadas); estrategia de corrección del scanner; criterios residuales de cierre P01-G/P09/O7.

**Estado final:** B2 NO DEMOSTRADO · B3 GAP/UNKNOWN (garantía BLOCKED durable no demostrada) · P01-G OPEN con HIGH confirmado y contraejemplos adicionales · P07-C UNKNOWN/BLOCKING · M0 INCOMPLETE · `authorization: NOT_EVALUATED` · UNKNOWN-STOP preservado. Ningún PASS nuevo, ningún mecanismo seleccionado, ninguna corrección implementada.
