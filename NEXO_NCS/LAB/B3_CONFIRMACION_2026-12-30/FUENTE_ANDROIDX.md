# Orden de escritura y liberación en una revisión identificada

Cotejo estático de la ruta multiproceso por archivo de AndroidX. El objeto de revisión es [androidx/androidx en bc67a4cd2cf47d329d931d0d15aebfe84bd0fa88](https://github.com/androidx/androidx/commit/bc67a4cd2cf47d329d931d0d15aebfe84bd0fa88). Las referencias a líneas están fijadas al commit. Ninguna dependencia fue descargada para ejecución, compilada o instalada.

La [publicación de DataStore 1.2.1](https://developer.android.com/jetpack/androidx/releases/datastore#1.2.1) remite a un [intervalo de cambios de Android](https://android.googlesource.com/platform/frameworks/support/+log/9c556fd714d249b153cbe3ddce61e9eb43f77ffc..03aea68c431abd3fa436e9f8fa9b9cda12f18334). No fue posible recuperar los archivos de ese extremo por las fuentes consultadas. Se fijó por separado la revisión pública indicada al principio de este informe, tomada de androidx-main. Su correspondencia con 1.2.1, con un binario instalado o con Nexo es UNKNOWN.

| Archivo en el commit estudiado | Blob Git |
|---|---|
| MultiProcessDataStoreFactory.android.kt | f3aae36ffdc7b295360cd28aef4e149c8582dd4f |
| DataStoreImpl.kt | 08db4f05f9e2636a5427cc9b708948de83a79f82 |
| FileStorage.kt | 59a3d2d26ee9f4c608ea55ed9bbf04157abd10b4 |
| MultiProcessCoordinator.android.kt | 31637a67180dbb470331dbd4aa5d9ee24023022c |

## Secuencia observada en fuente

Para la sobrecarga por archivo y un cambio real de valor en una instancia inicializada, sin migraciones ni reparación del contenido, la secuencia relevante es la siguiente.

1. [Fábrica L94–114](https://github.com/androidx/androidx/blob/bc67a4cd2cf47d329d931d0d15aebfe84bd0fa88/datastore/datastore-core/src/androidMain/kotlin/androidx/datastore/core/MultiProcessDataStoreFactory.android.kt#L94-L114). Elige FileStorage y MultiProcessCoordinator para la ruta examinada. No se generaliza a otros proveedores de Storage.
2. [Coordinador L42–52](https://github.com/androidx/androidx/blob/bc67a4cd2cf47d329d931d0d15aebfe84bd0fa88/datastore/datastore-core/src/androidMain/kotlin/androidx/datastore/core/MultiProcessCoordinator.android.kt#L42-L52) y [transformación L424–456](https://github.com/androidx/androidx/blob/bc67a4cd2cf47d329d931d0d15aebfe84bd0fa88/datastore/datastore-core/src/commonMain/kotlin/androidx/datastore/core/DataStoreImpl.kt#L424-L456). Se toma el bloqueo interno. Dentro del bloque se obtiene el valor actual, se transforma y sólo se escribe si hay diferencia. Una transformación sin cambio no prueba una toma de turno.
3. [Actualización L459–476](https://github.com/androidx/androidx/blob/bc67a4cd2cf47d329d931d0d15aebfe84bd0fa88/datastore/datastore-core/src/commonMain/kotlin/androidx/datastore/core/DataStoreImpl.kt#L459-L476). El contador interno se incrementa antes de la escritura. Su valor aislado no certifica que se haya publicado la nueva decisión de Nexo.
4. [Transferencia L199–209](https://github.com/androidx/androidx/blob/bc67a4cd2cf47d329d931d0d15aebfe84bd0fa88/datastore/datastore-core/src/jvmAndAndroidMain/kotlin/androidx/datastore/core/FileStorage.kt#L199-L209) y [ámbito de escritura L105–124](https://github.com/androidx/androidx/blob/bc67a4cd2cf47d329d931d0d15aebfe84bd0fa88/datastore/datastore-core/src/jvmAndAndroidMain/kotlin/androidx/datastore/core/FileStorage.kt#L105-L124). La ruta serializa en un archivo temporal y sincroniza su descriptor. Al terminar el bloque, si el temporal existe, solicita su movimiento al destino. El contrato de [FileDescriptor.sync](https://developer.android.com/reference/java/io/FileDescriptor#sync()) corresponde al descriptor. No se deriva de esta llamada previa la persistencia de la modificación posterior del directorio. La capacidad de W debe incluir temporal y versión anterior.
5. [Salida del coordinador L45–53](https://github.com/androidx/androidx/blob/bc67a4cd2cf47d329d931d0d15aebfe84bd0fa88/datastore/datastore-core/src/androidMain/kotlin/androidx/datastore/core/MultiProcessCoordinator.android.kt#L45-L53). Al salir del bloque se invoca la liberación del FileLock dentro de finally. El contrato Android de [FileLock.release](https://developer.android.com/reference/java/nio/channels/FileLock#release()) admite IOException. La llamada ocurre después del movimiento en la ruta normal estudiada.
6. [Entrega del resultado L275–309](https://github.com/androidx/androidx/blob/bc67a4cd2cf47d329d931d0d15aebfe84bd0fa88/datastore/datastore-core/src/commonMain/kotlin/androidx/datastore/core/DataStoreImpl.kt#L275-L309). La finalización de la actualización se construye con el resultado de esa ejecución. El hecho de encontrar el valor en el archivo no equivale a disponer del acuse de salida del coordinador.

## Adjudicación para W3

**Hecho documental.** El movimiento del candidato a su destino precede a la llamada de liberación. Por causalidad, el contenido producido antes de esa llamada no puede por sí solo atestiguar que la llamada posterior retornó con éxito.

**Límite de la inferencia.** El orden no demuestra que otro proceso pueda entrar mientras continúa la exclusión, que una excepción deje datos corruptos, que el archivo sobreviva a un tipo concreto de caída ni que el comportamiento ocurra en el equipo. Se desconoce si una semántica adicional del entorno impediría toda admisión posterior dudosa. No se imputa un defecto a la biblioteca.

**Decisión.** Descartar como acreditación completa de B3 la regla «leer el valor terminal persistido por esta ruta equivale a que la última liberación fue confirmada». Si ese FileLock forma parte del perímetro de liberación exigido, falta una prueba de su resultado o de bloqueo duradero de sucesores ante duda. Si se propone excluirlo por ser interno, se necesita una justificación expresa de que su fallo no deja trabajo con capacidad de actuar, residuos ambiguos ni una liberación relevante sin resolver. No se concede esa excepción aquí.

**Criterio para la siguiente revisión.** Identificar, en un único destino, la última acción falible de liberación relevante y el hecho que consulta el siguiente titular. Si el hecho se produce antes, exigir que el destino haga inseparables sus resultados o que cualquier incertidumbre impida el relevo entre procesos. Si se propone añadir otro registro con el mismo orden, se repite la brecha. Esta decisión permite detener esa variante sin construir un APK.
