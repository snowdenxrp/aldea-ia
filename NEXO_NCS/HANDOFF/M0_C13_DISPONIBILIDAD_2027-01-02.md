# M0 · C13 y disponibilidad de parejas retenidas · 2 de enero de 2027

Base a71fba163efe38877e4925a6e681c79423ad2db4, rama ncs-m0-external-review-continuity-2026-12-30. El último expediente disponible de Dot preparó V0. El delta anterior registró las diferencias y la retención. Esta ronda estudia la corrección y el siguiente intento sobre copias de esos estados. El ZIP anterior 9cea63a386580a5b04b1abe7251c7a7f04194fd7ba1e5e023597a05892318213 se comprobó contra 893 hashes. Se reutilizaron sus recibos base sin repetir la campaña.

## Corrección experimental

Se cotejó HANDOFF/M0_C13_R3_TRANSPORT_ADJUDICATION_2026-12-30.md bajo NEXO_NCS, blob e173cc0cfe0ae94fd29b518c627960df27e9d151. La regla documental conserva la falta de dato. Se aplicó por consistencia a terminalOutcomeRecorded, campo adicional a los cinco hechos de transporte. La CLI ahora lo proyecta mediante el mismo lector de propiedades propias que acepta booleanos y UNKNOWN. Se retiró el valor false por defecto. Solo cambió scripts/nexo-chronicle-session.mjs en la copia privada de 41 archivos. No se cambió el contrato. La identidad nueva es f1a315d52b651bdd95d3f352ba05bb82133b04902d35e67825772d1b7ba8c4eb y la de origen bfcdb61b0af1bcc373456eb1fdaad5c28abac9f89b3ce8f8f35158566ea88534. Los dos archivos de configuración por ejecución se conservan por separado.

Sobre cinco entradas archivadas, CLI directa y lanzador padre se cotejaron con los recibos API anteriores. Cuatro de diez salidas corrigieron exclusivamente la presencia indebida de false en cleanup y fresh-4. Las otras seis preservaron la respuesta JSON completa, incluidos false explícito en admitted-3 y true en applied-2 y lineage-2. Se conserva la distinción de linaje. No se ensayó terminalOutcomeRecorded con valor UNKNOWN ni se acredita compatibilidad de consumidores externos.

## Disponibilidad

Se copiaron siete estados finales del ensayo API anterior con el marcador vacío y, para cleanup, el bloqueo adicional de Continuity. Cada copia se probó por API, CLI directa y padre con un turno ficticio nuevo. Las 21 invocaciones devolvieron LAB_PAIR_HELD sin despacho. Los bytes y el inventario de directorios permanecieron idénticos. El observador JS solo registró mkdir en la categoría other. No acredita O0. Son copias en rutas nuevas, sin continuidad de procesos ni prueba física de reinicio.

- admitted-3 conserva 3 revisiones de las 4 de la trayectoria observada. applied-1 y lineage-1 conservan 1 de 2.
- absent-0 y settled-0 tienen cero para una transición observada que requiere una revisión. absent-1 ya registró reconciliación sin entrada y agotó el contador. Resultado pendiente.
- cleanup conserva una misión admitida y un bloqueo adicional tras error de limpieza. La admisión no concede permiso de repetición.

Ninguna de estas siete parejas acredita readmisión automática. Para volver a evaluar disponibilidad se requiere evidencia de liberación y titularidad, estado persistido y obligación pendiente reconciliados, capacidad suficiente para el recorrido aplicable y readmisión conforme a P05/O6. No hay restauración acreditada. No se retiraron marcadores ni se ampliaron contadores. Se preserva STOP.

## Custodia

El ZIP contiene la variante desconectada, diff, instrumentos y matriz verified.json. Tras extraer en una carpeta vacía se puede comparar la salida de python verify.py con verified.json sin ejecutar Nexo. prepare.py depende del ZIP anterior en la carpeta superior. test.py registra pruebas sintéticas en Linux con Node 24.24.0. Se conservan comandos, entorno, estados, recibos, stderr y códigos de salida. Los directorios temporales originales ya no existen. El manifiesto exterior cubre los archivos salvo sí mismo.

M0 INCOMPLETE · V0 despliegue UNKNOWN / NO FREEZE · D16 NOT-RUN · Authorization NOT_EVALUATED · Protected effects STOP. Sin cambio de producto, gates, STATUS o dispositivo. No se transfieren garantías de identidad, Android, presupuesto agregado ni autoridad.

## Relectura
NEXO_M0_C13_DISPONIBILIDAD_20270102.zip · 429237 bytes · Library libfile_231541be7ee48191a59292f1cf4a0c2c
SHA-256 19ef08c68167dcd78e1e132d95bb7f4292fc0cd223023dff41190185495cfad7
Relectura idéntica, CRC y 470/470 archivos verificados. Matriz reproducida sobre una extracción limpia sin nuevas invocaciones.
