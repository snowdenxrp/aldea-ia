# Dos registros de un solo uso por turno

## Alcance

Hipótesis de laboratorio para una única pareja ya provisionada. Un archivo privado de coordinación, de identidad estable y tamaño fijo, separado de X. MED sería su único publicador. El análisis presupone origen previamente acreditado, exclusión viva no desplazable, control de todos los accesos, vigencia y conservación de rangos ya confirmados ante una escritura posterior. Ninguna de esas premisas se deduce de la geometría. En particular, dos intervalos de bytes disjuntos pueden compartir una unidad física de fallo.

Se estudia un horizonte finito porque no se ha acreditado permiso para reciclar historial o eliminar residuos. Al agotarse, se detiene antes de HOLD. Quedan fuera alta, expansión, rotación, sustitución, recuperación, limpieza y migración. Mantener [P05-C y O6](FUENTES.md). Este criterio sacrifica disponibilidad y no establece la vida útil exigida por M0.

## 1. Geometría y límite exacto dentro del modelo

Sean B los bytes del rango asignado y bajo custodia, b la cabecera fija con origen y cierre inicial, h y a los máximos positivos de un HOLD y de un AVAILABLE terminal. Cada máximo incluye la codificación completa, longitudes, identificación de instancia y turno, vínculo a la operación y al cierre pertinente, integridad y relleno que se exijan. La evidencia referenciada tiene coste y custodia propios. No cabe omitirlos del presupuesto total. Los 494 bytes condicionales de [otra representación](../D14_MED_H1_2026-12-30/EVIDENCIA.md) no determinan b, h o a.

Para B ≥ b y generación inicial g₀ válida con máximo inclusivo gₘ, la capacidad estructural de turnos es

    N = min( piso((B − b) / (h + a)), gₘ − g₀ )

Todo se expresa en enteros exactos. Se exige poder representar offsets, longitudes, generación y extremos en la interfaz elegida, sin redondear hacia abajo un coste. Si falta una cota o la aritmética no es segura, la capacidad utilizable queda sin acreditar y la decisión es STOP. Si B < b ni siquiera cabe el origen. El máximo de generación de G no se toma de las revisiones C/J.

Para i desde 1 hasta N, el turno g₀+i tiene base p = b + (i−1)(h+a). HOLD ocupa [p,p+h) y su posible cierre [p+h,p+h+a). No hay índice mutable adicional en este modelo. La interpretación exige reconocer de manera inequívoca el origen, el prefijo completo y la cola sin usar. Las lecturas y su verificación tienen coste propio. Si se precisa índice, recibo externo, segunda copia, bit de confirmación o registro de incidente, cada uno requiere capacidad acreditada aparte o una nueva derivación. Un campo vacío no prueba que jamás hubo un intento.

**Derivación.** La pareja i termina en b+i(h+a) ≤ B y su generación no supera gₘ. Su extremo es la base de la siguiente. Por inducción, tras k cierres normales consecutivos el prefijo reservado mide b+k(h+a). Si k < N, seleccionar indivisiblemente el par siguiente bajo exclusión compromete h+a antes del primer cambio y deja exactamente N−k−1 pares completos posteriores dentro del horizonte. Tras HOLD queda intacto el intervalo a del mismo turno, incluso si k+1=N. Ningún otro actor ni X puede cargar allí bajo las premisas. Un cierre normal ocupa exclusivamente ese intervalo. La primera incertidumbre corta la sucesión y retiene el par, aunque parezca vacío. Con k=N, un turno adicional excedería el rango o la generación. La fórmula es exacta para pares de tamaño fijo sin reutilización. Es sólo una cota superior de turnos efectivamente admisibles.

| Frontera con generación suficiente | Decisión estructural |
|---|---|
| Quedan h+a−1 bytes, aunque quepa HOLD | Rechazar sin escribir HOLD. |
| Quedan h+a bytes y un único incremento disponible | Cabe el par final. El cierre usa la misma generación y una fase distinta. No hay incremento posterior disponible. |
| Quedan bytes para más pares y ningún incremento | Rechazar. Sin vuelta a cero ni préstamo de revisiones. |
| HOLD vigente y se agota el espacio ajeno al rango | El intervalo terminal sigue apartado bajo las premisas. Su confirmación física sigue UNKNOWN. |

Los dos registros son publicaciones lógicas propuestas. No son una cota de llamadas, escrituras físicas o transacciones auxiliares. Sólo se considera un intento por fase, sin reintento automático. El diseño no presupone que la cancelación o el rechazo de negocio autoricen publicar AVAILABLE. Si falta autoridad de cierre, se retiene el turno. Una consulta que consuma un turno también consume su pareja, aunque X quede intacto.

## 2. Separar capacidad de bytes y capacidad de confirmar

La vía candidata presupone que la provisión anterior pudo asignar el intervalo completo sobre el objeto correcto, por ejemplo mediante la semántica de Android Os.posix_fallocate. No se propone ejecutarla al admitir. Ver [alcance documental de las API](FUENTES.md).

Para el almacenamiento compartido hay dos obligaciones simultáneas.

1. Acreditar que el intervalo asignado sigue siendo escribible bajo la garantía aplicable, sin truncado, sustitución o pérdida de custodia. Mantener exclusión sobre cada publicación. La reserva del archivo no confiere autoridad al llamador.
2. Para cada recurso adicional r y cada corte t, acotar el pico adicional Dᵣ(t) de control pendiente y demostrar que no supera la capacidad mínima garantizada Pᵣ(t) que queda tras competidores. Contar sólo lo que la primera garantía no cubra. Incluir asignaciones internas, metadatos, sincronización, trabajo pendiente, evidencia obligatoria y retención. Separar bloques físicos, plazas y bytes lógicos. Si el medio ofrece directamente una garantía de operación completa, precisar qué fases, fallos y condiciones cubre.

**Por qué la primera obligación no implica la segunda.** Un modelo con el rango entero asignado puede necesitar una unidad auxiliar al confirmar el cierre. Si X puede consumir la última unidad del fondo común, queda P=0 frente a D=1 sin violar el presupuesto de bytes del archivo. Es un contraejemplo lógico a la inferencia. No afirma que F2FS necesite exactamente esa unidad. Una lectura anterior de espacio libre tampoco excluye ese estado. La capacidad adicional debe ser independiente o quedar protegida frente al máximo uso competidor desde antes de HOLD. Si un coste obligatorio de cierre o incidente queda fuera, no iniciar.

## 3. Preservación y límites

El argumento preserva únicamente la cabida del registro terminal. Para preservar la seguridad de admisión hace falta además que todo acceso pase por MED, que la indisponibilidad tenga efecto entre procesos y que la publicación final sea identificable como confirmada. Para B2, cada destino debe comprobar y consumir junto al cambio la autoridad aplicable, identidad, operación, fase y base. Los cargos de X y sus recibos siguen en X. Separar el fin efectivo de trabajo, la retirada de acceso, la conciliación contable y la durabilidad de la evidencia de cada hecho. Véanse los [cortes](CORTES.md).

No se deducen terminación, disponibilidad tras reinicio, protección ante pérdida de alimentación, durabilidad de una tecnología concreta ni coste completo del sistema. Si faltan esas garantías, el resultado integrado permanece UNKNOWN.
