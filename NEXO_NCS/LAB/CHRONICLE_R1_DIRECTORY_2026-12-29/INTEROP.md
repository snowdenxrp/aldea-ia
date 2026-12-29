# Chronicle · cambio de versión con el almacén en reposo

29 de diciembre de 2026 · [Resultado del POCO](TERMUX_RESULT_2026-12-29.md) · [Ensayo de interoperabilidad](interop.mjs) · [ext4](interop.json) · [tmpfs](interop-tmpfs.json)

**Recomendación para la próxima candidata.** Llevar la propuesta por directorios a una rama de producto aislada para validación cuando se autorice ese paso. Planear el cambio de versión con todos los escritores detenidos y sin bloqueos pendientes. Una actualización gradual con escritores antiguos y nuevos activos queda fuera del uso admitido.

## Qué comprobamos

El JSON persistente de Chronicle mantiene la versión 1. El tipo de la ruta transitoria `<archivo>.lock/owner.json` cambia. [RC4](https://github.com/snowdenxrp/aldea-ia/blob/bbba1b2d7b24188a9f0801b7e9597e2c4d9ce5f5/src/nexo/core/chronicle-store.mjs) escribe un archivo regular. La [versión de enlace](https://github.com/snowdenxrp/aldea-ia/blob/128828afad2d93bd973413d0a54975f46ebe19f3/src/nexo/core/chronicle-store.mjs) publica un archivo regular desde un temporal. La [propuesta](lab-only.diff) reserva un directorio y coloca dentro un marcador vacío con la identidad completa.

En Linux x64 con Node v24.24.0 se pausó a un escritor cooperativo en un punto determinado y se llamó a `initialize` y `append` desde otra versión, en el mismo proceso. Se usaron exclusivamente directorios temporales con datos sintéticos. Se compararon nombres, tipo de entrada, dispositivo, inodo, número de enlaces y contenido de archivos antes y después de cada intento. Al reanudar al titular se comprobó la escritura y la retirada de su bloqueo. Se cambió de versión solo después de observar que el documento era la única entrada de la carpeta.

| Titular y punto de pausa | Versión que intenta entrar | Escenarios por medio | Resultado de los intentos |
|---|---|---:|---|
| RC4 o enlace, propietario regular ya publicado y sin temporal | Directorios | 2 | Ambas operaciones devolvieron bloqueo por vencimiento del plazo de 200 ms. |
| Enlace, solo temporal o temporal más nombre definitivo | Directorios | 2 | Estado desconocido. La inicialización respondió bloqueada y el append rechazó la promesa. |
| Directorios, reserva vacía o marcador completo | RC4 o enlace | 4 | Estado desconocido. La inicialización respondió bloqueada y el append rechazó la promesa. |

Los resultados coincidieron en ext4 y tmpfs. En cada medio, **16 intentos con el bloqueo activo** conservaron la instantánea observada. Hubo cuatro respuestas por plazo vencido, seis bloqueos por estado desconocido y seis promesas rechazadas por estado desconocido. Un rechazo debe detener el flujo. No equivale a un resultado de escritura.

En los ocho escenarios por medio, una vez liberado el bloqueo, la segunda versión reconoció la primera entrada como ya presente sin alterar los bytes. Aceptó una clave distinta y ambas versiones leyeron exactamente las dos entradas en la revisión 2. La limpieza final se verificó en los dos medios.

Estos resultados respaldan el intercambio secuencial de documentos en las condiciones ensayadas. Las pausas se controlaron por la interfaz de archivos de la prueba. No cubren todas las intercalaciones entre procesos, la pérdida de energía ni una migración real en Android. El recibo del POCO cubre solo la propuesta por directorios. La versión de enlace conserva su STOP en ese dispositivo.

## Lectores y preparación

Se comprobaron los blobs de los 162 archivos bajo `src/`, `scripts/` y `tests/nexo/` en la referencia de enlace. Siete contienen el literal `owner.json`. Tres corresponden a Chronicle o sus pruebas, incluido el ensayo de espera en `chronicle-runtime.test.mjs`. Las otras cuatro rutas corresponden a continuidad y al estado de simulación con sus respectivos ensayos. Sus protocolos permanecen intactos. Este inventario literal no descarta rutas construidas dinámicamente ni herramientas externas.

En una carpeta temporal se comprobó, aplicó y revirtió [lab-only.diff](lab-only.diff) sobre copias de los dos archivos de la referencia de enlace. Las copias resultantes coincidieron byte por byte con el paquete del POCO y la reversión recuperó los originales. El [manifiesto](manifest.json) identifica los cuatro blobs. Este ejercicio de fuentes no revierte datos o bloqueos.

## Condiciones de avance

1. Para una futura rama aislada, partir de `128828afad2d93bd973413d0a54975f46ebe19f3` y cotejar los dos archivos de la propuesta. Mantener la evidencia de laboratorio fuera del producto. Conservar los ensayos de colisión, identidad incierta y liberación fallida.
2. Antes de cambiar una instalación, detener coordinadamente los escritores y revisar documentos, bloqueos y restos temporales. Ante cualquier resto o incertidumbre, detener el cambio y preservar la evidencia. No reparar, convertir ni borrar un bloqueo automáticamente. La ausencia de un bloqueo de Chronicle no habilita efectos protegidos.
3. Revalidar sobre el SHA candidato sus pruebas de contrato, límites D14 y CI D16. Si cambia la fuente probada o el entorno, revisar qué evidencia física hace falta. Evitar repetir el paquete ya recibido por defecto.
4. Mantener B2/B3 y la recuperación de continuidad como decisiones separadas. La representación transitoria de Chronicle no autoriza readmisión ni cambios de controles.

## Reproducción del laboratorio

Usar una copia de esta carpeta en ext4, Linux con tmpfs en /dev/shm y las variables RC4_STORE y LINK_STORE apuntando a los archivos `src/nexo/core/chronicle-store.mjs` de las dos referencias fijadas arriba. El programa verifica los blobs de entrada, la huella del kit y las dependencias antes de importar las copias temporales. La salida es JSON y no contiene rutas privadas ni identificadores de los propietarios.

```bash
TMPDIR="$PWD" node interop.mjs "$RC4_STORE" "$LINK_STORE"
TMPDIR=/dev/shm node interop.mjs "$RC4_STORE" "$LINK_STORE"
```

**M0 INCOMPLETE · authorization NOT_EVALUATED · protected effects STOP · UNKNOWN-STOP.** Sin promoción de candidata.
