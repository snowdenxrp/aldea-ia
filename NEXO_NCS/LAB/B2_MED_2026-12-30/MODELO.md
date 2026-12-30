# Argumento de relevo para un turno de MED

Anexo de [B2](README.md) · [Relación finita completa](TRANSICIONES.tsv) · Análisis de un protocolo propuesto, sin ejecutar Nexo.

## Propiedad

Para dos turnos distintos de la misma instancia, una vez admitido el segundo, el primero no puede iniciar otra publicación ni tener una orden anterior que todavía pueda modificar documentos, saldo, recibos, temporales, locks o la admisión. Se permite que una orden ya emitida termine después de la cancelación del cliente. En ese intervalo el siguiente turno aún no puede empezar.

Dos obligaciones diferentes sostienen la propiedad.

- **No queda una orden capaz de actuar.** Todo trabajo emitido estuvo registrado antes de recibir capacidad y permanece registrado hasta conocerse el fin de sus operaciones y retirarse todos sus accesos.
- **No puede reaparecer una orden del turno saliente.** El derecho a emitir se cierra bajo la misma autoridad que registra órdenes. Una continuación antigua no consigue trabajo mediante una referencia retenida. La operación de cierre de G queda serializada con el siguiente HOLD.

La tabla representa el orden en MED. El orden de llegada de eventos desde otros actores puede diferir. Los datos externos no establecen por sí mismos los eventos de confianza.

## Estados y eventos

El estado inicial R1 representa un HOLD ya confirmado. Las nueve órdenes son BASE, ADMIT, PREPARED, APPEND, LINEAGE, OBSERVE, OUTCOME, SEAL_X y RELEASE_X. BASE agrupa las comprobaciones autorizadas previas. Las seis órdenes centrales remiten al [ciclo documentado](../P08_O7_2026-12-30/FASES.tsv). Las dos últimas son obligaciones de la autoridad propuesta, sin añadir revisiones de negocio. Si requieren escrituras adicionales, deben tener presupuesto de control propio demostrado.

Cada orden es una unidad lógica. Puede contener trabajo interno sólo si toda operación subordinada termina dentro de su registro y ningún auxiliar obtiene un permiso reutilizable. Un trabajo compuesto que no pueda demostrarlo debe descomponerse y volver a justificar el orden. La tabla no cuenta llamadas reales al sistema.

| Estado por ordinal n | Evento regular y destino | Significado |
|---|---|---|
| Rn | REG → Pn | Elegible para registrar únicamente la orden prevista. No existe orden pendiente. |
| Pn | ISSUE → In | Registro atribuido antes de entregar trabajo. Emisión consumible una vez. |
| In | END → En | La capa ejecutora acredita el fin efectivo de las operaciones emitidas. |
| En | ACK → Dn | MED recibe y valida el resultado terminal atribuible. Puede quedar trabajo de retirada. |
| Dn | RETIRE → R del ordinal siguiente, o Z tras el noveno | Queda acreditado que no hay acceso retenido por la orden. El trabajo normal une fin, acuse y retirada sin confundirlos. |
| ICn, ECn, DCn | END → ECn, ACK → DCn, RETIRE → S respectivamente | Después de cancelar sólo se admite terminar y registrar lo ya emitido. No se crea otra orden. |

Z exige cierre de X y liberación ya acreditados. FINAL consume la posibilidad de pedir el cierre de G y lleva a F. Mientras F esté pendiente no hay otro solicitante habilitado. CONFIRM lleva a A exclusivamente con confirmación vigente del coordinador, cierre completo y ausencia de otra mutación que aún pueda actuar. A representa disponibilidad verificada. B es el primer HOLD del sucesor. S es el veredicto terminal STOP/UNKNOWN para esta comprobación. Ni S ni B modelan trabajo posterior.

| Evento común | Interpretación precisa |
|---|---|
| CANCEL | En R, P o Z detiene en S. Desde I, E o D cierra la entrada y pasa al estado cancelado correspondiente. Después de FINAL sólo significa desistimiento tardío del cliente. No deshace un acto en curso ni concede permiso. Una incertidumbre real se trata con DOUBT. |
| DOUBT | Fallo, acuse contradictorio, pérdida de autoridad, crash sin cierre acreditado o evidencia desconocida. Detiene la comprobación en S. En B el corte ya acabó. |
| OLD | Mensaje que MED ha identificado inequívocamente como ajeno al registro actual o ya consumido. No cambia nada. Una identidad indistinguible no se ignora, se clasifica DOUBT. |
| NEXT | Solicitud independiente de la siguiente operación. Sólo en A y con las precondiciones de admisión ya verificadas obtiene B. Antes de eso se rechaza sin quedar en cola. En B y S no se abre otro turno. |
| WAIT | No se ha adquirido ningún hecho nuevo. El tiempo transcurrido no cambia el estado. Una expiración que cause cancelación o incertidumbre requiere el evento correspondiente. |

Un guion en el TSV indica evento que el modelo no habilita. La tabla no indica que en el mundo físico sea imposible recibir mensajes fuera de orden. MED debe clasificarlos como OLD o DOUBT según la evidencia. Un S durante una llamada pendiente no asegura que ésta haya terminado. Puede haber más efectos del trabajo en curso, pero no existe en el modelo una nueva admisión desde S. La exigibilidad durable de este bloqueo depende de B3 y O6. Una muerte tras un cierre ya acreditado y la pérdida de una respuesta de transporte no alteran por sí mismas ese cierre.

## Dos lecturas de la misma fase

En la orden 4, APPEND, una cancelación en I4 conduce a IC4. Si el trabajo termina, END lleva a EC4 y el acuse a DC4. La retirada termina en S. El resultado de J aún puede ser confirmado. En ningún momento la cancelación habilita el linaje o al sucesor. Si la evidencia no llega, WAIT conserva la posición o DOUBT impone S.

En la ruta normal, END lleva de I4 a E4 y ACK a D4. RETIRE pasa a R5, donde no queda trabajo nativo anterior pero sí existe derecho exclusivo de MED a iniciar LINEAGE. Una solicitud NEXT en R5 no obtiene el turno. Sólo la fase A permite pasar a B. El caso distingue terminar una orden de terminar una operación.

## Comprobación de todas las trayectorias del modelo

El análisis usó dos recorridos. El primero obtiene los sucesores de cada estado hasta que no se agreguen destinos. El segundo reconstruye obligaciones desde los eventos de cada trayectoria, sin leer los contadores de la implementación ni suponerlos en la fila. Los datos siguientes permiten reproducir el cálculo con la tabla publicada.

1. Tomar como nodos los 77 valores únicos de state. Por cada celda de evento distinta de guion crear una arista etiquetada, incluso si termina en la misma fila. Verificar que su destino exista. Recorrer desde R1. Hay 9 × 8 estados por órdenes y 5 estados globales.
2. Calcular el conjunto alcanzable desde cada nodo, incluido él mismo. Exigir que desde S sólo se alcance S y desde B sólo B. Desde Z, F, A, B o S ningún nodo alcanzable tiene activados REG, ISSUE, END, ACK o RETIRE. Para cada origen anterior a FINAL, el destino de CANCEL no puede alcanzar B.
3. Iniciar cinco contadores a cero. En orden, representan REG, ISSUE, END, ACK y RETIRE acumulados. Cada evento de esa lista incrementa sólo el contador correspondiente. En cada prefijo deben estar en orden no creciente y la diferencia entre el primero y el último sólo puede ser cero o uno. REG requiere igualdad previa. Para los demás eventos de esa lista, el contador anterior debe superar en uno al que se incrementa. No se permite superar nueve registros.
4. Conservar tres indicadores inicialmente falsos para cancelación anterior a FINAL, cierre final solicitado y cierre confirmado. Tras cancelar antes de FINAL impedir REG, ISSUE y FINAL. No aceptar FINAL dos veces ni con contadores diferentes de nueve. CONFIRM requiere FINAL y se consume una vez. Cualquier NEXT que cambie de nodo debe exigir los cinco contadores a nueve, cierre solicitado y confirmado, sin cancelación anterior.
5. Para recorrer todos los prefijos sin un límite de espera, visitar una vez cada tupla de nodo, cinco contadores y tres indicadores. Terminar el seguimiento de obligaciones al llegar a S sin ponerlas artificialmente a cero. Para comprobar que la regla deja una salida normal, seguir nueve secuencias REG, ISSUE, END, ACK y RETIRE, luego FINAL, CONFIRM y NEXT.

| Resultado exacto de la tabla | Valor |
|---|---:|
| Nodos distintos alcanzados desde R1 | 77 |
| Aristas definidas con etiqueta | 459 |
| Aristas que conservan el estado | 263 |
| Aristas que cambian de estado | 196 |
| Orígenes anteriores a FINAL, incluidos los ya cancelados | 73 |
| Entre ellos, destinos de CANCEL que alcanzan B | 0 |
| Estados desde los que existe algún camino hasta B, incluido B | 49 |
| Única arista que entra en B desde un estado diferente | A con NEXT |
| Longitud de la ruta normal sin esperas ni rechazos | 48 |

Se cuentan nueve aristas REG y nueve ISSUE, dieciocho para cada uno de END, ACK y RETIRE, una FINAL, una CONFIRM y cinco clases comunes por cada estado. Las 459 aristas incluyen consultas y eventos inertes. No equivalen a 459 pruebas físicas ni aportan una probabilidad de fallo.

## Argumento general y límites

Por inducción sobre los registros, antes del primer REG no existe una tarea emitida. La única emisión del registro se produce desde P. La emisión consume la única oportunidad de ejecutar ISSUE. Hasta la retirada, la orden sigue ocupando su posición incluso si se cancela. Sólo una retirada normal habilita el registro siguiente. La alternativa cancelada termina en S. Por tanto, al alcanzar Z todas las órdenes fueron retiradas y no existe derecho para emitir una adicional en X. A partir de Z sólo el coordinador puede actuar sobre G. Si éste cumple la confirmación indivisible descrita, al alcanzar B no queda una operación capaz de escribir por el turno anterior. El argumento vale para otra lista finita con las mismas reglas, sin adjudicar su correspondencia con el producto.

El resultado depende de que END, ACK, RETIRE y CONFIRM sean evidencia verdadera y de que las únicas capacidades estén dentro del modelo. La tabla no simula el kernel, los permisos de Android, una transferencia forzosa fuera de MED, pérdida de energía, una segunda raíz, versiones antiguas, ni un escritor que el mediador desconozca. Tampoco prueba progreso. Una operación que nunca termina puede mantener el dominio indisponible. La demostración no cubre el requisito independiente de que un borrado afecte al objeto correcto.
