# Evidencia del dictamen P08 y O7

30 de diciembre de 2026 · Lectura estática y comparación de registros preexistentes. No se ejecutaron los programas del laboratorio, pruebas de producto, compilaciones ni operaciones en el teléfono.

## 1. Base y precedencias

| Fuente | Regla aplicable |
|---|---|
| [Ratificación de P08 y P09](https://github.com/snowdenxrp/aldea-ia/blob/53c1524b858e069c9af181d8e0b8715ddd94dd9b/NEXO_NCS/STATUS.md#L5-L19), blob 5ec8f7a656978b034561a4fc8faa570441073fff | Una raíz, destinos normales `<root>/.nexo-continuity.json` y `<root>/.nexo-chronicle.json`, sin rutas independientes ni alternativa ambiental. Alta J aparte, con su propia admisión y autorización. La [revisión del 7 de noviembre](../../BUILD/NCS_M0_P08_ROOT_TO_STORE_MAPPING_AND_CHRONICLE_INIT_RECONCILIATION_2026-11-07.md) es histórica. La decisión posterior fija los nombres. No otorga permiso para degradarlos a vistas ni selecciona el mecanismo de almacenamiento. |
| [O7/P07](../../DECISIONS/NCS_M0_O7_P07_PROTECTED_ASSET_PERIMETER_OWNER_RATIFICATION_2026-11-27.md#L9-L24) | C, locks, temporales, publicación, raíz y namespace protegidos. J permanece separado. Evaluar en el mismo perímetro cualquier metadata propuesta que decida publicación o continuidad. No mover datos a Lúmina. |
| [Ratificación P07](../../DECISIONS/NCS_M0_P07_V22_V23_OWNER_RATIFICATION_2026-11-27.md#L14-L31), [V2.2](../../BUILD/NCS_M0_D2_P07_V2_2_NORMATIVE_CORRECTION_2026-11-03.md#L125-L188) y [delta V2.3](../../BUILD/NCS_M0_D2_P07_V2_3_NORMATIVE_DELTA_2026-11-03.md#L33-L81) | Verificar objeto y nombre de raíz, propietario de filesystem y titular de operación. Retener un descriptor o detectar divergencia después no prueba protección frente a sustitución. La serialización sólo alcanza a los actores cubiertos. |
| [Decisión sobre raíz, O6 y residuos](../../DECISIONS/NCS_M0_P07_A_P05_O6_OWNER_DECISIONS_2026-11-27.md#L18-L54), [D1–D6](../../BUILD/NCS_M0_D2_P03_P04_CONTRACT_RATIFICATION_PROPOSAL_2026-11-03.md#L234-L256) y [TH-01 B](../../BUILD/NCS_M0_CLAUDE_ADVERSARIAL_CLOSURE_AUDIT_2026-12-28.md#L838-L846) | Una raíz explícita. Admisión de lecturas incluida. Separación efectiva de Termux exigible. Un alias o residuo dudoso detiene la operación. O6 es manual por incidente. Ninguna readmisión automática o inferida. |
| [B2](https://github.com/snowdenxrp/aldea-ia/blob/fbd15cd38db1943f307de1d67df23030b29e1430/NEXO_NCS/LAB/B2_B3_ADMISSION_2026-12-29/PUBLICATION.md#L18-L26), [B3](https://github.com/snowdenxrp/aldea-ia/blob/fbd15cd38db1943f307de1d67df23030b29e1430/NEXO_NCS/LAB/B2_B3_ADMISSION_2026-12-29/FRESHNESS.md), [protocolo D14](https://github.com/snowdenxrp/aldea-ia/blob/fbd15cd38db1943f307de1d67df23030b29e1430/NEXO_NCS/LAB/B2_B3_ADMISSION_2026-12-29/D14_OP_2026-12-29/RESIDUAL_DESIGN.md#L20-L41) | Control vigente y efectivo en el destino de la publicación, HOLD durable previo a I/O, crédito y recibo inseparables de cada transición. La autoridad común aún no está acreditada. |

## 2. Reproducción de la comparación documental

Se tomó como referencia [AUTHORITY-01](../AUTHORITY_01_2026-12-30/RUTAS.md) en 4e9d6a8fd695855357448b3a25ed21d01146f295 y los siguientes blobs de [D14_DURABLE_CREDIT](../D14_DURABLE_CREDIT_2026-12-30/README.md) dentro del mismo árbol.

| Archivo y sección | Blob Git | Uso |
|---|---|---|
| [shapes.mjs 24–36](../D14_DURABLE_CREDIT_2026-12-30/shapes.mjs#L24-L36) | 90f101e01271654e5274f0c87128412d4a96a40c | Orden de los seis cambios |
| [shapes.json](../D14_DURABLE_CREDIT_2026-12-30/shapes.json) | a538e4b5ce9016401ac0730ff687cacbfc920ccf | Siete pares de textos |
| [lab.py 68–99](../D14_DURABLE_CREDIT_2026-12-30/lab.py#L68-L99) | 486be6abfa853a0fba72766d7343acab0c7f5139 | L92–96 separa el último cambio de control de los cambios de documentos |
| [results.json](../D14_DURABLE_CREDIT_2026-12-30/results.json) | 0c59d56c8d9d38ec561ff8792c05baefb4e5fceb | Único caso de tipo exact, índice 30 desde cero |
| [incident.py 32–44](../D14_DURABLE_CREDIT_2026-12-30/incident.py#L32-L44) | cef66e715d84819aece7532d3e7e9dca9e09a2ef | Rama terminal que modifica fase y última posición de control |
| [incident.json](../D14_DURABLE_CREDIT_2026-12-30/incident.json) | d5e084904ccc15d913e519688929e92cd7c36ceb | Estados before y after de otra ejecución ya registrada |

Procedimiento para reconstruir [FASES.tsv](FASES.tsv) sin importar ni ejecutar Nexo

1. Verificar los seis identificadores Git sobre bytes exactos. En results.json seleccionar cases[30].trace y exigir fases 1…8. Añadir incident.after como fila 9 con predecesor 4, sólo tras verificar que incident.before coincide en todos los campos con trace[3]. Son registros de dos ensayos históricos, sin afirmar continuidad de proceso.
2. Para cada uno de los siete elementos steps de shapes.json calcular SHA-256 del texto UTF-8 contenido en c y j sin volver a serializarlo. Comparar con sha[0] y sha[1] del elemento de trace correspondiente. Cotejar storeRevision con u[7] y u[8]. Comparar ambos textos con el paso previo. Secuencia de campos modificados C, C, J, C, C, C.
3. Restar base[7] y base[8] a los dos contadores u para obtener las columnas de incrementos. Copiar r en el orden de vector. Las reservas de revisión se expresan en unidades y las de bytes en bytes. HOLD todavía no ha admitido la misión. No confundir un saldo cero con una autorización.
4. Para cada fila calcular SHA-256 de los bytes obtenidos al decodificar slots desde hexadecimal. En 4→9 y 7→8, el conjunto de claves con valor diferente es exactamente {p, slots}. Los programas archivados corroboran que esas dos transiciones no actualizan docs. Las huellas sirven para cotejar registros, no para atribuir actores o permisos.

## 3. Compatibilidad de lectores y escritores

Sólo se estudió el delta de representación sobre [RC5](https://github.com/snowdenxrp/aldea-ia/tree/80534d5dfbfe862b78db4727c225aa7bc789365d). El [inventario anterior](../AUTHORITY_01_2026-12-30/SOURCES.tsv) conserva los blobs. Las versiones C13 y D14 no se fusionaron.

| Ruta RC5 | Implicación |
|---|---|
| [C 140–163](https://github.com/snowdenxrp/aldea-ia/blob/80534d5dfbfe862b78db4727c225aa7bc789365d/src/nexo/core/continuity-store-internal.mjs#L140-L163) y [C 514–566](https://github.com/snowdenxrp/aldea-ia/blob/80534d5dfbfe862b78db4727c225aa7bc789365d/src/nexo/core/continuity-store-internal.mjs#L514-L566) | Lee JSON, verifica esquema y snapshot. Comprueba la revisión esperada y reconstruye cuatro campos. Tras un error compara revisión y snapshot. Un campo externo a esos cuatro no queda preservado por esa construcción. Reconocer esos bytes no demuestra el turno. |
| [J 18–39](https://github.com/snowdenxrp/aldea-ia/blob/80534d5dfbfe862b78db4727c225aa7bc789365d/src/nexo/core/chronicle-store.mjs#L18-L39) y [J 365–435](https://github.com/snowdenxrp/aldea-ia/blob/80534d5dfbfe862b78db4727c225aa7bc789365d/src/nexo/core/chronicle-store.mjs#L365-L435) | La escritura reconstruye schema, schemaVersion, storeRevision y entries. Tras error compara revisión y entradas. already_present y confirmación de una escritura actual son distintos. Deben seguir separados al interpretar el recibo. |
| [Publicación de C](https://github.com/snowdenxrp/aldea-ia/blob/80534d5dfbfe862b78db4727c225aa7bc789365d/src/nexo/core/continuity-store-internal.mjs#L195-L210) y [publicación de J](https://github.com/snowdenxrp/aldea-ia/blob/80534d5dfbfe862b78db4727c225aa7bc789365d/src/nexo/core/chronicle-store.mjs#L230-L245) | Cada escritor prepara texto temporal y reemplaza por nombre. Los sitios examinados carecen de un control común de publicación de C/J, registro de versión asociado al objeto y confirmación conjunta de archivo y directorio. No habilitar coexistencia de estos escritores con la propuesta. |
| [Límites 146–165](https://github.com/snowdenxrp/aldea-ia/blob/80534d5dfbfe862b78db4727c225aa7bc789365d/src/nexo/core/resource-limits.mjs#L146-L165) | La medición lógica de C reconstruye el sobre. J mide el documento. Conservar los textos evita añadir campos a esas cuentas. Los costos de almacenamiento y control adicionales siguen fuera de esas medidas. |
| [Alta C 268–275](https://github.com/snowdenxrp/aldea-ia/blob/80534d5dfbfe862b78db4727c225aa7bc789365d/src/nexo/core/continuity-store-internal.mjs#L268-L275) y [prueba de CLI 52–57](https://github.com/snowdenxrp/aldea-ia/blob/80534d5dfbfe862b78db4727c225aa7bc789365d/tests/nexo/continuity-bootstrap-positive-cli.test.mjs#L52-L57) | Primera publicación con copia exclusiva. La prueba lee el JSON. Eso no acredita que una copia preserve metadata, autoridad o identidad. Alta y migración requieren tratamiento propio. |
| [Prueba de C 243–254](https://github.com/snowdenxrp/aldea-ia/blob/80534d5dfbfe862b78db4727c225aa7bc789365d/tests/nexo/continuity-store.test.mjs#L243-L254) y [prueba de J 189–195](https://github.com/snowdenxrp/aldea-ia/blob/80534d5dfbfe862b78db4727c225aa7bc789365d/tests/nexo/chronicle-store.test.mjs#L189-L195) | Conservar las comprobaciones de bytes y el contrato de lectura. Un fixture que sólo escribe JSON no provisiona automáticamente metadata confiable. La continuidad de estos oráculos y una evidencia de control adicional se revisarían por separado. Sólo lectura de fuentes. |

## 4. Presupuesto ilustrativo del registro asociado

Una posibilidad para revisar compatibilidad es un valor binario de 512 bytes por versión. Es una hipótesis local para estimar espacio, sin aprobación de formato ni alegación de suficiencia.

| Parte | Bytes | Alcance |
|---|---:|---|
| Cabecera | 16 | Versión, rol, fase, presencia de campos y longitud |
| Doce referencias o contadores de 64 bits | 96 | Dominio, instancia, turno, titular, operación, reglas, cierre anterior, predecesor, objeto, compañero, revisión C y revisión J |
| Trece componentes de 64 bits | 104 | Saldo en el orden de results.vector |
| Ocho posiciones de 32 bytes | 256 | Hipótesis de capacidad inspirada en la maqueta. Reservar únicamente hechos demostrables y distinguir desconocido. |
| Reserva de formato sin semántica | 40 | Ceros obligatorios en esta hipótesis |
| **Total del valor** | **512** | No incluye nombre del atributo, índices externos ni asignación física |

Cada identificador necesitaría una vinculación inequívoca e inmutable disponible antes de publicar. Los 64 bits ilustran referencias locales sin reutilización. No se propone truncar identificadores, revisiones o pruebas de identidad para que quepan. Tratar desbordamiento, referencia no resoluble, versión incompatible o falta de posiciones como STOP. Si un índice auxiliar necesita activarse por separado para que el saldo sea efectivo, vuelve a aparecer el corte que se intentaba evitar.

Dos valores instalados más uno en preparación representan 1536 bytes de valores. No es una cota de disco, ni cubre los temporales retenidos, la custodia de versiones antiguas, G, tablas de identidad, archivo de recibos, registro de incidentes, sincronización, la asignación por bloques o escrituras del propio filesystem. No se debe reservar sólo esa cifra. La última posición de control del ejemplo de incidente estaba en el gate de la maqueta. En el diseño propuesto queda pendiente acreditar una vía de control separada, sin reescribir el documento tras perder la liberación.

## 5. Base documental de plataforma

Fuentes primarias consultadas el 30 de diciembre de 2026. Las inferencias para Nexo requieren evidencia adicional de la plataforma objetivo.

- [Linux xattr(7)](https://man7.org/linux/man-pages/man7/xattr.7.html) y [setxattr(2)](https://man7.org/linux/man-pages/man2/setxattr.2.html) describen atributos asociados al objeto, la sustitución del valor completo y operaciones por descriptor. El valor puede carecer de espacio o soporte. Su atomicidad individual no agrupa varias llamadas ni certifica la procedencia de sus datos.
- [Linux rename(2)](https://man7.org/linux/man-pages/man2/rename.2.html) documenta sustitución atómica del nombre de destino y la persistencia de descriptores abiertos. La inferencia propuesta se limita a exponer un objeto ya completo en un solo destino. No proporciona una comparación de turno ni impide por sí sola una escritura pendiente.
- [Linux fsync(2)](https://man7.org/linux/man-pages/man2/fsync.2.html) distingue sincronizar el archivo de sincronizar la entrada de directorio. En P07-D son hechos distintos. Visibilidad, crash de proceso y pérdida de energía requieren evidencias diferenciadas.
- [Cabecera de Bionic de Android](https://android.googlesource.com/platform/bionic/%2B/ac62e8285630592b1bf060711fa13e654c36db20/libc/include/sys/xattr.h) declara fgetxattr y fsetxattr. [F2FS en Linux 6.6](https://docs.kernel.org/6.6/filesystems/f2fs.html) describe configuración de atributos de usuario, la opción nouser_xattr y políticas fsync_mode. No se comprobó ese soporte en el almacenamiento privado de una autoridad del POCO, el host JavaScript, su montaje efectivo ni su política Android. Una etiqueta de filesystem observada desde Termux no demuestra estas propiedades.

## 6. Criterios que decidirían la viabilidad

La exclusión necesaria no equivale a tener una cola en memoria. Para cada versión de MED exigir como mínimo la siguiente condición sobre publicación, cancelación y cierre.

**Mientras exista una tarea con capacidad de publicar, una llamada al sistema pendiente o un descriptor con capacidad de modificar el destino, el turno no se puede transferir ni declarar cerrado.** Toda tarea debe registrarse antes de recibir esa capacidad. Al iniciar cierre se prohíben nuevas entregas, se espera la conclusión efectiva de las operaciones emitidas y se verifica que las capacidades se han extinguido. Una cancelación, una promesa rechazada o un contador cero proporcionado por el cliente carecen de ese valor. Un descriptor que salió del dominio invalida la premisa. Tras caída, G bloquea y O6 exige evidencia independiente.

| Punto de decisión futuro | Evidencia positiva necesaria | Si falta |
|---|---|---|
| Autoridad y vigencia | Todos los escritores y auxiliares identificados. Ningún relevo posible durante el intervalo de publicación. Control del titular y de la base en la propia decisión efectiva. | B2 UNKNOWN. El atributo no confiere autoridad. |
| Lectura y publicación | Mismo objeto para JSON y registro. Compañero exacto inmóvil. Nombre, raíz, autoridad, fase y crédito coherentes. | Sin deducción por revisión, texto o nombre. Retener la obligación y STOP. |
| Pérdida de respuesta antes o después de J | Prueba independiente de qué transición fue durable, sus recibos y saldo. Control explícito de pérdida de respuesta y de liberación. | Conservar la reserva disputada. No repetir J, inventar linaje o inferir ausencia. |
| Agotamiento y fallos de metadata | El valor completo cabe, persiste y se recupera para cada rol y filesystem. El rechazo conserva el estado anterior o queda bloqueado si hay incertidumbre. | Sin reserva parcial, formato más corto improvisado ni archivo lateral de emergencia. |
| Reinicio, copia, restauración y versiones antiguas | G protege la primera apertura y la procedencia de cada archivo y su metadata. Los historiales siguen disponibles aun tras otro turno. | Sin reconstitución de metadata por defecto, acceso ordinario, alta ni recuperación automática. |
| Liberación y diagnóstico | Cierre acreditado con los escritores extinguidos. Ante fallo del registro terminal, HOLD sigue impidiendo la admisión sin consultar datos. | Cierre no demostrado, UNKNOWN y O6. |

En RC5, las esperas de publicación y liberación son locales a cada store. Véanse [C 531–566](https://github.com/snowdenxrp/aldea-ia/blob/80534d5dfbfe862b78db4727c225aa7bc789365d/src/nexo/core/continuity-store-internal.mjs#L531-L566) y [J 400–436](https://github.com/snowdenxrp/aldea-ia/blob/80534d5dfbfe862b78db4727c225aa7bc789365d/src/nexo/core/chronicle-store.mjs#L400-L436). La inspección de esos sitios no acredita la condición anterior para un mediador común. El inventario de AUTHORITY-01 tampoco demuestra aislamiento en Android. No se proyecta ningún resultado a gates actuales. Queda pendiente un artefacto de autoridad identificable y evidencia independiente antes de adjudicar.
