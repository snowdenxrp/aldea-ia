# D14-OP — Dimensionamiento y reserva del ciclo completo (laboratorio)

Fecha de trabajo: 2026-12-29. Propietario: Kevin Omar Temix Morales.
Candidata intacta: `fe515d7a4fddf26ed5465218a50c42958e81cab8`.
Predecesor de evidencia: `788c37f9ff6a4b9dea7dcc8ef6b95ae3320bbab7` (FOLLOWUP).
Rama de publicación: `ncs-m0-b2-b3-admission-lab-2026-12-29`. Sin cambios de producto, gates, contratos, workflows, RC4, RC5 o main.

## 1. Pregunta resuelta y alcance

La misión FOLLOWUP ya demostró que admitir + PREPARED no es suficiente: un append sintético pudo quedar registrado en Chronicle y no cupo el registro posterior de Continuity. Se reutiliza esa evidencia; no se repiten los cuatro casos. En esta misión se calcula la envolvente de escritura de la ruta exitosa, se contrastan las formas completas de sus registros y se estudia una contabilidad compartida idealizada. No se elige implementación ni se prueba una autoridad durable.

La fórmula cubre exclusivamente la misión fresca de un solo paso construida por runNexoChronicleAppend con su configuración nativa, su linaje exitoso y su resultado terminal aplicado, sin registros preexistentes para esa identidad. No cubre arbitrariamente otras misiones/acciones/adaptadores ni todos los resultados de error. Las escrituras de recuperación por observación pueden omitir linaje; no se exige fabricar ese linaje si la evidencia no existe.

Fuente exacta (blobs Git de candidata, comprobados en copia local de 248 archivos):
- application/chronicle-append.mjs: f399fcf8cf572f051db33130d732d30f37253ca3
- core/continuity-operations.mjs: cc295e3bf9fe1c0c4ae7e0de172d0d22e8d9b3c5
- core/continuity-owner.mjs: 6d1fa37745ca57e5ab5093b9cdcabf1ff5495261
- core/owner-backed-runtime.mjs: a7a014489209273ce78d0103afa785728d4c467c
- shared/effect-adapter.mjs: fd9dbbb55a5be8fff389f5e9f645920967e10415
- adapters/chronicle-effect.mjs: 6daf742eb0048724557151a728bf807613a854e9
- adapters/chronicle-observation.mjs: 82c7531fcb143f38a5f121ffcc5b5ab44a9d419f
- core/resource-limits.mjs: e0aff457211a8e533f0ec102080d202b49c197a9
- core/contracts.mjs: 47a60aa0414e0282ade8e39b7544745678dfb135
- core/continuity-store-internal.mjs: 440870f546b2ce8e4c497b348945ca3b71253872
- core/chronicle-store.mjs: 38e08728d2ff8e14282b5d7f1c1d941281d5b883
- core/mission-admission-contract.mjs: d4ddd88c6c59827e944f8811d00e52cea336f0c1

## 2. Cota de éxito, en bytes canónicos

Definir E(s) como la longitud UTF-8 de JSON.stringify(s), sin sus dos comillas exteriores; incluye escapes reales, no sólo caracteres ni bytes de entrada. Sean m, s, x la identidad de misión, paso y contenido. Z = E(m)+E(s)+E(x). Se usa representación canónica de los documentos (JSON.stringify con indentación de 2 y LF), revisión futura de hasta 16 dígitos, los ISO timestamps de hasta 27 bytes (Date.toISOString) y "already_present" como variante de detalle exitoso más larga. Los dos últimos son conservadores; los cinco casos reales usan "committed". El aporte de una colección se calcula con la primera inserción (incluye su sangría de cierre), que no es menor que el aporte de inserciones posteriores.

- Continuity: **2846 + 7Z** bytes adicionales en la ruta exitosa, más a lo sumo 15 bytes de crecimiento del campo de revisión una sola vez por documento (el modelo parte de base normalizada con revisión de ancho máximo).
- Chronicle: **62 + Z** bytes adicionales, más el mismo tratamiento separado del ancho de revisión de SU documento.
- Revisiones: cinco nuevas de Continuity (admisión, preparado, linaje, observación, intento terminal) y una de Chronicle. Comprobar aritméticamente la distancia a MAX_SAFE_INTEGER sin exceder rango.
- Colecciones: +1 misión, +1 journal, +1 ejecución, +1 intento, +0 doNotRepeat, +1 entrada Chronicle.
- En el éxito, las siete copias de x se distribuyen 1 misión + 2 journal asentado + 3 ejecución/resultado + 1 intento. Contando las copias incluidas dentro de la clave compuesta hay también siete de cada identificador. La clave usa los identificadores exactos y separador ":"; no introduce otro crecimiento variable.
- Una observación conocida de ausencia tiene otro formato de registro, y para entradas cortas puede ser más grande que el asentamiento aplicado. Para una envolvente conservadora en las formas conocidas, usar A + max(S_aplicado,S_ausencia) + L_exitoso + O_exitoso; mantener journal y resultado de ausencia semánticamente distintos, nunca convertirlo en completed ni readmisión. Tras PREPARED, la diferencia pendiente de bytes en esa envolvente es max(S_aplicado,S_ausencia) - P + L_exitoso + O_exitoso. Los componentes exactos por caso están en results.json.

La cota para identidad/contenido conocidos puede ser mucho menor que una reserva por los máximos de entrada. El extremo de los tres strings con 262144 bytes cada uno, todos con escape de 6 bytes por byte de entrada, produce una proyección C de 33032990 bytes adicionales, mayor que 16 MiB incluso partiendo de vacío. El guard de entrada de misión aislado acepta esa forma; no se ejecutó una operación con esos tres máximos. Es una proyección de tamaño del formato, no evidencia de ejecución, alcanzabilidad ni pérdida. La reserva debe calcularse sobre los datos efectivos ya validados, no usar una constante para toda entrada.

**Medir la base canónica, no sólo stat().size:** un documento previo de JSON compacto puede serializar al siguiente estado con más bytes. El guard usa la representación canónica. No contar dos veces la revisión; normalizar el ancho máximo una vez o presupuestar su crecimiento global.

## 3. Evidencia nueva

budget.mjs ejecutó cinco operaciones ordinarias distintas mediante la API real. Sembró documentos sintéticos válidos vacíos con revisiones altas, a cinco mutaciones por operación de Continuity y una de Chronicle al máximo seguro. Cada paso verificó preservación de todos los registros anteriores, forma exacta de los cuatro registros nuevos (normalizando únicamente los campos de tiempo y los campos de revisión conocidos, y el detalle de éxito más largo), bytes canónicos, medición del producto, conteos, revisión esperada y recibos. Sin inyección de fallo, sin pruebas nuevas de concurrencia real, sin reintentos. La última operación dejó ambas revisiones en MAX_SAFE_INTEGER; se verificó su incremento y no se ensayó una operación posterior. Se trata de una semilla sintética, no una prueba del origen o legitimidad de una revisión real.

| Caso | C real (incremento) | C cota éxito | J real | J cota |
|---|---:|---:|---:|---:|
| Texto simple | 3127 | 3154 | 106 | 106 |
| Unicode | 3041 | 3084 | 94 | 96 |
| Escapes | 3146 | 3189 | 109 | 111 |
| Identidades largas | 60238 | 60281 | 8265 | 8267 |
| Contenido de 256 KiB, expansión JSON | 11012886 | 11012929 | 1572929 | 1572931 |

Linux x64, Node v24.24.0; exit 0, stderr vacío, cleanup OK. 248/248 archivos de fuente de la copia coincidieron con manifiesto de candidata antes y después (manifiesto previo: FOLLOWUP/expected.json). Las cinco operaciones reportaron authorization NOT_EVALUATED y redispatchAuthorized false; efectos protegidos no ejecutados. No se ejecutó CI ni Android en esta misión.

## 4. Dimensiones adicionales del guard y fallo restante

structure.mjs calcula un presupuesto adicional por forma de registro JSON persistida, no por identidad compartida de objetos internos. La suma de éxito es 21 objetos/arrays y 1102 + 7*(bytes UTF-8 crudos de m+s+x) de valores/llaves string. Comparar ambas envolturas validadas por assertContractInput (snapshot y proyección de memoria). Bases respectivas: 6 objetos/arrays y 96 bytes, 7 objetos/arrays y 61 bytes antes de los registros; medir toda la base real con todas las colecciones. Las cifras son conservadoras por ocurrencia en el JSON, incluso si el guard deduplica objetos compartidos en memoria. El guard de contratos tiene 100000 objetos/arrays, 16 MiB por string, 17 MiB agregados; además, hay límites de profundidad, guard por misión y límites de recursos del store. Para ausencia conocida, usar 21 objetos/arrays y el máximo de las dos formas medidas (su raw fijo es 32 bytes mayor, pero no duplica el contenido). No se ensayaron esos límites estructurales en ejecución real. La contabilidad de bytes/index/revisión no basta por sí sola para todo D14. Tampoco demuestra RAM, ENOSPC, I/O, capacidad física para temporales/locks ni el plazo de bloqueo.

El adaptador compartido puede devolver una descripción de excepción mediante String(error?.message??error), que el owner recibe como parte del resultado de linaje. El flujo no le aplica un límite explícito de tamaño útil para una reserva antes de la ejecución. También hay metadatos de error de store/lockRelease y variantes no exitosas. El guard genérico de contrato puede rechazar después; eso no garantiza capacidad para persistir la evidencia. No hay evidencia en esta misión de una excepción externa de tamaño arbitrario en R1; es una brecha en la demostración del presupuesto, no un nuevo fallo de ejecución demostrado. La cota de éxito NO es cota de todos los resultados. Hace falta una envolvente explícita, validada y acotada de los estados persistibles del adaptador nativo, incluyendo el tratamiento cerrado de diagnóstico demasiado grande sin alterar incertidumbre ni causación. No utilizar pérdida o truncación silenciosa como evidencia de éxito.

## 5. Contabilidad concurrente propuesta (no implementación)

Para cada dimensión d, U_d (uso canónico confirmado) + suma de los créditos pendientes R_i,d <= L_d. Una nueva identidad requiere presupuesto suficiente de TODAS las dimensiones para el ciclo completo; su admisión debe convertir el coste inicial en uso y dejar el resto como crédito en la misma decisión atómica de la autoridad. Cada transición confirmada consume únicamente el crédito de su operación. No reutilizar bytes realmente persistidos; no soltar crédito por timeout, respuesta perdida, reinicio, error de API o ausencia no concluyente. Tras incertidumbre conservar la obligación y reconciliar evidencia persistida. Nunca re-despachar por disponer de crédito. Si falta capacidad para obligaciones históricas, detener nuevas admisiones y preservar recuperación, no borrar ni cambiar el significado de las obligaciones.

reservation-model.mjs enumera dos actores abstractos, seis transiciones secuenciales por actor, con admisión y uso del crédito atómicos por definición. Presupuesto de referencia: caso texto simple, envolvente de observaciones conocidas, resultado de linaje exitoso. Base ya medida a ancho máximo. Nueve dimensiones: bytes C/J, cinco conteos (misión/journal/ejecución/intento/entrada), dos revisiones. Casos: exactamente una operación, exactamente dos, y una unidad menos que dos en cada dimensión. 11 modelos, 179 estados visitados sumados por caso, 204 transiciones enumeradas; 120 oportunidades de admisión denegada; 170 oportunidades de conservación de crédito en STOP según la definición del modelo (no 170 ensayos de crash). Ninguna desigualdad violada. En los casos de dos presupuestos completos ambos actores alcanzan terminal; si falta una unidad en cualquier dimensión sólo uno puede completar y el otro no se admite. No se probó que el store real tenga esta transición atómica ni una recuperación durable. Tampoco se incluyeron aún las dimensiones de guard estructural o ramas de error en esa enumeración; la fórmula anterior indica cómo incorporarlas una vez cerrado el formato de recibos.

Una posible realización que evita duplicar inventario es derivar los créditos de las misiones y obligaciones durables y los hechos observados en los stores, sin liberar por lectura ambigua. Ello sólo es válido si una autoridad común garantiza exclusión/frescura/identidad para todas las mutaciones consumidoras, y si la reserva se vincula al momento efectivo de publicación; la pareja de estados debe ser conocida coherentemente o contabilizada de modo conservador. Los mutadores alternos deben participar en la misma disciplina. No basta una lectura previa independiente, un mutex dentro de un proceso, ni una variable en memoria. No se selecciona formato nuevo, mecanismo de autoridad, regla de readmisión, migración ni política de agotamiento de revisiones. B2/B3 y TH-01 B siguen siendo precedencias abiertas. La hipótesis idealizada NO solventa esas precedencias.

## 6. Handoff reducido para Astra (solo resolución residual)

Ya están entregados: contraejemplo FOLLOWUP, formas/bytes del camino exitoso, dimensiones y cota simbólica, observación de ausencia, contrato estructural y enumeración del modelo. No repetir las cinco mediciones ni la concurrencia previa para redescubrir el problema.

Decisión difícil para una misión nueva: determinar si existe un mecanismo **expresable y auditable** para garantizar crédito de recuperación duradero y común a todos los escritores dentro de las restricciones ratificadas de R1, junto con una envolvente finita de todos los resultados nativos que se deban conservar. Separar el problema de capacidad de la autoridad/frescura; no dar por demostrado lo segundo. Si falta una primitiva necesaria, concluir condicional/UNKNOWN y dejar la candidata cerrada para efectos protegidos. Cualquier eventual implementación requiere revisión del alcance y pruebas sintéticas específicas: exact-fit y one-short del presupuesto total, cada dimensión por separado, entradas escapadas, fases de pérdida de respuesta/reinicio, consumidores concurrentes, obligaciones antiguas sin reserva, reconciliación aun ante agotamiento de nueva admisión, recibo demasiado grande y revisiones próximas al máximo. La autoridad y el guard de estados no se modifican en esta entrega. D14 no cerrado, D16 global pendiente; M0 INCOMPLETE; authorization NOT_EVALUATED; protected effects STOP.

Reproducción del cálculo: desde copia verificada de la candidata, ejecutar budget.mjs con HOME y TMPDIR privados y vacíos y Node 24.24.0; después, reservation-model.mjs junto a results.json y structure.mjs. Todo bajo laboratorio sintético. Verificar los SHAs y no usar un store de Nexo real.
