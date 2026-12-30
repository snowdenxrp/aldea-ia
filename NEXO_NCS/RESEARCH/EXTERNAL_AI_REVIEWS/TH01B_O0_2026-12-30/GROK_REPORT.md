# NEXO NCS M0 — Restricciones documentadas de Android comercial y HyperOS para el observador

Fecha de consulta: 2026-12-30. Revisor consultivo, sin autoridad. Investigación documental. No se ejecutó, instaló, compró, cambió permisos, accedió a datos reales ni se modificó repositorio alguno. Sin root y sin ADB. No se proponen evasiones.

Estado que esta nota no altera: M0 INCOMPLETE. Authorization NOT_EVALUATED. Protected effects STOP. R3 BLOCKING/UNKNOWN. P0 y P1 NOT-RUN. No hay PASS. No se selecciona observador. No se reabre la evaluación de Perfetto, FileObserver, inotify, fanotify ni ComponentCaller ya registrada en el expediente.

## 1. Encargo y método

Encargo: restricciones documentadas de Android comercial y de HyperOS que importan al observador O0. Separar AOSP, fabricante y medición no realizada. Entregar matriz por fuente.

Cada afirmación va con fuente primaria, premisa, clase (`CONFIRMED` / `CONDITIONAL` / `UNKNOWN`), limitación, evidencia faltante y un paso mínimo. Fuente, hipótesis y medición no se tratan como lo mismo.

Premisa de rol, tomada del expediente y no revalidada aquí: O0 es un observador independiente, sin capacidades añadidas a las de una aplicación ordinaria; no debe causar la denegación; su custodia no puede ser stdout, logcat ni un dicho controlable por T0. A0 es otra UID, fixture sintético, sin permisos solicitados. T0 es un actor ordinario tipo Termux. El entorno «POCO X7 Pro, Android 16, HyperOS 3, kernel 6.6.118, verified boot green, sin root» está reportado. No se midió O0 en ese equipo.

Lo que esta nota llama «Android comercial» es el contrato de un build `user` que pretende compatibilidad Android, no un volcado del teléfono.

## 2. Límites de lo consultado

Consultado y citado debajo: CDD Android 16 en HTML, páginas AOSP de sandbox, SELinux, verified boot y variantes de build, documentos de desarrollador Android, y el árbol público `refs/heads/android16-release` en android.googlesource.com.

Snapshots AOSP recuperados, no imágenes de fabricante:

| Árbol | Commit en la punta de `android16-release` al consultarlo | Fecha del commit |
|---|---|---|
| `platform/system/sepolicy` | `d4a7f392598cee96d9479a8ac0f84259c19b043a` | 2025-04-22 18:35:10 -0700 |
| `platform/frameworks/base` | `99b01a65cc4c104933788b3143285ab6bae65827` | 2025-05-07 13:47:09 -0700 |
| `platform/system/core` `rootdir/init.rc` | misma punta `android16-release` | no se usa como prueba de montaje en el dispositivo |

Esos commits son anteriores a parches posteriores que un OEM puede haber integrado. No son la política del POCO.

La guía genérica HyperOS 3 en `https://www.mi.com/my/support/user-guide-pdf/generic-user-guide-for-hyperos-3/` devolvió, al descargar el HTML el 2026-12-30, un visor sin el cuerpo del PDF. Las frases de esa guía que se citan salen del extracto indexado de esa URL oficial, no de los bytes del PDF redescargados. Van como `CONDITIONAL` respecto del texto exacto del PDF.

No apareció en esta consulta un white paper de HyperOS 3, ni la sepolicy de vendor del POCO X7 Pro, ni el fingerprint del build. El white paper de privacidad MIUI 13 y textos de HyperOS 2 no se usan como prueba de HyperOS 3.

Ausencia de un documento no prueba ausencia de una función. Donde no hay fuente, la capacidad queda `UNKNOWN`.

## 3. Matriz por fuente

Leyenda de capa: **AOSP** = texto de Android Open Source o de developer.android.com. **CDD** = requisito para una implementación que declara compatibilidad; no es una medición del teléfono. **OEM** = documento Xiaomi/HyperOS. **NO-MED** = el expediente lo reporta o esta revisión no lo midió.

| ID | Capa | Qué dice la fuente | Criterio O0 al que toca | Clase sobre el teléfono reportado | Medición |
|---|---|---|---|---|---|
| M1 | NO-MED | El expediente reporta POCO X7 Pro, Android 16, HyperOS 3, kernel 6.6.118, verified boot green, sin root | Contexto | `UNKNOWN` | No realizada |
| M2 | AOSP | Sandbox por UID: por defecto una app no lee datos de otra ni opera el sistema sin privilegio | A, P | `CONDITIONAL` | No |
| M3 | CDD 16 §9.7 | SELinux global enforcing, cero dominios permissive, neverallows AOSP intactos, sandbox SELinux por app si target API ≥ 28 | A, P | `CONDITIONAL` | No |
| M4 | AOSP sepolicy `d4a7f392` | neverallow de `CAP_SYS_PTRACE`, ptrace cruzado y `/proc` de dominios que no son apps; no cierra `/proc` de otra app | A | `CONDITIONAL` | No |
| M5 | AOSP sepolicy `d4a7f392` | Sin lectura de kmsg, debugfs, audit netlink, `proc` genérico, syslog, selinuxfs, cgroup; sin hard link a ficheros ajenos | A, P, I | `CONDITIONAL` | No |
| M6 | AOSP `frameworks/base` `99b01a65` | `READ_LOGS` y `DUMP` son `signature\|privileged\|development` y el manifiesto dice que no son para terceros | I, O | `CONDITIONAL` | No |
| M7 | AOSP `99b01a65` | `getRunningAppProcesses` omite otras UID si el llamador no tiene `REAL_GET_TASKS` (`signature\|privileged`) | A | `CONDITIONAL` | No |
| M8 | AOSP docs | Visibilidad de paquetes filtrada desde Android 11 si target API ≥ 30; `myPid` es el propio proceso | A | `CONDITIONAL` | No |
| M9 | AOSP docs | Vista cruda del fs limitada desde Android 10; `MANAGE_EXTERNAL_STORAGE` no abre el `Android/data` de otras apps | P | `CONDITIONAL` | No |
| M10 | AOSP docs | El panel de privacidad de ajustes es línea de tiempo de ubicación, cámara y micrófono, no de syscalls de fichero | O, P | `CONDITIONAL` | No |
| M11 | AOSP + CDD 16 §9.10 | `verifiedbootstate=green` significa bootloader LOCKED y raíz de confianza no puesta por el usuario. No habla de observabilidad | W, arranque | `UNKNOWN` el estado real; el significado documental es `CONFIRMED` | No |
| M12 | AOSP docs + macros `userdebug_or_eng` | El build `user` es el de producción con acceso de seguridad limitado; `setenforce 0` está documentado para userdebug/eng tras `adb root`. Excepciones de neverallow de traza y coredump van en esa macro | Separar calibración | `UNKNOWN` el tipo de build del teléfono | No |
| M13 | CDD 16 §9.7 C-0-6 y sandbox | seccomp-bpf obligatorio en el contrato AOSP desde Android 8 para apps. Lista concreta del filtro: no recuperada | Superficie de syscall, no canal de observación | `UNKNOWN` el filtro del equipo | No |
| M14 | OEM guía HyperOS 3, extracto indexado | Controles de usuario: All files access, Background autostart, App lock, Dual apps. No definen un testigo de operaciones ajenas | C, W, P | `CONDITIONAL` el texto; efecto `UNKNOWN` | No |
| M15 | OEM dev.mi.com | Norma de cumplimiento: lista de apps instaladas es información personal; no hay regla que conceda observación de ficheros, logs o procesos ajenos | A | `CONFIRMED` como norma de distribución; no es sepolicy | No |
| M16 | OEM marketing HyperOS 3 | Cifrado post-cuántico, almacenamiento privado en dispositivo, MiTEE. El propio texto dice que varía por modelo, versión y región. No hay API de observador | — | `UNKNOWN` para O0 | No |
| M17 | CDD 16 §3.5.1 | Si el OEM restringe apps más que el restricted standby bucket, hay requisitos de lista visible, interruptor y criterio de salud del sistema | C, continuidad | `UNKNOWN` si el autostart de HyperOS cae en ese supuesto | No |
| M18 | NO-MED | Diff de sepolicy de vendor, `ro.build.type`, `getenforce`, hidepid, logd del OEM, continuidad del proceso O0 | Todos | `UNKNOWN` | No realizada |

Ninguna fila es un PASS de C1–C6. Ninguna fila elige un mecanismo de observación.

## 4. Fichas

### F0 — El entorno no está medido

- Afirmación: esta revisión no establece que el equipo sea un POCO X7 Pro con Android 16, HyperOS 3, kernel 6.6.118, verified boot green y sin root.
- Fuente: el propio expediente, que lo marca como reportado y dice que O0 no se midió ahí. No hay fuente externa de esta consulta que lea el dispositivo.
- Premisa: un dicho del expediente no es una medición.
- Clase: `UNKNOWN`.
- Limitación: todo lo que sigue se aplica al contrato documental, no al binario del teléfono.
- Evidencia faltante: fingerprint, `ro.build.type`, `ro.build.version.release`, parche de seguridad, política vendida en la imagen.
- Paso mínimo: obtener ese fingerprint desde una publicación del fabricante o una captura ya custodiada, sin correr pruebas de observación.

### F1 — Sandbox de UID (AOSP)

- Afirmación: Android asigna una UID distinta a cada app y el kernel aísla con UID/GID. Por defecto las apps no interactúan entre sí y no tienen acceso amplio al sistema. El ejemplo explícito de la página es que una app no puede leer los datos de otra sin el privilegio correspondiente. Desde Android 9, las apps no privilegiadas con `targetSdkVersion` ≥ 28 van en sandboxes SELinux individuales y no pueden dejar sus datos world-accessible. Desde Android 10 la vista cruda del sistema de ficheros es limitada: no hay acceso directo a rutas como `/sdcard/DCIM`, y el acceso crudo pleno que la página reconoce es el de las rutas del propio paquete.
- Fuente: [Application Sandbox](https://source.android.com/docs/security/app-sandbox), AOSP, contenido con fecha de actualización 2026-12-16 UTC en la página consultada. Secciones de protección por versión (Android 5.0, 6.0, 8.0, 9, 10).
- Premisa: O0 y A0 son UIDs distintas. Eso viene del diseño del expediente, no de una medición.
- Clase: el texto AOSP es `CONFIRMED`. Su vigencia en el teléfono es `CONDITIONAL` (hace falta que el build no haya sustituido el modelo y que las UID sean realmente distintas).
- Limitación: «por defecto» deja fuera permisos, FDs ya abiertos entregados por el sistema, proveedores de contenido y almacenamiento compartido. La página no dice que un rechazo de permiso identifique el inode final. La página no ofrece un testigo de la operación ajena.
- Evidencia faltante: UID reales, modo DAC del directorio del fixture, contexto SELinux.
- Paso mínimo: no ejecutar el fixture. Archivar, si ya existe fuera de esta revisión, el contexto `ls -Zd` custodiado por alguien que no sea T0. Si no existe, sigue `UNKNOWN`.

### F2 — SELinux enforcing y neverallows son requisito de compatibilidad, no una medición

- Afirmación: el CDD de Android 16, sección 9.7 Security Features, exige a la implementación, si el kernel Linux puede soportar SELinux: implementar SELinux; modo enforcing global; todos los dominios en enforcing, incluidos los de dispositivo o vendor, sin dominios permissive; no modificar, omitir ni reemplazar los neverallow de `system/sepolicy` de AOSP, y compilar con todos ellos presentes para dominios AOSP y de vendor; ejecutar las apps de terceros con target API 28 o superior en sandbox SELinux por aplicación, con restricciones por directorio privado. El SHOULD pide conservar la política por defecto y solo añadir configuración del dispositivo. Además, C-0-3: el usuario o el desarrollador de apps no debe poder configurar SELinux ni otras funciones de seguridad por debajo del framework. C-0-6 exige un filtro de syscalls configurable para programas multihilo; AOSP declara cumplirlo con seccomp-bpf y TSYNC.
- Fuente: [Android 16 Compatibility Definition](https://source.android.com/docs/compatibility/16/android-16-cdd), sección 9.7, HTML descargado el 2026-12-30. Texto localizado por la frase «If device implementations use a Linux kernel that is capable of supporting SELinux».
- Premisa: el requisito alcanza a un dispositivo que pretende ser compatible con Android 16. No alcanza, por sí solo, a demostrar que esta imagen HyperOS lo cumple.
- Clase: texto del CDD `CONFIRMED`. Cumplimiento del POCO `UNKNOWN` (`NOT_EVALUATED`).
- Limitación: el CDD dice que no es exhaustivo y que CTS no cubre todo. Hay exención expresa solo donde el propio CDD la escribe; en 9.7 SELinux no vi una exención de C-1-4. Un OEM puede añadir política. No puede, si quiere cumplir C-1-4, quitar neverallows. Añadir política puede hacer el dispositivo más cerrado, no más observable. Eso no se ha diff-eado.
- Evidencia faltante: resultado CTS de esa imagen, `getenforce`, dominios permissive, diff de neverallows.
- Paso mínimo: diff documental de los neverallow de la sepolicy publicada para ese fingerprint contra el `system/sepolicy` del release Android 16 que el fabricante declare. Sin ese diff, M3 y M4 no pasan de `CONDITIONAL`.

### F3 — Política AOSP `android16-release` relevante para un observador no privilegiado

Fuente común de F3: `platform/system/sepolicy` commit `d4a7f392598cee96d9479a8ac0f84259c19b043a`, rama `android16-release`. URLs de fichero bajo `https://android.googlesource.com/platform/system/sepolicy/+/d4a7f392598cee96d9479a8ac0f84259c19b043a/`.

Premisa común: O0, si es una app de terceros sin dominio propio, caería en `untrusted_app` o en un `untrusted_app_*` según `targetSdkVersion`. `public/untrusted_app.te` líneas 1–21 de ese commit dice que `untrusted_app` es la asignación por defecto para UID de app entre `APP_AID` (10000) y `AID_ISOLATED_START` (99000) sin `seinfo` específico, y que en ese fichero el tipo `untrusted_app` cubre `targetSdkVersion` ≥ 34. HyperOS puede haber movido paquetes de sistema a otro dominio. No se sabe el dominio real de O0. Clase de la aplicabilidad: `CONDITIONAL`.

#### F3.1 Ptrace y `/proc` de otros

- Afirmación, y solo hasta donde llega la regla: `private/domain.te` líneas 1613–1625 neverallow `CAP_SYS_PTRACE` a todo dominio excepto `vold`, `dumpstate`, `storaged`, `system_server` y, solo en compilación `userdebug_or_eng`, `llkd`, `incidentd`, `profcollectd` y `simpleperf_boot`. `untrusted_app` no está en la lista de exclusiones. El comentario de las líneas 1613–1614 habla de ptrace y de leer `/proc/pid` sensible de otras UID, pero la regla que sigue es solo la capability `sys_ptrace`. El comentario no sustituye a la regla.
- `private/app.te` líneas 561–562: `neverallow appdomain { domain -appdomain }:process ptrace`. Un dominio de app no puede ptrace a un dominio que no es de app.
- `private/app.te` líneas 564–576: un dominio que no es de app no puede ptrace a `appdomain`, salvo `crash_dump` y, en userdebug/eng, `llkd`. El comentario dice que ptrace rompe la confidencialidad de los datos y del estado de ejecución de la app.
- `private/app.te` líneas 578–581: lectura o escritura de entradas `/proc/pid` de dominios que no son de app queda prohibida a `appdomain` (la lectura exceptúa `shell`). El comentario lo llama una forma distinta de protección tipo `hidepid=2`. No es un neverallow contra leer `/proc` de otra app. Esa lectura cruzada entre apps queda `UNKNOWN` en este fichero.
- `private/app.te` líneas 583–590: un app no puede `sigkill`, `sigstop` ni `signal` a dominios que no son de app, con la excepción `perfetto` anotada para que `shell` pueda matar ese daemon. No es un canal de atribución.
- Clase del texto: `CONFIRMED` en ese commit. En el teléfono: `CONDITIONAL` a F2.
- Limitación: neverallow no es un log de denegación observado. No prueba el resultado de una syscall concreta. No acredita objeto resuelto, ruta ni errno. No se reabre Perfetto; la mención de `traced`/`perfetto` aquí es solo la excepción de señal escrita en `app.te`, no una evaluación del observador.
- Evidencia faltante: política compilada del dispositivo (`sepolicy` de la imagen), no el árbol AOSP.
- Paso mínimo: el diff de F2. No hace falta, y no se pide, un experimento de ptrace.

#### F3.2 Otras negaciones que cierran canales de observación, en el mismo commit

Texto `CONFIRMED` en `d4a7f392`. Vigencia en el teléfono `CONDITIONAL` a F2.

| Regla | Dónde | Qué niega a `all_untrusted_apps` o `appdomain` | Qué no dice |
|---|---|---|---|
| kmsg | `private/app_neverallows.te` 25–26 | lectura/escritura del buffer printk vía `kmsg_device` | no dice quién puede leer `dmesg` por otro camino |
| debugfs | mismo fichero 28–31 | lectura de debugfs; la segunda regla resta `domain` entero dentro de `userdebug_or_eng`, así que el texto del neverallow no es igual en `user` que en userdebug | no demuestra que en userdebug la lectura esté permitida; haría falta el allow, que no se da aquí por demostrado |
| netlink de audit | mismo fichero, `neverallow` de las líneas 130–142; `netlink_audit_socket` está en la línea 133 | cualquier permiso sobre ese socket, entre otros sockets de red no ordinarios | no demuestra que el subsistema audit esté compilado o apagado en el kernel 6.6.118 |
| `/proc` genérico | mismo fichero 203–220 | lectura del tipo `proc` y de `proc_mounts`, `proc_kmsg`, `proc_version`, `proc_stat`, `proc_slabinfo` y los demás listados | no etiqueta cada `/proc/<pid>/` |
| config.gz | 226–227 | kernel config por esa vía | — |
| selinuxfs | 256–257 | «SELinux is not an API for untrusted apps to use» | — |
| cgroup y cgroup v2 | 267–269 | cualquier acceso de fichero | — |
| hard link | 109–115 | `link` sobre `file_type`, con el comentario de que un enlace a datos de otra app impediría a installd garantizar el borrado | no es una prueba de inode |
| create/unlink fuera del sandbox | 166–187 | create/unlink fuera del sandbox, del almacenamiento interno y de la sdcard; excluye el propio `app_data_file`. En userdebug/eng el neverallow no cubre `method_trace_data_file` ni `coredump_file` | no concede por sí solo esas excepciones; solo las saca del neverallow |
| syslog | `private/app.te` 660–661 | `syslog_read`, `syslog_mod`, `syslog_console` | — |
| escritura de `proc` | `private/app.te` 657–658 | write sobre el tipo `proc` | — |
| UID time in state y vecinos | `private/app.te` 702–712 | `proc_uid_time_in_state`, concurrent active/policy time, `proc_uid_cpupower` | no es un testigo de ficheros |
| `/proc/net` tcp/udp | `private/app.te` 714–717 | lectura prohibida a apps distintas de `shell`, porque «leak information across the application boundary» | el comentario señala `ConnectivityManager.getConnectionOwnerUid()` como API alternativa para VPN, no para O0 |

`private/app_neverallows.te` líneas 99–107: neverallow de que `all_untrusted_apps` haga `fork` sobre `mlstrustedsubject`, porque eso socavaría el aislamiento por usuario de `levelFrom=user` en `seapp_contexts` y las restricciones MLS. Encaja con la página de conceptos, no la sustituye.

Página de conceptos, [SELinux concepts](https://source.android.com/docs/security/features/selinux/concepts): en Android 12 y posteriores las categorías se usan para aislar los datos de una app respecto de otra app y respecto de otro usuario físico. El ejemplo `allow untrusted_app app_data_file:file { read write }` de esa misma página no es una concesión cruzada entre apps. La página no dice que lo sea. Leído junto con las categorías y con F1, no autoriza a O0 a leer el `app_data_file` de A0. No se cita ese allow como capacidad.

`init.rc` de `system/core` en la misma rama no contiene `hidepid` en el fichero recuperado. No se afirma que `/proc` vaya montado con `hidepid`.

#### F3.3 Logcat: SELinux no es el cierre

- Afirmación: en el mismo commit, `private/app.te` línea 450 llama a `read_logd(appdomain)`. La macro `read_logd` en `public/te_macros` líneas 673–678 concede ejecutar `logcat` y conectar al socket `logdr` de `logd`. Eso es un allow de SELinux, no un neverallow.
- El cierre documentado para terceros está en el permiso, no en esa línea. En `frameworks/base` commit `99b01a65`, `core/res/AndroidManifest.xml` líneas 5176–5181: `android.permission.READ_LOGS` con comentario «Not for use by third-party applications, because Log entries can contain the user's private information» y `android:protectionLevel="signature|privileged|development"`.
- [Log Info Disclosure](https://developer.android.com/privacy-and-security/risks/log-info-disclosure): desde Android 4.1 (API 16) solo apps de sistema privilegiadas pueden recibir `READ_LOGS`. La misma página advierte que algunas apps precargadas en dispositivos diversos sí declaran ese privilegio. Por eso desaconseja loguear datos sensibles. No afirma que ninguna app precargada de este POCO lo tenga.
- `core/java/android/permission/Permissions.md` en la misma punta `android16-release`, sección «Development permissions»: el flag `development` permite `pm grant` por shell, y el texto dice que cualquier usuario puede concederlo de forma permanente vía adb, de modo que el flag quita las garantías que el permiso tendría sin él. Eso es una propiedad documentada del flag, no una instrucción. No se usa aquí, ni se propone usarla. O0, sin capacidades añadidas y sin ser app de sistema, no está en el conjunto de titulares previstos.
- Además, el criterio I del expediente ya excluye logs controlables por T0. Aunque un log fuera legible, no sería custodia independiente.
- Clase: restricción de permiso para terceros `CONFIRMED` como texto AOSP. Que O0 no pueda leer logcat en ese teléfono: `CONDITIONAL` a que no posea `READ_LOGS` y a que logd no trate de otro modo a su UID. No medido.
- Evidencia faltante: titulares reales de `READ_LOGS` en la imagen; código de logd de esa imagen; estado de depuración USB. No hace falta obtenerlos por adb para cerrar esta ficha: sin ellos sigue `UNKNOWN` el comportamiento del dispositivo.
- Las denegaciones AVC van a `dmesg` y `logcat` según [SELinux en Android](https://source.android.com/docs/security/features/selinux) y [Validate SELinux](https://source.android.com/docs/security/features/selinux/validate). Esas páginas no dan a una app de terceros el derecho de leerlas. `Validate` reserva `adb root` y `setenforce 0` a builds userdebug o eng.

### F4 — Identidad de proceso y de paquete que una app puede ver

- Afirmación: `ActivityManagerService.getRunningAppProcesses` en `99b01a65` (`services/core/java/com/android/server/am/ActivityManagerService.java`, método hacia la línea 10057) calcula `allUids` con `isGetTasksAllowed`. `ProcessList.getRunningAppProcessesLOSP` (hacia la línea 4213) hace `continue` cuando `!allUids && app.uid != callingUid`. `ActivityTaskManagerService.isGetTasksAllowed` (hacia la línea 3434) devuelve verdadero para el componente de recents, o si hay `REAL_GET_TASKS`, o si un UID privilegiado todavía lleva el `GET_TASKS` antiguo. `REAL_GET_TASKS` está en el manifiesto hacia la línea 3364 con `protectionLevel="signature|privileged"` y comentario `@SystemApi` / `@hide`. `GET_TASKS` figura como `@deprecated No longer enforced` y `protectionLevel="normal"`, pero el código citado no lo trata como acceso pleno salvo UID privilegiado.
- La referencia pública [ActivityManager.getRunningAppProcesses](https://developer.android.com/reference/android/app/ActivityManager#getRunningAppProcesses()) dice que el método está pensado para depuración o para una UI de gestión de procesos. En el extracto consultado no repite el filtro por UID. Manda el servidor AOSP citado, no el resumen de la referencia, y solo para ese commit.
- [Process.myPid](https://developer.android.com/reference/android/os/Process#myPid()) devuelve el identificador de este proceso. [Process.killProcess](https://developer.android.com/reference/android/os/Process#killProcess(int)) advierte que, aunque la API acepte cualquier PID, el kernel solo deja matar los procesos del propio llamador, los que él creó, o los de una UID compartida. Eso es autoidentidad, no identidad de T0. El criterio A del expediente ya rechaza paquete o PID autoinformados.
- Visibilidad de paquetes: [Package visibility](https://developer.android.com/training/package-visibility). Si la app tiene target Android 11 (API 30) o superior, el sistema filtra por defecto la información de otras apps instaladas. La frase de la página: «This filtering behavior means that your app can't detect all the apps installed on a device.» `QUERY_ALL_PACKAGES` existe; en el manifiesto AOSP de `99b01a65` (hacia la línea 8284) su `protectionLevel` es `normal`. Declararlo en un manifiesto AOSP no está en la premisa de O0, que no añade permisos. La norma de Play sobre ese permiso no se usa como fuente de esta ficha.
- Clase: comportamiento del código AOSP de ese commit `CONFIRMED`. Que HyperOS no haya reemplazado el servicio: `UNKNOWN`. Por tanto, en el teléfono, `CONDITIONAL`.
- Limitación: el filtro no se midió. Un resultado vacío o solo la propia UID no identifica a T0. No distingue «no existe» de «filtrado».
- Evidencia faltante: si la imagen usa el `ActivityManagerService` de AOSP o uno parcheado.
- Paso mínimo: comparar el servicio de la imagen publicada con ese método. No invocar la API como si fuera una medición de M0.

### F5 — Ficheros: lo que el permiso amplio tampoco cubre

- Afirmación: [Manage all files](https://developer.android.com/training/data-storage/manage-all-files) dice que una app con `MANAGE_EXTERNAL_STORAGE` sigue sin poder acceder a los directorios específicos de otras apps, porque aparecen como subdirectorios de `Android/data/` en el volumen. El permiso se concede en un ajuste de sistema, no es un permiso ordinario de instalación. En el manifiesto `99b01a65` (hacia la línea 1353) el protection level es `signature|appop|preinstalled`.
- La guía HyperOS 3, en el extracto indexado de la URL oficial de Xiaomi MY, describe así el control: «All files access: Allow an App to read, modify, and delete all files on the device or any connected storage volumes.» Esa frase es más ancha que el límite de `Android/data` de la documentación Android. No dice que cubra `/data/data` de otra UID, ni que atribuya la operación a un actor, ni que resuelva un inode.
- Clase: límite AOSP `CONFIRMED` como documentación. Frase de la guía `CONDITIONAL` (extracto indexado, PDF no redescargado). Comportamiento del teléfono `UNKNOWN`. No se resuelve la tensión a favor de la guía ni a favor de AOSP mediante inferencia.
- Limitación: O0, por premisa, no pide ese permiso. Aunque lo tuviera, la página de Android no lo convierte en testigo de la operación de T0. Un `ENOENT` o un traversal denegado siguen sin acreditar el objeto final; ninguna de las dos páginas dice lo contrario, y ninguna lo sustituye.
- Evidencia faltante: texto byte a byte del PDF; prueba, no hecha, de si HyperOS abre directorios privados de otras apps con ese interruptor.
- Paso mínimo: descargar el PDF oficial y citar página. No activar el permiso.

### F6 — IPC y volcados

- Afirmación: `private/app.te` permite `binder_call` entre `appdomain` y `appdomain`. Eso es poder participar en Binder si el marco y los permisos del componente lo autorizan. No es una copia de las transacciones ajenas, ni el resultado del sistema, ni la causa.
- `DUMP`, manifiesto líneas 5166–5169 del mismo commit: «Allows an application to retrieve state dump information from system services. Not for use by third-party applications.» Protection level `signature|privileged|development`. Misma reserva sobre el flag `development` que en F3.3: no es una capacidad de O0 bajo la premisa actual.
- `PACKAGE_USAGE_STATS`, hacia la línea 6995: `signature|privileged|development|appop|retailDemo`. Es estadística de uso de componentes, no un recibo de syscall ni de objeto de fichero. No se desarrolló la semántica de `UsageStatsManager` más allá del permiso.
- Android 16 es API 36 según [Behavior changes: all apps](https://developer.android.com/about/versions/16/behavior-changes-all). Hay cambios de intents (redirección, intents más estrictos). No se reevalúa ComponentCaller. Esos cambios no documentan un recibo independiente de IPC ajeno.
- Interfaces no SDK: [restricciones Android 16](https://developer.android.com/about/versions/16/changes/non-sdk-16). Usar una interfaz no SDK no es contrato estable. No se busca aquí una interfaz oculta.
- Clase: ausencia de una API pública de testigo IPC en las fuentes leídas: lo que está `CONFIRMED` es que esas páginas no la definen. La existencia de una API OEM no publicada es `UNKNOWN`.
- Paso mínimo: ninguno de ejecución. Si apareciera un documento de fabricante con una API de transacciones Binder para terceros, habría que ficharlo aparte. No apareció en esta consulta.

### F7 — Panel de privacidad y «permisos sensibles»

- Afirmación: [Features de Android 12](https://developer.android.com/about/versions/12/features), Privacy Dashboard: en dispositivos con Android 12 o superior, Ajustes muestra pantallas de cuándo las apps accedieron a ubicación, cámara y micrófono, con línea de tiempo. Es UI de sistema para el usuario. La página no lo describe como API para una app tercera ni menciona operaciones de fichero.
- El extracto de la guía HyperOS 3 usa «You can monitor how Apps use sensitive permissions» y a continuación enumera interruptores de permiso especial (All files access, device admin, display over other apps, y otros cortados en el extracto). Eso es gestión de concesiones, no un recibo de una operación ya hecha con actor, objeto y resultado.
- Clase: texto Android 12 `CONFIRMED`. Texto de guía `CONDITIONAL`. Ni uno ni otro satisfacen P u O para el fixture de ficheros. Efecto en HyperOS 3 del panel de cámara/micrófono/ubicación: no hace falta medirlo para esta conclusión documental, y no se midió.
- Limitación: no se descarta que HyperOS añada entradas al panel. No se encontró el texto que lo extienda a syscalls de fichero.
- Paso mínimo: si se cita el panel de un teléfono concreto, hace falta el manual de esa versión, no el de Android 12 solo.

### F8 — Verified boot green no informa de la capacidad de O0

- Afirmación: [Boot flow](https://source.android.com/docs/security/features/verifiedboot/boot-flow), «Communicate Verified Boot state to Android»: `androidboot.verifiedbootstate=green` si el dispositivo está LOCKED y no se usa una raíz de confianza puesta por el usuario; `yellow` si está LOCKED con raíz puesta por el usuario; `orange` si está UNLOCKED. `androidboot.veritymode` es `eio` o `restart` según el tratamiento de errores dm-verity. La página no relaciona `green` con SELinux, logcat, ptrace ni con ningún observador.
- CDD Android 16, sección 9.10 Device Integrity: C-0-2 MUST support Verified Boot, con exención si el dispositivo se lanzó antes sin esa función y no puede añadirse por actualización. Si la soporta, C-1-2 verificación en cada arranque, C-1-7 no modificar particiones verificadas salvo desbloqueo explícito del bootloader, entre otros puntos leídos en el mismo HTML.
- Clase: significado documental de `green` `CONFIRMED`. Que este teléfono esté en green: `UNKNOWN` (reportado, no leído). Aunque lo estuviera, no clasificaría las capacidades de O0.
- Limitación: `green` no identifica el commit de sepolicy ni prueba que la imagen sea la de AOSP sin parches de vendor.
- Paso mínimo: ninguno sobre el bootloader. No se propone desbloquear ni alterar el estado de arranque.

### F9 — Build `user` frente a userdebug

- Afirmación: [Build Android](https://source.android.com/docs/setup/build/building), tabla de variantes: `user` «provides limited security access and is suited for production»; `userdebug` sirve para que los desarrolladores del dispositivo entiendan rendimiento y consumo de releases en desarrollo; `eng` es para el día a día de desarrollo. [Write SELinux policy](https://source.android.com/docs/security/features/selinux/device-policy), «Debug features in production»: las funciones de depuración no deberían estar en builds de producción ni su política; el ejemplo que da la página es permitirlas solo con SELinux desactivado en eng/userdebug, «such as `adb root` and `adb shell setenforce 0`», o encerrarlas en `userdebug_or_eng`.
- Las macros citadas en F3 muestran diferencias de texto entre variantes. El expediente ya dice que una calibración userdebug no acredita HyperOS comercial. Esta ficha solo añade el sitio donde AOSP escribe esa diferencia. No la mide en el teléfono.
- Clase: textos `CONFIRMED`. `ro.build.type` del POCO `UNKNOWN`. «Sin root» reportado no demuestra `user` ni enforcing.
- Limitación: un build `user` puede igualmente llevar dominios de vendor añadidos. C-1-3 del CDD prohíbe dominios permissive también en vendor, si el dispositivo es compatible. Cumplimiento no evaluado.
- Paso mínimo: leer `ro.build.type` y `ro.debuggable` de una fuente de la imagen, no inferirlos.

### F10 — Capa HyperOS / Xiaomi

#### F10.1 Norma de desarrollador, no kernel

- Afirmación: [应用隐私合规标准](https://dev.mi.com/xiaomihyperos/documentation/detail?pId=1325), actualización indicada 2024-10-08 14:52:00. Ámbito escrito: apps que se publican o ejecutan en dispositivos Xiaomi. Define información personal incluyendo, no solo, IMEI, IMSI, MAC, lista de software instalado, ubicación, OAID, CPUID, BOOT_ID. Sección de autoarranque: la app no debe, sin informar y sin consentimiento, o sin un escenario razonable, autoarrancarse con frecuencia o arrancar apps de terceros asociadas, ni despertarlas, invocarlas o actualizarlas. La página no concede ni niega a un tercero la observación de operaciones de fichero, logs o procesos de otra UID.
- [权限使用及申请标准](https://dev.mi.com/xiaomihyperos/documentation/detail?pId=2156): estándar de la alianza ITGSA (OPPO, vivo, Xiaomi, Honor) sobre permisos sensibles. Xiaomi dice que auditará y que puede degradar o desactivar permisos. Es régimen de distribución y de permisos de app, no un testigo de syscalls.
- Clase: `CONFIRMED` como norma publicada de fabricante. No es sepolicy. No describe O0.
- Limitación: la fecha 2024-10-08 es anterior a HyperOS 3. No dice «HyperOS 3» en el extracto del título. Aplica, según su texto, a apps en dispositivos Xiaomi, sin versión de OS en la frase de ámbito recuperada.
- Evidencia faltante: si HyperOS 3 añade un permiso de runtime propio para la lista de apps, distinto de `QUERY_ALL_PACKAGES`. No está en esa página.
- Paso mínimo: no dar por hecho un prompt OEM de «aplicaciones instaladas» sin el manual de esa build.

#### F10.2 Controles de la guía HyperOS 3

- Afirmación, limitada al extracto indexado de [Generic User Guide for HyperOS 3](https://www.mi.com/my/support/user-guide-pdf/generic-user-guide-for-hyperos-3/), 151 páginas según el visor indexado: el usuario gestiona en Ajustes > Apps los permisos, Dual apps, App lock y Background autostart. «The feature enables Apps to start automatically when you turn on the phone.» «Some Apps may incorrectly indicate that HyperOS has prevented them from starting.» El camino escrito es Ajustes > Apps > Background autostart. App lock protege apps y puede exigir cuenta Xiaomi o un restablecimiento de fábrica si se olvida la clave, según el mismo extracto.
- Clase del efecto sobre un proceso observador: `UNKNOWN`. La guía no dice que mate un proceso en primer plano, ni que preserve continuidad, ni que el observador vea operaciones ajenas. Un control de fabricante que detuviera a O0 sería una discontinuidad del tipo que el expediente ya trata como invalidante (C5), pero eso no se ha medido y no se da por ocurrido.
- Dual apps y App lock, si existen en la build, son fronteras de perfil o de UI. No se midió si separan UID ni si ocultan paquetes. `UNKNOWN`.
- Usage & diagnostics, en el mismo extracto, comparte datos para mejorar la experiencia HyperOS. Es telemetría hacia el fabricante, no un recibo que O0 pueda custodiar. No se leyó el detalle del diálogo.
- Paso mínimo: fijar la página del PDF. No cambiar autostart ni App lock en un equipo.

#### F10.3 Marketing

- [Xiaomi HyperOS 3, página de evento TW, 2025](https://www.mi.com/tw/event/2025/hyperos-2025/): habla de protección de datos, cifrado post-cuántico, cómputo privado y MiTEE, y advierte que funciones y servicios dependen de versión, modelo y región, y que la disponibilidad real es la del producto. No define una API de observación entre UIDs.
- Clase para O0: `UNKNOWN`. No se promociona a capacidad.

#### F10.4 Restricción propietaria y CDD

- CDD Android 16, sección 3.5.1 Application Restriction, en el mismo HTML: si la implementación tiene un mecanismo propietario más restrictivo que el restricted app standby bucket (por ejemplo cambiar o restringir comportamientos de API descritos en el SDK), debe dejar ver la lista, dar un interruptor por app, no aplicarlo automáticamente sin evidencia de mala salud del sistema, no usar como criterio la falta de popularidad, no reaplicarlo si el usuario lo apagó, e informar en las 24 horas previas si se aplica solo.
- Clase: requisito `CONFIRMED` como texto. Que el autostart de HyperOS sea ese mecanismo: `UNKNOWN`. No se usa el CDD para declarar que HyperOS cumple o incumple.

### F11 — Lo que ninguna fuente consultada documenta

No se encontró, en las fuentes de esta revisión, una API de AOSP ni de HyperOS que entregue a una app ordinaria, sin privilegio de sistema, y con custodia independiente de T0, todo esto a la vez:

- identidad real de otra UID, no un nombre o PID dicho por el actor;
- objeto de fichero resuelto antes y después, no un puntero ni un errno ambiguo;
- resultado de la syscall o de la operación de sistema, con causa;
- correlación con actor, objeto y ventana;
- prueba de que el observador no provocó la denegación;
- continuidad frente a pérdida, con canario no revelado al actor.

Eso no es un teorema de imposibilidad. Es el borde de lo leído. La capacidad correspondiente en el teléfono queda `UNKNOWN`. El expediente ya da por no aceptado ningún candidato; esta nota no elige otro y no reabre los descartados.

R3 sigue BLOCKING/UNKNOWN: el contrato AOSP documenta aislamiento, pero el cumplimiento de la imagen y el delta HyperOS no están medidos, y sin eso no hay testigo independiente que evaluar.

## 5. Separación expresa

| Pregunta | AOSP / CDD | Fabricante | Medición |
|---|---|---|---|
| ¿Una app ordinaria puede leer el directorio privado de otra UID? | No, por el modelo de sandbox y por el CDD 9.7 C-1-5, salvo concesión que esas páginas no dan a un tercero sin privilegio | La guía HyperOS habla de «all files» en términos más anchos y no define el directorio privado de otra app | No hecha |
| ¿Puede atribuir la operación al actor? | No hay API pública en lo consultado. Ptrace y `/proc` de no-apps están neverallow en el snapshot AOSP. `/proc` entre apps no está cerrado por esa regla | No documentado | No hecha |
| ¿Puede leer logcat o dumpsys del sistema? | Permiso no destinado a terceros; SELinux sí permite el socket `logdr` a `appdomain` | Desconocido si alguna app precargada tiene `READ_LOGS` | No hecha |
| ¿Puede enumerar procesos y paquetes ajenos? | El servidor AOSP filtra procesos por UID sin `REAL_GET_TASKS`. Paquetes filtrados desde API 30 | La lista de apps instaladas es información personal en la norma Xiaomi; el mecanismo de runtime exacto no está en esa norma | No hecha |
| ¿El panel de privacidad sustituye al testigo? | Solo ubicación, cámara y micrófono, como UI de ajustes | La guía enumera interruptores de permiso, no operaciones | No hecha |
| ¿`green` o «sin root» relajan o aprietan lo anterior? | `green` no habla de O0. Root de adb y `setenforce 0` están descritos para userdebug/eng | No hay documento HyperOS 3 en esta consulta que entregue observación a cambio de verified boot | No hecha |
| ¿userdebug sirve de prueba? | No. Hay macros distintas y el expediente ya lo excluye | — | No hecha, y no serviría como sustituto |

## 6. Hipótesis que no se promueven a hallazgo

- Que HyperOS 3 cumpla el CDD 9.7 porque se anuncia como Android 16. Hipótesis. Clase real: `UNKNOWN`.
- Que el autostart de HyperOS mate a O0 o rompa la ventana. Hipótesis. `UNKNOWN`.
- Que el allow de `read_logd` más un logd de AOSP baste para negar la lectura. El manifiesto y la nota de Android 4.1 sí niegan el permiso a terceros; el daemon concreto de la imagen no se leyó. No se cierra por inferencia el comportamiento de logd en el POCO.
- Que no exista ninguna vía OEM porque no se encontró. Eso queda `UNKNOWN`, no `CONFIRMED` negativo.

## 7. Paso mínimo único

Conseguir el fingerprint de software de la imagen HyperOS 3 / Android 16 que se quiera discutir y la sepolicy de vendor publicada para ese fingerprint. Diferir sus neverallow contra `system/sepolicy` del release AOSP correspondiente. Hasta ese diff, las filas M3–M5 no salen de `CONDITIONAL` y el comportamiento del teléfono no sale de `UNKNOWN`.

Ese paso es documental. No es una prueba P0, no otorga autorización, no levanta el STOP de efectos protegidos y no convierte a ningún componente en observador aceptado.
