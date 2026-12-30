# Revisión estática R1/R2: NEXO NCS M0, TH-01 B, P0

Fecha: 29 de diciembre de 2026. Revisor: Claude (consultivo, sin autoridad sobre Nexo). No se compiló, ejecutó ni modificó ningún fuente.

## 1. Veredictos

| Requisito | Veredicto | Alcance |
|---|---|---|
| R1, recinto estricto | **SOURCE REVIEW ACCEPTED WITH LIMITS** | No encontré un camino de fuente que cree o adopte el child de forma implícita para mutarlo. El aislamiento real queda UNKNOWN. |
| R2, un solo intento | **SOURCE REVIEW ACCEPTED WITH LIMITS** | No encontré un camino que restaure o duplique el permiso. No hay persistencia ni recuperación. |
| R3, testigo independiente | Sin cambio: **BLOCKING / UNKNOWN** | El código no contiene observador. |

No se confirmó ningún defecto que viole R1 o R2 dentro del modelo T0. Esto no es LAB-PASS ni permiso de build. P0-00…09 y P1 siguen NOT-RUN. M0 INCOMPLETE; authorization NOT_EVALUATED; protected effects STOP.

## 2. Recepción e integridad

Extraje los cinco bloques del adjunto y recalculé líneas, bytes, SHA-1 de blob Git y SHA-256. **Los cinco coinciden con la tabla declarada.**

| Sigla | Archivo | Líneas / bytes | Blob |
|---|---|---|---|
| FS | FixtureStore.java | 470 / 21309 | `80a07de5…7d13a1a` |
| MA | MainActivity.java | 249 / 10933 | `d4d10485…870af98fb` |
| MF | AndroidManifest.xml | 31 / 1304 | `fb62707d…e1205ef9f` |
| XR | lab_data_extraction_rules.xml | 25 / 1050 | `b853a8d2…e49fb123b` |
| RM | README.md | 103 / 7135 | `aa187aa6…e7e3418` |

Límites de esta verificación:

- Prueba la consistencia interna del paquete, no que esos blobs estén en el commit o árbol citados: no consulté el repositorio.
- La sección D ya estaba en mi contexto al leer el adjunto; no pude aislarla para formar antes el juicio.
- Parte del contrato procede de una auditoría atribuida a Claude, así que la independencia respecto de ese linaje de diseño no es total.

Las líneas citadas son del archivo fuente.

## 3. Propiedades confirmadas por fuente

| ID | Afirmación | Fuente |
|---|---|---|
| G1 | El child se crea en un solo punto, el sembrado explícito. Observar no lo crea. | FS 166; 241-255 |
| G2 | Un child preexistente vacío, o un evento sin seed, detienen. No hay chmod, borrado, reparación ni reintento. | FS 163, 264-265, 421-425 |
| G3 | El child exige directorio, UID propio y modo exacto 0700. Los registros: regular, UID propio, 0600, un enlace. | FS 323-326, 345-349 |
| G4 | El padre rechaza tipo o UID distinto, bits fuera de 0771 (incluidos setuid, setgid y sticky) y group-write con GID ajeno. | FS 297-306 |
| G5 | `advancePermit` empieza nulo, tiene una única asignación no nula (tras sembrar y releer) y dos anulaciones (antes de avanzar y al detener). | FS 45, 180, 198, 429 |
| G6 | El permiso se consume antes de cualquier E/S del avance, bajo el mismo monitor. Un proceso nuevo no lo reconstruye. | FS 195-204 |
| G7 | Borrar el evento y reiniciar el proceso deja LAB_SEEDED solo observable. Esto cierra, en fuente, el contraejemplo descrito en D. | FS 45, 200; MA 208-211 |
| G8 | Lanzamiento, resume e intent solo observan. Sembrar y avanzar requieren clic y confirmación. | MA 83-112, 118-130, 151-160 |
| G9 | El marcador no forma parte de `Observation` ni de la UI. | FS 271-279; MA 186-199 |

## 4. Defectos confirmados

Ninguno contra R1 o R2.

## 5. Límites confirmados en fuente (no rompen R1/R2)

| ID | Comportamiento y contraejemplo mínimo | Predicado afectado | ¿Bloquea? |
|---|---|---|---|
| L1 | El STOP vive solo en memoria. Si el evento queda completo y `fsync` falla, el proceso actual queda LAB_INVALID, pero uno nuevo muestra LAB_APPLIED normal (FS 412, 428-437; MA 212-214). | Interpretación de P0-06/08 | No bloquea la fuente. O0 debe conservar el STOP y no contar ese readback como positivo. |
| L2 | Un relanzamiento ordinario puede reutilizar el proceso, con singleton y permiso vivos (FS 51-54). La UI no muestra identidad de proceso. | P0-08 | Condiciona el ensayo: hay que registrar desde fuera si el proceso cambió. |
| L3 | Perdido todo el child y reiniciado el proceso, aparece LAB_EMPTY y se puede sembrar y obtener un permiso nuevo (FS 247-254). RM 57-61 lo declara. | Continuidad de ventana | Fuera de T0 salvo que T0 pueda borrar. O0 debe detener. |
| L4 | `st_mtime` y `st_ctime` tienen resolución de segundos: una reescritura del mismo tamaño en el mismo segundo puede pasar `sameStamp` (FS 356-359). | Detección durante la lectura | No; requiere escritura con el UID de A0, fuera de T0. |
| L5 | Se comprueba el último componente de la ruta, no se abre relativo a un descriptor de directorio. Queda ventana entre comprobación y uso (FS 209-214, 363-367). | Alias y sustitución | No dentro de T0; mismo requisito que L4. |
| L6 | Archivos adicionales dentro del child no se detectan: solo se leen dos nombres (FS 258-259). | Alcance del readback | No; A0 no inventaría el directorio. |

## 6. Riesgos condicionales

| ID | Premisa exacta y efecto | Fuente | Estado |
|---|---|---|---|
| C1 | Si HyperOS entrega un padre o child con modo o GID distinto, el prototipo detiene. Si ocurre tras `mkdir`, el child queda y el STOP se repite. Es incompatibilidad, no violación de aislamiento. | FS 166-170, 297-306, 323-326 | CONDITIONAL; bloquearía P0-02 |
| C2 | Si un segundo clic ya encolado se entrega antes del aviso asíncrono de cierre del diálogo, `operation.run()` se repite. El segundo avance no encuentra permiso y detiene; un segundo sembrado detiene y anula el permiso. No duplica efectos. | MA 154-158; FS 144-146, 198-200 | PLAUSIBLE; falla cerrado |
| C3 | Si existen dos Activities reanudadas, una vista obsoleta puede provocar STOP y perder el permiso. Requiere acción del operador en la vista vieja. | MA 84-95; FS 143-146; MF 23, 18 | PLAUSIBLE; disponibilidad |
| C4 | Los filtros de toques tapados no cubren accesibilidad, instrumentación ni entrada privilegiada. Solo afecta si el actor tiene capacidades añadidas. | MA 239-244 | Fuera de T0; H0 debe inventariarlas |

## 7. Superficie y construcción

- **Superficie fuente:** concuerda con §15.3. Una Activity exportada MAIN/LAUNCHER, sin permisos, `sharedUserId`, servicios, receivers ni providers (MF 8-29). Backup deshabilitado y exclusiones en ambos modos (MF 11-13; XR 3-24).
- **Preparación de build, pendiente:** MF no declara `versionCode` ni `versionName`, y §20.4 exige versión explícita. Deben fijarse en el enlace de recursos o en el manifiesto.
- **Ruta CLI:** compatible en principio con estas entradas (Java de plataforma, un XML, sin dependencias). Falta comprobar el tratamiento de las lambdas con `javac` contra los stubs y D8. No revisé versiones ni compilé.
- **APK e instalación:** manifiesto empaquetado, DEX, entradas ZIP, firma, UID y modos reales: UNKNOWN.

## 8. UNKNOWN y lo que exige evidencia en Android

| Cuestión | La fuente demuestra | Solo se puede acreditar experimentalmente |
|---|---|---|
| Recinto | Modos que se piden y se comprueban | DAC, SELinux, grupos y UID efectivos frente a T0 |
| Un intento | Flujo de control en un proceso | Comportamiento de ciclo de vida, clics y errores de E/S |
| Persistencia | Creación exclusiva, `fsync` de archivo, readback | Caídas y corte de energía (sin `fsync` de directorio) |
| Superficie | Manifiesto fuente | Manifiesto empaquetado e instalado, conducta del fabricante |

## 9. R3 y calibración

A0 puede acreditar qué tupla lee de su persistencia. No puede acreditar que T0 intentó algo, con qué actor, sobre qué objeto ni con qué resultado.

| Caso | Con solo A0 | Falta |
|---|---|---|
| P0-03 | Nada sobre lectura: el estado intacto no la descarta | Recibo independiente del intento y la negación |
| P0-04 / P0-07 | "Sin cambio observado" | Intento real enlazado al objeto |
| P0-05 | Estado sin cambio tras lanzar | Origen, recepción y rechazo del IPC |

El SHA-256 del seed sirve como compromiso: con `run` y `fixture` públicos, O0 puede comprobar un marcador completo presentado como obtenido (FS 155-157). No permite evaluar lecturas parciales.

No propongo un observador para el POCO: ninguno está demostrado y su factibilidad sigue UNKNOWN. En I/A/P/O/C/W, nada está cubierto por este código. Los controles C1…C6 siguen NOT-RUN, y C3 es el que más discrimina.

## 10. Recomendación prioritaria

**Antes de gastar en build, redactar y adjudicar en papel una ficha de un solo observador candidato contra el control O0-C3.**

El corte se cumple si la ficha identifica, con fuente para cada punto:

1. El recurso de laboratorio disponible.
2. Cómo registra el UID y proceso reales del actor.
3. Cómo liga la operación a la ruta u objeto resuelto.
4. Cómo registra el resultado real del sistema, no el de la herramienta.
5. Su independencia de T0 y cómo detecta pérdida de eventos.

Si algún punto no puede sostenerse, R3 sigue BLOCKING y no hay base para preparar el build con fines de P0-03/04/05/07. La ficha no autoriza ejecución ni cambia gates.
