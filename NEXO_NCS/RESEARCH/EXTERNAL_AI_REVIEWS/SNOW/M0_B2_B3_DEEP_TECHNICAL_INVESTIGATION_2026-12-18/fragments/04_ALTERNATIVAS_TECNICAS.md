# 04 — Alternativas técnicas comparadas (B2/B3) SIN elegir

**Misión:** GRAND MISSION 02, área B2/B3 (Nexo NCS M0). **Método:** READ-ONLY. Se leyó el previo
`~/workspace/nexo-ncs-closure-intelligence/06_PROPUESTAS_TECNICAS.md` (incl. Área A) y
`fragments/07_literatura_externa.md` de esa misión, y como contexto del problema
`src/nexo/core/continuity-store-internal.mjs` del clon local. No se ejecutó código del proyecto ni se
modificó nada fuera de este fragmento. **Etiquetas:** EVIDENCIA (fuente citada) / HIPÓTESIS (inferencia
de aplicabilidad) / UNKNOWN (falta sonda o decisión). **Ninguna alternativa se presenta como solución
aprobada ni se ordena por preferencia**; la tabla final compara trade-offs, no decide. M0 sigue
INCOMPLETE; P07-C sigue UNKNOWN/BLOCKING según el previo.

Este fragmento profundiza el previo en tres direcciones que allí quedaron cortas: (1) límites
estructurales demostrables (qué no puede dar ninguna primitiva disponible), (2) análisis de patrones
de liberación concretos contra el criterio C3 (desplazamiento temporal = afectación), y (3) corrección
de un punto de plataforma: el estado seccomp de `renameat2` en AOSP actual es más favorable de lo que
sugería la literatura previa, mientras que `openat2` sigue sin wrapper en Bionic (§2).

---

## 1. Descomposición: son cuatro subproblemas, no uno

El previo ya separó B2 (identidad/liberación) de B3 (BLOCKED durable/descubrimiento). Para comparar
alternativas sin mezclar garantías conviene descomponer en cuatro, porque **ninguna primitiva de la
lista resuelve más de dos**:

| # | Subproblema | Pregunta exacta |
|---|---|---|
| S1 | Identidad de objeto | ¿El objeto sobre el que actúo es el mismo que validé/atribuí (APP-OWNER)? |
| S2 | Liberación sin destruir sucesor | Al liberar, ¿puedo afectar solo mi objeto y nunca uno que ocupó mi nombre después? |
| S3 | Exclusión interproceso viva | ¿Solo un participante admitido opera a la vez, y qué pasa si muere/pausa? |
| S4 | Estado durable + descubrimiento | Tras crash/power-loss, ¿un proceso independiente descubre BLOCKED sin inferir por PID/edad/ausencia, y la ausencia nunca readmite? |

Y tres modelos de actor, porque la respuesta cambia por completo según cuál se reclame (decisión del
propietario, no de este fragmento):

- **A-cooperativo:** todos los escritores siguen el protocolo; los fallos son crash/pausa/bug.
- **A-desviado:** un participante COVERED con bug muta el namespace (sustituye, borra, crea alias),
  sin intención de evadir detección.
- **A-activo mismo-UID:** un proceso con el mismo UID de Termux y escritura en el directorio sustituye
  objetos deliberadamente entre la comprobación y la syscall.

### 1.1 Límites estructurales (valen para todas las alternativas)

1. **No existe compare-and-unlink en Linux/POSIX.** `unlinkat(dirfd, name, flags)` acepta un nombre,
   no una identidad esperada (dev/ino/fd); sus únicos flags son `AT_REMOVEDIR`. `renameat2` condiciona
   sobre el *destino* (NOREPLACE/EXCHANGE), nunca sobre que el origen sea el objeto revisado.
   EVIDENCIA: firmas en man pages de `unlinkat`/`renameat2` [1][2]. Consecuencia: toda liberación que
   termina en `unlink`/`rm` por nombre tiene una ventana check→syscall que solo se cierra si (a) nadie
   puede mutar el nombre en esa ventana (exclusión que el mutador respeta, o directorio no escribible
   por él), o (b) el diseño **evita necesitar unlink del nombre disputado** (objeto permanente,
   nombres por generación nunca reutilizados, §7). Verificar identidad justo antes acorta la ventana;
   no la elimina. Esto es una propiedad de la interfaz, no un defecto de implementación.
2. **Contra A-activo mismo-UID con escritura en el directorio, no hay barrera en el filesystem.**
   Borrar/renombrar depende de permiso de escritura+ejecución sobre el *directorio*, no de ser dueño
   del archivo; el sticky bit solo restringe a *otros* UID, y aquí el actor es el mismo UID dueño.
   `chmod 000` tampoco: el dueño puede revertirlo. Los locks son advisory (§5). Android separa apps
   entre sí (UID+SELinux+seccomp por app [3]), pero todo Termux comparte un UID: la separación
   intra-Termux no la da la plataforma. EVIDENCIA [3]; HIPÓTESIS aplicada a R1. Solo cambiarían esto:
   otro UID/dominio SELinux (no disponible sin otra app/root), o que el directorio no sea escribible
   por el actor (contradice que sea participante). Por tanto, frente a A-activo el claim honesto es
   *detección y fail-closed*, no prevención; frente a A-cooperativo/A-desviado sí hay prevención
   parcial según primitiva. Confundir estos claims es el falso PASS estructural que el previo ya
   señaló.
3. **Ausencia ≠ nunca existió.** Si todo el estado (directorio incluido) desaparece, ningún mecanismo
   *dentro* de ese directorio distingue «instalación nueva» de «borrado total». Anti-reinitialization
   (O5) solo es demostrable respecto a un ancla que sobreviva: un registro en otra ubicación, un
   contador monótono externo, o la regla operativa de que bootstrap exige acto manual del propietario.
   Sin ancla declarada, «ENOENT ⇒ STOP» protege contra pérdida parcial, no total. UNKNOWN: qué ancla,
   si alguna, acepta el claim.
4. **Crash de proceso ≠ power-loss.** SIGKILL prueba S3/S4 a nivel proceso; no prueba nada sobre
   caché de escritura del dispositivo, F2FS/ext4 recovery ni orden de persistencia. Cada nivel
   (process-crash / restart / FS recovery / power-loss) exige su evidencia (§6, §9).

---

## 2. Plataforma: qué expone Node y qué permite Android (actualizado)

**Node (docs v26 consultadas):** `node:fs` expone `open` con flags numéricos y constantes
`O_CREAT/O_EXCL/O_NOFOLLOW/O_DIRECTORY/O_APPEND/O_SYNC/O_DSYNC` (entre otras), `FileHandle.sync()` /
`datasync()`, `fstat/lstat/stat` (con `dev/ino/nlink`, y opción bigint para no perder precisión en
enteros grandes), `mkdir`, `rename`, `link`, `opendir`. No expone en su API documentada:
`openat/openat2`, `renameat2`, `flock`, `fcntl` locks, `linkat`, `unlinkat`, `statx`. EVIDENCIA:
docs de `fs` [4] (la lista de constantes y FileHandle; la ausencia es sobre la API documentada
consultada). Pasar valores numéricos no documentados (p. ej. `O_TMPFILE`, `O_PATH`) a `fs.open` no es
API soportada: si libuv los traslada tal cual en Termux es UNKNOWN sin sonda, y depender de ello ata
el diseño a un detalle de implementación.
`node:sqlite` existe desde v22.5, sin flag desde v22.13/v23.4 y es *release candidate* (Stability 1.2)
en v25.7+/v26 [5]. Que el build de Node en Termux/R1 lo incluya funcional sigue UNKNOWN (previo).

**Android seccomp (corrección al previo):** la política de app se compone de `SYSCALLS.TXT` de Bionic
más allowlist de app menos blocklist. En el `SYSCALLS.TXT` actual de AOSP figuran `flock`, `fcntl`,
`openat`, `linkat`, `renameat` **y `renameat2`** para todas las arquitecturas, y Bionic expone
`renameat2` como función de libc desde API 30 [6][7][8]. Es decir: en AOSP, `renameat2` está en la
superficie permitida a apps; el reporte secundario de SIGSYS con `renameat2` en un Samsung sugiere
políticas de fabricante más estrictas o builds antiguos, no la política AOSP general (fuente
secundaria, no verificada en R1). En cambio `openat2` no tiene wrapper en Bionic ni aparece en
`SYSCALLS.TXT` consultado: HIPÓTESIS fuerte de que cae fuera de la allowlist y el filtro responde
SIGSYS (muerte del proceso, no ENOSYS limpio) en procesos de app, como reportan fuentes secundarias
de Termux [9]. `statx` sí entró (API 30, [8]). **Todo esto es UNKNOWN en R1** (POCO X7 Pro, Android
16, build concreto de Termux/Node): la única resolución es sonda en proceso hijo desechable por
syscall, porque un SIGSYS en el proceso principal es fatal y no capturable como error JS.

**Addon nativo / proceso auxiliar:** todo lo no expuesto por Node exige (a) addon N-API compilado para
arm64/Bionic (los prebuilds linux/glibc o musl no cargan en Termux; hay que compilar con el toolchain
de Termux y mantenerlo por versión de Node/ABI), o (b) proceso auxiliar (helper C compilado, o
herramientas del sistema tipo `flock(1)` [10] o Python `fcntl` si están instalados en Termux —
UNKNOWN en R1) hablando por IPC/pipe. El helper introduce su propio ciclo de vida: si muere, libera
locks; si queda huérfano, los retiene; su IPC es mismo-UID (cualquiera puede hablarle o matarlo).
Ninguna de las dos vías cambia los límites de §1.1; compran primitivas, no otro modelo de amenaza.

**Ubicación:** almacenamiento interno de Termux (app-private) vs compartido (`~/storage/*`, scoped
storage): el previo ya estableció que el compartido degrada garantías POSIX (sin chmod/ejecutables
fiables, symlinks por diseño, otros actores con permiso). Todas las alternativas de abajo suponen
interno; en compartido varias dejan de ser siquiera evaluables. UNKNOWN: filesystem concreto de R1
(F2FS esperado en Android moderno, no verificado) y su soporte de `O_TMPFILE`/RENAME_EXCHANGE.

---

## 3. Primitivas de filesystem

### 3.1 `O_CREAT|O_EXCL` (archivo) y `mkdir` atómico (directorio)

- **Da:** creación atómica «solo si el nombre no existe»; con `O_EXCL`, un symlink preexistente (aunque
  roto) hace fallar la creación sin seguirlo [11]. Es el claim inicial clásico (S3 parcial) y ya es lo
  que usa el código actual vía `mkdir(lockPath)` (continuity-store-internal.mjs:58).
- **No da:** ownership tras crash (el objeto queda; decidir si es huérfano es protocolo S4 aparte),
  identidad del contenido, ni protección del nombre después de creado: el directorio lock actual se
  rellena luego con `writeFile(owner.json)` por path, ventana en la que una sustitución del directorio
  por symlink redirige la escritura (contraejemplo 2 del previo). `mkdir` crea el nombre, no fija el
  objeto: sin fd retenido sobre el directorio creado, las operaciones posteriores por path no están
  ligadas a él.
- **Node/Android:** expuesto (`wx`, `mkdir`); syscall ordinaria permitida. Coste bajo.
- **Riesgos:** confundir «creé el nombre» con «poseo el objeto»; residuos si crash entre crear y
  registrar dueño (directorio vacío indistinguible de creador lento — contraejemplo 10 del previo).
- **Mismo-UID:** A-activo puede pre-crear el nombre (DoS/fail-closed, no suplantación si el protocolo
  no infiere dueño por existencia) o sustituirlo después.
- **Evidencia para aceptarla como pieza:** sonda de atomicidad bajo contención real en R1 (N procesos,
  un ganador) + oráculo de sustitución entre creación y primer uso.

### 3.2 `rename` clásico (Node `fs.rename`)

- **Da:** reemplazo atómico de nombre dentro del mismo filesystem: observadores ven viejo o nuevo,
  nunca ausencia ni mezcla [2]. Base de publicación de snapshots/estado (S4 parcial).
- **No da:** durabilidad (sin fsync archivo→rename→fsync directorio, §6), no-clobber (sobrescribe el
  destino sin preguntar: desplaza un sustituto protegido = afectación C3), ni identidad del origen
  (si el temporal fue sustituido antes, publica el sustituto). Entre filesystems: EXDEV.
- **Node/Android:** expuesto; en arm64 Bionic lo implementa sobre `renameat`/`renameat2` permitidos.
- **Riesgos:** temporal de nombre estable pre-creable como symlink/hardlink (contraejemplo 3 del
  previo: el código actual usa `${filePath}.tmp` estable); temporal único + `O_EXCL` mitiga la
  pre-creación pero no la sustitución posterior si se opera por path.
- **Evidencia:** oráculo con centinela en destino y temporal sustituido; prueba de que el claim no
  depende de rename entre filesystems (interno→compartido).

### 3.3 `renameat2 RENAME_NOREPLACE`

- **Da:** rename que falla si el destino existe [2]: publicación «primero gana» sin clobber, y pieza
  clave del patrón cuarentena (§7.2). Atómico como rename.
- **No da:** condición sobre identidad del origen (§1.1.1); durabilidad sin fsync; soporte garantizado
  en todo filesystem (requiere soporte del FS; ext4 desde 3.15, otros después [2]; F2FS en R1
  UNKNOWN).
- **Node/Android:** no expuesto en Node → addon/helper. Syscall en `SYSCALLS.TXT` AOSP y wrapper
  Bionic API 30+ [6][8]: HIPÓTESIS de permitida en Android 16 AOSP; UNKNOWN en R1/fabricante.
- **Riesgos:** fallback silencioso a rename clásico si falla (degrada el claim sin avisar: debe ser
  fail-closed, no degradación); asumir NOREPLACE en FS que devuelve EINVAL/ENOSYS.
- **Evidencia:** sonda R1 en hijo desechable (syscall + FS concreto) + oráculo de destino ocupado.

### 3.4 `renameat2 RENAME_EXCHANGE`

- **Da:** intercambio atómico de dos nombres existentes, incluso de tipos distintos [2]. Permite el
  patrón «intercambio por placeholder propio, verifico lo recibido, decido» (§7.3).
- **No da:** compare-and-swap sobre identidad esperada: intercambia lo que haya en ese instante. Si lo
  recibido no es lo propio, ya se desplazó temporalmente un objeto ajeno (afectación C3) y restaurarlo
  con otro EXCHANGE puede desplazar un tercero que ocupó el nombre entretanto. No es una solución de
  liberación bajo el criterio C3 estricto; es una herramienta de rotación atómica donde el
  desplazamiento es semánticamente aceptable (p. ej. punteros propios), no donde está prohibido.
- **Node/Android:** igual que NOREPLACE (addon/helper; soporte FS UNKNOWN en R1).
- **Evidencia:** sonda R1 + análisis C3 firmado por el propietario si se pretende usar en liberación.

### 3.5 `O_TMPFILE` + `linkat`

- **Da:** inode sin nombre: invisible, sin ventana de nombre parcial, autoborrado al cerrar; se puebla,
  se hace fsync y se publica ya formado con `linkat` fallando si el destino existe (no-clobber sin
  temporal nombrado) [11][12]. Elimina de raíz la clase de ataques sobre el temporal (pre-creación,
  symlink, hardlink, limpieza por prefijo).
- **No da:** publicación con reemplazo (link no sobrescribe: para «versión actual» sigue haciendo
  falta rename o puntero, §8); rastro durable si crash antes de enlazar (virtud o pérdida según
  semántica S4); durabilidad del nombre sin fsync de directorio tras link.
- **Node/Android:** `O_TMPFILE` no documentado en constantes de Node y `linkat` no expuesto → addon/
  helper (o flag numérico no soportado, UNKNOWN). La forma `linkat(AT_EMPTY_PATH)` exige
  `CAP_DAC_READ_SEARCH` (no disponible en app Android); el rodeo `/proc/self/fd/N` con
  `AT_SYMLINK_FOLLOW` funciona en Linux genérico [12] pero su viabilidad bajo SELinux/seccomp de
  Termux es UNKNOWN. Soporte FS: ext4/F2FS lo soportan en kernel moderno según man [11]; R1 UNKNOWN.
- **Riesgos:** asumir `/proc/self/fd` disponible; `O_TMPFILE|O_EXCL` significa «no enlazable» (error
  clásico); objetos sin nombre no descubribles tras crash (interacción con S4).
- **Evidencia:** sonda R1 completa (crear, poblar, link vía /proc, destino ocupado, fsync) en hijo.

### 3.6 Hardlinks (`link`/`linkat`) como mecanismo y como riesgo

- **Da:** segundo nombre atómico para el mismo inode, falla si destino existe: publicación no-clobber
  de un temporal ya formado sin O_TMPFILE (Node expone `fs.link` por paths).
- **No da / riesgo:** crea alias por diseño (dos rutas, un objeto): cualquier «separación por
  directorios» con hardlink entre ellos es ilusoria; borrar un nombre decrementa `nlink` (afectación
  C3 si el inode es protegido). Restricciones `fs.protected_hardlinks` y posible denegación SELinux en
  app-data: UNKNOWN en R1. Detectar alias (`nlink>1`, mismo dev+ino) ≠ impedirlo.
- **Evidencia:** sonda R1 de permiso de hardlink en interno + oráculo nlink en centinelas.

---

## 4. Descriptor-based: anclar resolución e identidad

### 4.1 dirfd + familia `*at` (`openat`, `unlinkat`, `renameat`, `mkdirat`, `fstatat`)

- **Da:** las operaciones relativas se resuelven desde el directorio *abierto* (el fd fija ese inode
  aunque el path del directorio se renombre/sustituya después). Caminata componente a componente
  reteniendo dirfds + `O_NOFOLLOW` por componente ≈ contención construida a mano: cada paso opera
  sobre el objeto ya verificado, no re-resuelve desde la raíz.
- **No da:** atomicidad de la caminata completa (entre componentes hay ventana, aunque cada paso está
  anclado al padre verificado: un A-activo puede sustituir el hijo entre `fstatat` y `openat`, pero no
  redirigir al padre); ni compare-and-unlink (§1.1.1: `unlinkat` sigue siendo por nombre dentro del
  dirfd); ni identidad de contenido.
- **Node/Android:** no expuesto → addon/helper. Syscalls `openat/unlinkat/renameat/mkdirat` en
  `SYSCALLS.TXT` AOSP [6]: permitidas en principio; UNKNOWN R1.
- **Riesgos:** fugas de fd, `O_PATH` vs `O_DIRECTORY` (un dirfd `O_PATH` sirve para `*at` pero no para
  leer directorio), errores de cierre que liberan locks asociados (§5), complejidad de la caminata
  (límites de profundidad, `..` debe rechazarse por construcción, no por inspección de string).
- **Mismo-UID:** reduce la superficie de A-desviado/A-activo a la entrada final dentro del directorio
  anclado; no lo elimina.
- **Evidencia:** oráculo de sustitución de cada componente (padre, intermedio, final) con centinelas;
  sonda R1 de syscalls.

### 4.2 `openat2 RESOLVE_BENEATH / NO_SYMLINKS / NO_MAGICLINKS / NO_XDEV`

- **Da:** resolución de path completa en kernel con restricciones atómicas: BENEATH rechaza escapes del
  árbol bajo dirfd (incl. symlinks absolutos), NO_SYMLINKS rechaza todo symlink en cualquier
  componente, NO_XDEV rechaza cruzar montajes [13]. Es la única primitiva que hace la contención en
  una sola syscall sin ventana entre componentes.
- **No da:** identidad de objeto tras abrir (eso es el fd), compare-and-unlink, durabilidad, exclusión.
  BENEATH permite symlinks internos que apunten a otro lugar dentro del árbol.
- **Node/Android:** no expuesto en Node; sin wrapper Bionic ni entrada en `SYSCALLS.TXT` consultado →
  HIPÓTESIS SIGSYS en app Android [9]; addon con syscall cruda + sonda en hijo desechable obligatoria.
  En Linux de escritorio (portabilidad) kernel ≥5.6. Diseñar sobre openat2 como base única deja R1
  probablemente fuera; como optimización con fallback completo duplica la lógica de resolución (dos
  caminos = dos superficies de bug, y el fallback es el que realmente correría en R1).
- **Evidencia:** sonda R1 (hijo desechable) antes de cualquier diseño que lo suponga; si SIGSYS, queda
  descartado para R1 por evidencia, no por preferencia.

### 4.3 Identidad por fd: `fstat` (dev+ino+nlink+tipo) y variantes

- **Da:** descripción del objeto *realmente abierto*, no del path: verificar tras abrir con flags
  restrictivos (`O_NOFOLLOW` final, `O_DIRECTORY` si aplica) que tipo/nlink/dev+ino son los esperados
  detecta sustituciones ya consumadas y alias hardlink (`nlink>1`). Retener el fd fija el inode: no
  puede ser reutilizado mientras vive el fd.
- **No da:** identidad eterna (dev+ino se reutiliza tras borrado+recreación; no comparable entre
  filesystems/boots como prueba), ni que el nombre siga apuntando a ese inode un instante después
  (eso exige re-verificar el nombre, con su ventana), ni contenido (eso es hash, §8.3), ni autoría.
  `stat` por path → decidir → `open` por path es el TOCTOU clásico: la verificación válida es sobre
  el fd. Añadir `statx` birth-time (API 30 en Bionic [8], no expuesto en Node) reduce la ambigüedad
  de reuso de inode pero depende de soporte FS y sigue sin ser prueba.
- **Node/Android:** `fstat` expuesto (bigint disponible); `statx` no.
- **Riesgos:** precisión entera si no se usa bigint; comparar ino sin dev; tratar token dentro del
  archivo como identidad (copiable por mismo-UID que lo lea: autentica conocimiento, no objeto).
- **Evidencia:** oráculo de sustitución pre/post open; sonda de precisión bigint en R1.

### 4.4 `O_NOFOLLOW` solo, y file handles

- `O_NOFOLLOW` protege **solo el componente final** [11]: vendido como contención de árbol es falsa
  solución (previo). Útil como pieza dentro de caminata dirfd o apertura final.
- `name_to_handle_at/open_by_handle_at`: reabrir por handle opaco exige `CAP_DAC_READ_SEARCH`:
  inviable en app Android sin root. Descartable por plataforma, no por preferencia.

---

## 5. Exclusión interproceso viva (S3)

Rasgo común: **todos son advisory** (quien no coopera, escribe igual) y **ninguno persiste tras la
muerte del proceso**: resuelven S3, no S4. Un lock vivo liberado por crash no deja BLOCKED; si el
claim exige cuarentena tras crash, el estado durable (§8) debe escribirse *antes* del efecto, y el
lock solo serializa la transición.

### 5.1 `flock`

- **Da:** exclusión de archivo entero asociada a la *open file description*: dup/fork comparten,
  se libera al cerrar el último fd de esa descripción — crash incluido — sin predicados PID/edad
  [14]. Semántica simple y difícil de perder por accidente.
- **No da:** rangos, detección de deadlock, obligatoriedad, persistencia, identidad del dueño
  (no hay «quién» consultable de forma fiable), ni protección si el archivo lock se sustituye: dos
  inodes = dos locks que no se ven (la identidad del objeto lock, S1, sigue siendo problema aparte:
  de ahí el patrón objeto permanente §7.1).
- **Node/Android:** no expuesto → addon/helper (`flock(1)` existe como utilidad [10]; presencia en
  Termux R1 UNKNOWN). Syscall en `SYSCALLS.TXT` [6].
- **Riesgos:** heredar el fd en hijos que no deben retener (exec no lo suelta); NFS (semántica distinta;
  fuera de alcance si interno local); conversión shared→exclusive no atómica.
- **Evidencia:** sonda R1 + oráculo crash-del-dueño (SIGKILL, reaping, contendiente entra) y de
  sustitución del inode lock.

### 5.2 OFD locks `F_OFD_SETLK`

- **Da:** rangos de bytes con propiedad por open file description (como flock pero por rangos);
  cerrar otro fd del mismo archivo no lo suelta; hilos con aperturas separadas se excluyen [15].
  Interactúa (conflicta) con locks POSIX clásicos, **no** con flock en local.
- **No da:** nada que flock no dé salvo rangos; `l_pid` no identifica dueño. Complejidad innecesaria
  si basta exclusión total; útil si se quiere, p. ej., lock de escritura + lectores por rango.
- **Node/Android:** no expuesto → addon/helper (`flock --fcntl` usa OFD [10]). `fcntl` en
  `SYSCALLS.TXT` [6]; kernel ≥3.15.
- **Riesgos:** mezclar flock y OFD creyendo que se ven (no se ven: dos protocolos = ninguna exclusión);
  rangos mal calculados al crecer el archivo (len=0 = hasta EOF).
- **Evidencia:** igual que flock + prueba de interacción si coexiste con SQLite (que usa fcntl POSIX
  sobre su archivo: rangos internos suyos, no confundir con lock de aplicación).

### 5.3 POSIX clásico `F_SETLK`

- **Da:** rangos advisory con detección de deadlock en espera bloqueante [15].
- **No da / trampa:** propiedad por (proceso, inode): **cerrar cualquier fd del proceso sobre ese
  archivo libera todos sus locks POSIX**, incluido un fd abierto por una librería ajena; no se hereda
  en fork; hilos del mismo proceso no se excluyen. En un runtime Node con módulos que abren archivos,
  la pérdida silenciosa de exclusión es un riesgo de implementación real, no teórico.
- **Node/Android:** no expuesto directamente (SQLite lo usa internamente para su DB).
- **Evidencia si se considerara:** auditoría de todos los open/close del mismo inode en el proceso;
  en la práctica su semántica lo hace frágil como lock de aplicación — afirmación de ingeniería,
  etiquetada HIPÓTESIS, no decisión.

### 5.4 Lease + heartbeat + fencing

- **Da:** lease acota la propiedad en el tiempo (liveness tras crash sin lock de kernel); **fencing**
  (época monótona durable comprobada por el recurso en cada escritura) da safety frente al dueño
  pausado que despierta creyéndose dueño [16].
- **No da:** safety sin fencing: pausa larga (GC, SIGSTOP, congelación Android/Doze, suspensión del
  proceso) expira el lease, otro adquiere, el viejo escribe. Re-comprobar «sigo siendo dueño» justo
  antes no cierra la ventana (la pausa puede caer entre check y escritura [16]). Fencing solo protege
  efectos que pasan por el chequeo de época *atómicamente con el efecto*: si el commit es un rename
  fuera de la transacción que comprueba la época, hay ventana. Efectos externos (red, otros archivos)
  no son fenceables por esta vía.
- **Node/Android:** implementable en JS puro sobre estado durable (§8); heartbeat = escrituras
  periódicas (desgaste/latencia flash, despertar el proceso en móvil). Reloj: usar época monótona
  durable, no timestamps de pared, como token; el lease temporal sigue dependiendo de reloj/pausas.
- **Riesgos:** split-brain si algún camino de escritura no comprueba época; época que retrocede tras
  restore de backup; heartbeat que mantiene vivo un dueño zombi.
- **Evidencia:** oráculo de pausa (SIGSTOP al dueño más allá del lease, adquisición por otro,
  SIGCONT, escritura del viejo rechazada) — es el escenario discriminante; sin él, lease+fencing es
  una afirmación sin prueba.

### 5.5 Lockfile PID/token/TTL (diseño actual y variantes)

El previo ya lo diseccionó: PID reutilizable, otro namespace, zombie, edad desde mtime manipulable,
token legible/copiable. Como *pista diagnóstica* puede coexistir; como autoridad de admisión o de
reclamo contradice O2. No se repite el análisis; se registra que ninguna variante (token
criptográfico, `createdAt`, heartbeat en el lockfile) convierte un lockfile en fencing ni en estado
durable: eso lo aporta, si acaso, el protocolo §8 que lo rodee.

---

## 6. Persistencia y sync (transversal a S4)

- **`fsync(fd)` archivo:** datos+metadatos del inode a almacenamiento [17]. **No** garantiza la
  entrada de directorio: creación/rename/unlink/link/mkdir exigen `fsync` del directorio (ambos si
  rename cruza directorios), y crear un directorio exige además fsync del padre para su propio nombre.
  Orden de publicación durable: escribir temporal (mismo FS) → fsync temporal → rename/link → fsync
  directorio → solo entonces reportar éxito.
- **`fdatasync`:** puede omitir metadatos no necesarios para recuperar datos (p. ej. mtime) [17];
  apropiado para append a journal ya creado y con nombre ya durable; **no** sustituye fsync de
  directorio para nombres nuevos/renombrados. Ahorro en flash a menudo menor que en disco rotacional
  (HIPÓTESIS; medir en R1 si importa).
- **`O_SYNC/O_DSYNC`:** cada write sincroniza; simplifica orden a costa de latencia por escritura;
  expuesto en constantes Node [4]. No elimina el fsync de directorio.
- **Errores:** fsync puede fallar (EIO/ENOSPC) y el error puede ser la única notificación de datos ya
  descartados por writeback (fsyncgate): reintentar y seguir es incorrecto; el protocolo debe tratar
  error de sync como estado UNKNOWN/BLOCKED, no como éxito diferido. Igual con errores de `close`
  tras escritura.
- **Límites físicos:** todo lo anterior supone que el almacenamiento honra flush/barreras; caché de
  escritura del dispositivo, F2FS checkpointing y políticas del fabricante están fuera del control de
  la aplicación. Por eso el claim de durabilidad debe nombrar nivel y probarse en target; SIGKILL no
  prueba power-loss (§1.1.4). Coste: fsync por transición en móvil = latencia y desgaste; cuántas
  transiciones por operación exige el diseño es un trade-off de S4, no un detalle.
- **Node/Android:** `FileHandle.sync/datasync` expuestos [4]; abrir directorio y sincronizar su fd es
  uso POSIX estándar (HIPÓTESIS de funcionamiento en Termux interno; sonda R1). En almacenamiento
  compartido scoped, garantías débiles/UNKNOWN.

---

## 7. Patrones de liberación (S2) comparados contra C3

El problema S2 no es «borrar», es borrar *solo lo propio* sin desplazar lo ajeno ni siquiera
temporalmente (C3). Patrones:

### 7.1 No liberar el objeto: lock/estado permanente
El objeto de coordinación nunca se borra ni se renombra; la exclusión vive en flock/OFD sobre ese
inode fijo y/o el estado (AVAILABLE/OWNED/BLOCKED+época) vive *dentro* de él (archivo/DB/journal).
- **Da:** desaparece el sucesor-que-ocupa-mi-nombre (el nombre nunca se libera), desaparece la división
  de participantes entre inodes por sustitución del lock (salvo sustitución activa del propio objeto
  permanente, detectable por identidad registrada), y la liberación es cerrar fd / transición de
  estado, no unlink. Es el único patrón que no necesita compare-and-unlink.
- **No da:** limpieza (residuo permanente por diseño; coherente con retención indefinida M0, pero es
  una decisión de producto), ni protección si A-activo sustituye el objeto permanente (detección por
  dev+ino/hash registrados en ancla, §1.1.3), ni S4 por sí solo (el contenido debe ser durable, §8).
- **Riesgos:** bootstrap del objeto permanente (creación inicial vs sustitución), crecimiento si acumula
  historial, un solo punto de corrupción (mitigable con checksum/journal interno).
- **Evidencia:** oráculo de sustitución del objeto permanente; crash en cada transición de estado.

### 7.2 Cuarentena: rename a nombre único → verificar → borrar lo verificado
Renombrar el lock a un nombre único impredecible (idealmente NOREPLACE, §3.3), verificar identidad
del objeto ya movido (fd/fstat/token), borrar solo si es el propio; si no lo es, no borrar.
- **Da:** nunca se *destruye* un sucesor: lo peor es haberlo movido. Con verificación post-move, el
  unlink final actúa sobre un nombre que solo el liberador conoce.
- **No da:** cumplimiento C3 estricto: si era sucesor/protegido, ya fue desplazado temporalmente
  (afectación según C3), y restaurarlo puede fallar si el nombre original fue reocupado. Contra
  A-activo mismo-UID, el nombre de cuarentena también es sustituible si el directorio es escribible
  por él (impredecibilidad ≠ permiso).
- **Evidencia:** oráculo con sustitución antes del rename y reocupación durante la verificación;
  decisión del propietario sobre si desplazamiento-sin-destrucción satisface el claim o no.

### 7.3 EXCHANGE con placeholder propio
§3.4: atómico, pero desplaza lo ajeno si lo había y la restauración no está garantizada. Mismo juicio
C3 que cuarentena, con menos ventana y más dependencia de FS/syscall.

### 7.4 Nombres por generación nunca reutilizados + tombstones
Cada adquisición crea objeto con nombre único (generación/época); liberar = escribir tombstone/estado
final o simplemente abandonar; el descubrimiento escanea generaciones y aplica la regla de admisión
(solo AVAILABLE explícito admite). Nada se borra (o se borra solo generaciones viejas verificadas,
fuera del camino crítico).
- **Da:** no hay sucesor en el mismo nombre; la historia es auditable; crash deja residuo interpretable
  en vez de ausencia ambigua.
- **No da:** descubrimiento O(1) (escaneo crece; hace falta índice/puntero, que reintroduce un objeto
  mutable), ni protección contra borrado de generaciones por A-activo, ni GC seguro (borrar tombstones
  reintroduce S2 sobre ellos).
- **Riesgos:** crecimiento sin cota (retención M0 lo asume, pero disco móvil finito), ambigüedad si dos
  generaciones reclaman ser vigentes (la regla de desempate es el protocolo, no el FS).
- **Evidencia:** oráculo de crash entre crear generación y publicar puntero; escaneo con generaciones
  corruptas/ajenas mezcladas.

### 7.5 Unlink directo tras verificar token/identidad (diseño actual)
Ventana check→rm abierta (§1.1.1); `rm` recursivo sobre directorio amplía el daño a todo el árbol
sustituido. Solo es defendible bajo claim A-cooperativo declarado. El previo lo documenta; no se repite.

---

## 8. Estado durable, recuperación y descubrimiento (S4)

Requisito común a todas: transición a estado no-disponible **durable antes** del efecto protegido;
descubrimiento por proceso independiente leyendo solo estado persistido; ausencia/corrupción/
sustitución ⇒ STOP (con el límite de ancla §1.1.3); salida de BLOCKED solo por O6 manual. Lo que
difiere es el sustrato.

### 8.1 Archivo de estado + rename atómico (+fsync)
Estado completo reescrito por temporal+rename+fsyncs (§6), con checksum y época dentro.
- **Da:** lector ve estado viejo o nuevo íntegro; descubrimiento simple; sin dependencias.
- **No da:** CAS entre dos escritores (dos lectores de AVAILABLE pueden admitirse: hace falta exclusión
  §5 alrededor de leer-modificar-escribir, o NOREPLACE por generación §7.4); historial (cada rename
  pisa el anterior: auditoría O6 limitada); atomicidad multi-archivo (estado + store son dos renames:
  el orden entre ellos y los estados intermedios tras crash son el diseño).
- **Riesgos:** temporal sustituido publica estado ajeno (checksum/época detectan corrupción, no
  suplantación mismo-UID con checksum válido recalculado); coste fsync por transición.
- **Evidencia:** crash injection en cada paso del orden; lector concurrente durante rename.

### 8.2 Journal/WAL propio append-only
Registros con longitud+checksum+secuencia/época, append + fdatasync por registro confirmado, replay
del prefijo válido, parada ante primer registro inválido; checkpoint/compactación por rename.
- **Da:** historial completo (intención antes del efecto, resultado después: intención sin resultado
  tras crash = BLOCKED descubrible, que es exactamente S4); torn-tail detectable por checksum sin
  suponer atomicidad de sector; descubrimiento = replay determinista.
- **No da:** exclusión (dos escritores appendean: necesita §5 o fencing comprobado al appendear);
  consultas/índices; compactación segura gratis (compactar es reescribir: mismo problema que §8.1
  sobre el journal viejo).
- **Riesgos de implementación:** formato (endianness, versiones), truncado/reuso de segmento,
  idempotencia de replay, crecimiento, fsync omitido en un camino, checksum débil para corrupción
  (CRC detecta accidentes, no suplantación).
- **Node/Android:** JS puro viable (`O_APPEND`, escritura completa verificada en bucle, `datasync`).
- **Evidencia:** fuzz de truncado en cada offset del último registro; crash entre append y fsync;
  replay con registros duplicados/reordenados simulados.

### 8.3 Objetos inmutables por hash + puntero mutable
Contenido direccionado por SHA-256 (nombre = hash): identidad de contenido verificable, deduplicación,
corrupción detectable re-hasheando, publicación no-destructiva (link/rename NOREPLACE; si ya existe
con ese hash, ya está publicado).
- **Da:** S1 de contenido fuerte; los objetos nunca se modifican ni se liberan (S2 desaparece para
  ellos); dos rutas con mismo hash = mismo contenido (alias detectable).
- **No da:** cuál es «el actual» (puntero/ref mutable aparte: ahí vuelven S2/S3/S4 enteros, aunque
  sobre un objeto pequeño); autoría/frescura (hash no dice quién ni cuándo); GC (retención M0 lo
  difiere); atomicidad objeto+puntero (publicar objeto durable *antes* de mover puntero, y puntero
  durable antes de reportar: orden §6).
- **Riesgos:** serialización canónica (mismo contenido lógico, distinto hash si cambia formato),
  colisión teórica, crecimiento, puntero a objeto ausente tras restore parcial.
- **Evidencia:** oráculo de objeto corrupto/sustituido (hash no coincide ⇒ STOP), puntero a ausente,
  crash entre publicar objeto y mover puntero.

### 8.4 SQLite (WAL y DELETE, synchronous FULL/EXTRA)
- **Da:** transacción atómica multi-fila en un archivo: transición de estado + época/fencing + registro
  de intención en la *misma* transacción (el chequeo de época y el efecto sobre el estado son
  atómicos entre sí, cosa que §8.1/8.2 deben construir); un escritor, lectores concurrentes en WAL;
  recuperación descarta cola WAL inválida por checksum/salt; con `synchronous=FULL` en WAL hay sync
  del WAL por commit (durabilidad power-loss según docs), con NORMAL puede perder últimos commits sin
  corromper [18][19]. En modo DELETE, `synchronous=EXTRA` añade sync de directorio tras unlink del
  rollback journal [19].
- **No da:** gobierno de archivos externos referenciados por filas (store fuera de la DB = dos
  sistemas, atomicidad entre ellos no existe); identidad/alias del propio archivo DB (sustituir el
  .db por otro válido es indistinguible sin ancla: `application_id`/época interna ayudan contra
  accidente, no contra suplantación mismo-UID); funcionamiento en FS de red (WAL exige memoria
  compartida `-shm` y mismo host [18]); copia segura copiando solo `.db` (sin `-wal` se pierden
  commits: backup exige API de backup o checkpoint+copia consistente).
- **Descubrimiento:** abrir la DB puede crear `-wal/-shm` y ejecutar recuperación/checkpoint: un
  «lector» que muta el namespace y necesita escritura; apertura read-only de WAL tiene restricciones
  si no existe `-shm` [18]. Para S4 hay que definir si descubrir puede mutar.
- **Node/Android:** `node:sqlite` release candidate en v26 [5], UNKNOWN en Termux/R1; si no está,
  addon (compilación Bionic) o proceso auxiliar con sqlite3. La DB interna usa locks fcntl POSIX
  sobre su archivo (§5.3: no abrir ese inode por otro camino en el mismo proceso).
- **Riesgos:** pragmas por conexión (synchronous/journal_mode deben verificarse en cada apertura, no
  suponerse: un participante con NORMAL degrada la durabilidad de sus commits), checkpoint que bloquea
  con lector longevo, WAL que crece, corrupción por FS que miente sobre sync (mismo límite §6).
- **Evidencia:** sonda R1 de `node:sqlite` + WAL en interno; crash injection a mitad de transacción;
  power-loss no simulable por SIGKILL (claim separado); copia/restauración con y sin `-wal`.

### 8.5 Estado en el objeto lock permanente (combinación §7.1+§8.1/8.2/8.4)
No es una primitiva nueva: es componer objeto nunca borrado + exclusión viva + estado durable dentro.
Se lista porque las piezas por separado no cubren S2+S3+S4 y la composición sí puede cubrirlos bajo
A-cooperativo/A-desviado — a costa de residuo permanente y de que el objeto permanente concentra
bootstrap, corrupción y sustitución en un solo punto que exige ancla/detección. No se afirma que sea
la composición a elegir; otras composiciones (generaciones §7.4 + journal, objetos hash + puntero en
SQLite, helper nativo con dirfd + journal) cubren subconjuntos distintos con costes distintos (§10).

---

## 9. Evidencia necesaria (común, antes de aceptar cualquier alternativa)

1. **Sonda R1 acotada y autorizada**, en proceso hijo desechable por syscall: `renameat2`
   NOREPLACE/EXCHANGE, `openat2`, `flock`, OFD, `O_TMPFILE`+link vía `/proc/self/fd`, hardlink en
   interno, fsync de directorio, `node:sqlite`+WAL, precisión bigint, tipo de FS y soporte real.
   Sin sonda, todo lo marcado UNKNOWN arriba sigue UNKNOWN y ningún diseño puede suponerlo.
2. **Oráculos por subproblema**, con centinelas (fd/nombre/identidad/nlink/contenido) y controles
   positivo/negativo: S1 sustitución en cada componente; S2 sustitución entre check y liberación +
   reocupación; S3 crash y pausa (SIGSTOP) del dueño; S4 SIGKILL tras cada paso del orden de
   persistencia + descubrimiento por proceso independiente con reaping confirmado + matriz
   ausencia/corrupción/sustitución/ilegibilidad.
3. **Niveles de durabilidad separados**: process-crash probado por SIGKILL; restart/FS-recovery/
   power-loss exigen procedimiento en dispositivo real o claim reducido explícito. CI en Linux de
   escritorio no transfiere a R1 (FS, seccomp, Node build distintos).
4. **Claim de actores firmado** (A-cooperativo / A-desviado / A-activo) y ancla anti-reinitialization
   declarada o su ausencia aceptada: sin esto, «funciona» no tiene significado verificable.

---

## 10. Tabla comparativa final (sin ranking de decisión)

Ordenada por subproblema, no por preferencia. «Coste plataforma» = qué exige en Node/Android-Termux.

| Alternativa | Cubre | Garantía central | Límite decisivo | Coste plataforma | Evidencia clave |
|---|---|---|---|---|---|
| `O_EXCL`/`mkdir` atómico | S3 inicial | Un creador del nombre | No fija objeto ni dueño tras crash | Node puro | Contención real R1 |
| `rename` clásico | S4 publicación | Nombre viejo o nuevo íntegro | Clobber; sin durabilidad sin fsyncs | Node puro | Centinela destino/temporal |
| `renameat2 NOREPLACE` | S4/S2 pieza | Publicar sin sobrescribir | No condiciona origen; soporte FS | Addon/helper; syscall AOSP permitida (HIPÓTESIS R1) | Sonda R1 + destino ocupado |
| `renameat2 EXCHANGE` | Rotación | Intercambio atómico | Desplaza ajeno: choca con C3 en liberación | Addon/helper | Sonda R1 + juicio C3 |
| `O_TMPFILE`+`linkat` | S4 publicación | Sin nombre parcial; no-clobber | No reemplaza; `/proc/self/fd` UNKNOWN en Termux | Addon/helper | Sonda R1 completa |
| Hardlink publicación | S4 | No-clobber sin tmpfile | Alias por diseño; nlink C3 | Node puro (`fs.link`) | Permiso SELinux R1 |
| dirfd + `*at` | S1 parcial | Resolución anclada a padre verificado | Ventana en entrada final; sin compare-unlink | Addon/helper | Sustitución por componente |
| `openat2 RESOLVE_*` | S1 contención | Contención atómica en kernel | Probable SIGSYS en app Android | Addon + sonda hijo | Sonda R1 previa a diseñar |
| `fstat` dev+ino+nlink | S1 detección | Describe objeto abierto | No eterno; no liga el nombre | Node puro | Sustitución pre/post open |
| `flock` | S3 | Exclusión viva, muere con el proceso | Advisory; no persiste; inode sustituible | Addon/helper | SIGKILL dueño + sustitución inode |
| OFD `F_OFD_SETLK` | S3 rangos | Como flock por rangos | No se ve con flock; complejidad | Addon/helper | Igual + interacción SQLite |
| POSIX `F_SETLK` | S3 rangos | Deadlock detection | Cerrar cualquier fd libera todo | Interno SQLite | Auditoría open/close proceso |
| Lease+fencing | S3+S4 época | Safety si el recurso chequea época atómicamente | Sin fencing atómico, pausa rompe | JS puro sobre estado durable | Oráculo SIGSTOP |
| Lockfile PID/token | Diagnóstico | — | PID/edad/token no autoritativos (O2) | Node puro | No aceptable como autoridad |
| Objeto permanente (§7.1) | S2 | Sin sucesor en el nombre | Residuo; punto único a proteger | Según sustrato | Sustitución del objeto |
| Cuarentena rename (§7.2) | S2 parcial | No destruye sucesor | Lo desplaza: C3; restauración no garantizada | Node puro (mejor con NOREPLACE) | Sustitución + reocupación |
| Generaciones+tombstone | S2/S4 | Historia sin reuso de nombre | Escaneo; índice reintroduce mutable | Node puro | Crash pre-puntero |
| Estado+rename+fsync | S4 | Descubrimiento íntegro | Sin CAS ni historial; multi-archivo no atómico | Node puro | Crash por paso del orden |
| Journal propio | S4 | Intención/resultado; torn-tail detectable | Exclusión y compactación aparte | Node puro | Fuzz truncado por offset |
| Objetos por hash | S1 contenido | Identidad/corrupción de contenido | Puntero mutable concentra el problema | Node puro | Objeto corrupto/ausente |
| SQLite WAL FULL | S4 (+época atómica) | Transacción estado+época; recuperación | Externos no gobernados; `-wal/-shm`; copia parcial pierde commits | `node:sqlite` RC, UNKNOWN R1 | Sonda R1 + crash mid-txn |
| fsync archivo+directorio | S4 durabilidad | Nombre y contenido durables (si el medio honra flush) | No atomicidad multi-objeto; coste móvil | Node puro | Nivel power-loss en target |

**Lectura sin decisión:** S2 es el subproblema con menos primitivas y más dependencia del claim
(C3 + modelo de actor); S4 tiene sustratos maduros (journal, SQLite, rename+fsync) cuyo coste es
disciplina de orden y evidencia en target; S3 vivo está resuelto por locks de kernel solo si se paga
addon/helper, o por lease+fencing solo si el fencing es atómico con el efecto; S1 nunca se cierra del
todo contra A-activo mismo-UID, solo se detecta. Qué combinación, si alguna, satisface el claim que
fije el propietario es decisión posterior a §9, no de este fragmento.

---

## Fuentes

[1] unlinkat(2): https://www.man7.org/linux/man-pages/man2/unlinkat.2.html
[2] rename/renameat/renameat2(2): https://manpages.debian.org/bookworm/manpages-dev/renameat.2.en.gz
[3] Android Application Sandbox: https://source.android.com/docs/security/app-sandbox
[4] Node.js fs (constantes, FileHandle sync/datasync): https://nodejs.org/docs/v13.10.1/api/fs.html
(consultada como referencia de API; la superficie citada es estable entre versiones recientes)
[5] Node.js node:sqlite (release candidate v25.7+/v26): https://r2.nodejs.org/docs/v26.8.2/api/sqlite.html
[6] Bionic SYSCALLS.TXT (main): https://android.googlesource.com/platform/bionic/+/refs/heads/main/libc/SYSCALLS.TXT
[7] Bionic SECCOMP_ALLOWLIST_APP.TXT: https://android.googlesource.com/platform/bionic/+/bf0bbe5eb739cd053a96386b75ea97f23fac75a1/libc/SECCOMP_ALLOWLIST_APP.TXT
[8] Bionic status (renameat2/statx API 30): https://android.googlesource.com/platform/bionic/+/refs/tags/android-16.0.0_r3/docs/status.md
[9] Seccomp Termux/openat2 (secundaria): https://github.com/sylirre/arm64emu-user/blob/HEAD/docs/android-termux.md
[10] flock(1) (incl. --fcntl OFD): https://www.man7.org/linux/man-pages/man1/flock.1.html
[11] open(2) (O_EXCL, O_NOFOLLOW, O_TMPFILE): https://www.man7.org/linux/man-pages/man2/open.2.html
[12] link/linkat(2) (AT_EMPTY_PATH, CAP_DAC_READ_SEARCH): https://man7.org/linux/man-pages/man2/link.2.html
[13] openat2(2): https://www.man7.org/linux/man-pages/man2/openat2.2.html
[14] flock(2): https://www.man7.org/linux/man-pages/man2/flock.2.html
[15] fcntl(2) (POSIX vs OFD locks): https://www.man7.org/linux/man-pages/man2/fcntl.2.html
[16] Lease/fencing (síntesis del argumento de Kleppmann, secundaria): https://bitsandtheory.com/lessons/distributed-systems/distributed-transactions/distributed-locks-and-fencing
[17] fsync(2): https://www.man7.org/linux/man-pages/man2/fsync.2.html
[18] SQLite WAL: https://sqlite.org/docsrc/artifact/db01471abd6e8b14
[19] SQLite PRAGMA synchronous: https://system.data.sqlite.org/home/doc/34d41e04cf/Doc/Extra/Core/pragma.html

Fuentes [1],[11]–[15],[17] son man pages canónicas ya citadas en el fragmento de literatura previo;
se reutilizan como referencia primaria de semántica, no como evidencia nueva sobre R1.
