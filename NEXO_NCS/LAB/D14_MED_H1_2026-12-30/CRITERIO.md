# Criterio de suficiencia de control

G designa el registro mínimo de coordinación y X el dominio de documentos, obligaciones y recibos de negocio de [AUTHORITY-01 §3](../AUTHORITY_01_2026-12-30/README.md). MED custodia ambos. El argumento presupone raíz única, pareja ya provisionada y autoridad común auténtica. No cubre creación ni migración. Aplica al append fresco de un paso. Se conservan las precedencias B2, B3 y TH-01 B/O0 de [RESIDUAL_DESIGN L17–33](https://github.com/snowdenxrp/aldea-ia/blob/fbd15cd38db1943f307de1d67df23030b29e1430/NEXO_NCS/LAB/B2_B3_ADMISSION_2026-12-29/D14_OP_2026-12-29/RESIDUAL_DESIGN.md#L17-L33).

## 1. Qué se puede decidir sin abrir X

Sea g toda la evidencia que se permite observar antes de HOLD. Dos instancias compatibles con g pueden diferir en deuda, residuos u ocupación de X. Si una puede absorber el cierre y la otra no, cualquier decisión basada sólo en g será idéntica para ambas. Admitir las dos carece de garantía. Este argumento basta para excluir el uso de un futuro saldo de X como justificación inicial.

Hay dos formas suficientes de eliminar esa ambigüedad para una dimensión. Se puede acreditar una capacidad protegida para control independiente de la ocupación de X, o descontar un máximo demostrado de todos los usos competidores durante el horizonte, incluyendo X. Hay que demostrar que la capacidad permanece disponible frente a los demás actores. Una lectura puntual de espacio libre no acredita esa propiedad. La coordinación G sólo necesita la evidencia de su propia capacidad y vigencia. No se traslada a G el libro de negocio.

La primera verificación también consume recursos. La dotación mínima para iniciar MED, acotar la solicitud, leer la metadata autorizada y poder denegar debe proceder del entorno previamente provisionado. Su validez es una premisa externa al ciclo. Sin ella, el análisis termina en UNKNOWN antes de solicitar HOLD. No suponer que G puede financiar la prueba de su propia existencia. No se crea G si falta.

## 2. Presupuesto en dos momentos

Por dimensión d y horizonte completo, sea B una cota inferior del margen garantizado a control bajo g, después de cargas existentes y competidores. Sea H una cota superior del pico incremental que requiere control desde la entrada hasta que se extingue el último consumo atribuible. H comprende admisión, observación, finalización, incidencias permitidas y capacidad para denegar tras inspección. La parte inicial provisionada entra una sola vez. Exigir H ≤ B y un identificador de turno fresco disponible. Si un fallo impide completar una acción, cubrir lo que todavía puede consumir y conservar la indisponibilidad requerida. No se promete poder finalizar una operación de E/S fallida.

Para un fondo aditivo compartido, con límite inferior aplicable L y cota superior de cargas previas y competidoras W, puede usarse B = L − W con resta exacta si L ≥ W. Si hay déficit acreditado, STOP. Si las cotas no bastan para certificar margen, UNKNOWN/STOP. En un recurso no aditivo se exige directamente un máximo conjunto demostrado de las ocupaciones alcanzables frente al límite aplicable. Los topes de documentos por separado no acreditan ese máximo.

**Después de HOLD**, bajo la autorización limitada de lectura y la misma exclusión, identificar X, comprobar la base y la deuda. Antes de admitir negocio, para cada fondo aditivo se exige

    carga efectiva existente + deuda adicional + reservas pendientes
    + nueva demanda de negocio + control restante ≤ límite aplicable

Cada término es una cota superior, el límite una cota inferior. Descomponer la carga efectiva por origen. Si la dotación ya quedó descontada del fondo accesible a negocio, no volver a sumar la misma retención. Si se sustituye W por información más precisa después de HOLD, conservar la protección de H restante. No usar la extinción futura de una obligación como margen para la acción que la extingue. Si sólo se cubre el control, rechazar el negocio y conservar HOLD salvo cierre expresamente permitido y demostrado. No inventar una ruta de liberación para la denegación.

## 3. Cómo justificar H sin asumir suficiencia del sucesor

Para una fase p y recurso aditivo, cada transición autorizada e hacia q tiene dos cotas en la misma unidad y respecto a la misma base de p.

- m(e) limita el pico adicional dentro del paso, incluidos auxiliares y simultaneidad con trabajo pendiente.
- a(e) limita el incremento que permanece al llegar a q. Tomar cero como mínimo conservador ante reducciones. No descontar una liberación incierta. Si un cargo permanece materializado en q, no volver a incluirlo como demanda futura.

Para una secuencia finita con ramas, calcular hacia atrás

    H(p) = máximo de 0 y, para cada e, de m(e) y a(e) + H(q)

El valor terminal es cero sólo si no queda consumo futuro. Si un estado STOP puede todavía consumir, usar como valor terminal una cota de todo su trabajo residual, o declarar UNKNOWN. Las obligaciones ya materializadas permanecen en la base y en turnos futuros. Para capacidad reutilizable, sólo contar como extinguida una ocupación con fin probado. Ante un fallo que puede ocurrir después de intentar el cierre hay una trayectoria que contiene ambos costes. El máximo de dos alternativas aisladas sólo sirve si no pueden coexistir.

**Argumento.** Dentro del paso el crecimiento está limitado por m. Después del paso el incremento heredado está acotado por a y el restante por H(q). Si las cotas de los pasos y terminales proceden de evidencia independiente, el máximo cubre todos los prefijos por inducción hacia atrás. También se exige que la autoridad preserve la retención hasta el consumo o descargo. Para trabajo concurrente se necesita un estado que incluya las operaciones superpuestas o una cota conjunta conservadora. Una rama omitida invalida la conclusión para ese ámbito.

Una espera puede repetirse si no añade coste acumulativo y su ocupación máxima ya está incluida. Cada reintento con cargo persistente exige una cota de repeticiones. Tampoco basta un único titular de X para acotar solicitudes concurrentes previas a HOLD. Si cada rechazo añade datos permanentes sin cota de solicitudes, ninguna reserva fija cubre ese crecimiento indefinido. Acotar el horizonte y el número de solicitudes o demostrar que su coste queda cubierto sin acumulación. No suprimir registros obligatorios. Recursos agotables, generaciones y posiciones de historial requieren un horizonte propio y detención antes del agotamiento. El argumento no demuestra terminación ni disponibilidad indefinida.

## 4. Autoridad y fallo

Al emitir, vincular instancia, titular, turno, operación, fase, recurso y obligación. Antes del turno sólo procede la capacidad de control delimitada para esa solicitud. Una solicitud rechazada jamás hereda el turno anterior. La comprobación y el consumo de una reserva no pueden quedar separados por una modificación competidora no contabilizada. Tras STOP, observar pasivamente una respuesta ya emitida no autoriza otra orden. Cualquier observación activa o registro adicional necesita su propia cobertura y autoridad vigente. Nunca financiarlo con la reserva de otra operación.

El diagnóstico opcional puede fallar sin abrir una ruta de readmisión únicamente si el bloqueo ya es efectivo de manera durable e interproceso. Si se requiere evidencia que el fallo impide producir, se conserva UNKNOWN. Un bloqueo local en memoria no acredita el bloqueo del siguiente proceso. Para cualquier cierre distinguir fin de ejecución, retirada de autoridad, conciliación contable y persistencia de la evidencia concreta bajo los fallos declarados. La pérdida de respuesta no extingue deuda ni permite reenvío.
