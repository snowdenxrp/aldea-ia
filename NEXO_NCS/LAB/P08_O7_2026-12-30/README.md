# P08 y O7 · ¿Pueden seguir siendo canónicos los dos JSON?

30 de diciembre de 2026 · Nexo NCS M0 · Dictamen de diseño a partir de [AUTHORITY-01](../AUTHORITY_01_2026-12-30/README.md) en [4e9d6a8f](https://github.com/snowdenxrp/aldea-ia/commit/4e9d6a8fd695855357448b3a25ed21d01146f295).

**Recomendación al propietario.** Mantener los dos destinos P08 como documentos canónicos de negocio. Aún hay una alternativa razonable que estudiar sin convertirlos en exportaciones. En el ciclo nativo de una misión nueva de un paso, cada transición de negocio cambia un solo documento. Se puede plantear que la nueva versión de ese mismo archivo lleve su saldo y su recibo de publicación. Esta opción exige metadata protegida adicional y mediación exclusiva. No hay prueba de que la plataforma o los escritores actuales cumplan esos requisitos.

**Límite comprobado.** Los dos cuerpos JSON, aun leídos juntos con sus revisiones, no determinan por sí solos el estado completo de la operación. No se propone cambiar P08, rebajar B2/B3, elegir un motor ni autorizar migraciones. La conclusión se circunscribe a los casos registrados.

## 1. Qué revela la evidencia guardada

Se compararon los documentos de cada paso con el paso precedente y con el estado de control de la maqueta ya publicada. Los incrementos se cuentan desde la pareja inicial del mismo turno. Los saldos son los de ese ejemplo, exclusivamente. [Datos de nueve estados](FASES.tsv) · [Procedencia, reglas y limitaciones](EVIDENCIA.md).

| Fase del ejemplo | Archivo de negocio que cambia | Revisiones acumuladas C, J | Revisiones reservadas C, J | Bytes reservados C, J |
|---|---|---|---|---|
| HOLD previo a admisión de misión | Ninguno | 0, 0 | 0, 0 | 0, 0 |
| ADMIT | C | 1, 0 | 4, 1 | 2983, 95 |
| PREPARED | C | 2, 0 | 3, 1 | 2675, 95 |
| APPEND | J | 2, 1 | 3, 0 | 2675, 0 |
| LINEAGE | C | 3, 1 | 2, 0 | 1491, 0 |
| OBSERVE | C | 4, 1 | 1, 0 | 1093, 0 |
| OUTCOME | C | 5, 1 | 0, 0 | 553, 0 |

Hay siete parejas de revisiones distintas en esta secuencia y seis cambios de negocio. Sólo siete de las doce combinaciones aritméticas de los incrementos C de 0 a 5 y J de 0 a 1 aparecen en ella. Esto sirve para detectar incoherencias respecto de esta secuencia concreta. Una pareja reconocida no acredita vigencia, causalidad, titularidad ni autorización. Los 553 bytes remanentes en OUTCOME son margen del cálculo. La maqueta no demostró un cierre normal ni una devolución de ese margen.

**Dos colisiones de estado que importan para la recuperación**

- Tras APPEND, el registro de un incidente cambia la fase de 4 a 9 y la última posición de control. C, J, saldo y revisiones siguen iguales. La rama 9 sale de la 4, nunca de la 8.
- Tras OUTCOME, pasar de 7 a 8 por liberación desconocida conserva los mismos C, J y saldos. Ni siquiera queda una revisión de negocio para añadir un estado de parada en ese ejemplo.

En cada par, una función que sólo lea los dos textos, sus revisiones y hasta el saldo recibiría exactamente la misma entrada para dos hechos de control distintos. No existe tal función capaz de distinguirlos siempre. Ante la duda puede parar en ambos casos. Eso protege frente a una readmisión y deja sin resolver la atribución del incidente. Un estado de control independiente sigue siendo necesario para distinguir los hechos. Estas comparaciones tampoco confieren permiso para abrir los stores desde un estado bloqueado.

## 2. Qué conservar y qué descartar

| Opción | Dictamen |
|---|---|
| JSON actuales más saldo efectivo en un tercer archivo modificado antes o después | Insuficiente. En el corte entre ambos cambios uno de los dos ya es efectivo y el otro aún no. HOLD impide avanzar a otro actor, pero no reúne las publicaciones. |
| Deducir el avance sólo de los dos JSON | Insuficiente para distinguir las dos colisiones observadas. |
| Publicar una nueva raíz o cambiarla por un alias | Incompatible con presumir que siguen siendo válidos el objeto y el nombre aprobados. P07 exige acreditar ambos por separado. |
| Agregar campos al JSON sin revisar consumidores | Sin respaldo. Los escritores reconstruyen documentos y pueden omitir datos adicionales. Además cambia la cuenta de D14. |
| Conservar ambos JSON y adjuntar el registro a la versión del archivo que cambia | Candidato condicional para las seis transiciones. Requiere resolver las obligaciones de las secciones siguientes. |
| Motor único con vistas JSON derivadas | Reservar como alternativa. Cambia qué objeto tiene la última palabra y requiere revisión expresa del propietario. |

## 3. Cómo funcionaría la opción conservadora

Se mantienen los roles de AUTHORITY-01. **MED** es el único mediador que podría decidir, preparar y publicar. **G** permite comprobar la admisión sin abrir datos de negocio. **X** es el conjunto protegido de documentos, metadata y hechos de la operación. Se investiga si X puede ofrecer la publicación exigida usando los dos archivos actuales. El alcance presupone pareja provisionada auténtica, una operación activa, misión y paso frescos, deuda resuelta y versión de reglas conocida.

**Unidad física propuesta.** Preparar un objeto nuevo privado en el mismo sistema de archivos. Escribir el JSON conforme a su esquema y adjuntar al objeto, antes de exponerlo, un atributo extendido de tamaño limitado que describa esa transición. El atributo sería parte del formato de persistencia de X. Mantiene intacto el texto esperado por los lectores JSON, pero cambia las obligaciones del lector de confianza, las actualizaciones, las copias y la recuperación. No modificar un atributo del objeto canónico después de publicar su contenido para intentar completar el compromiso.

**Una versión válida debe poder identificar** la instancia, el turno y el titular, la operación inmutable, el rol del archivo, la fase, el estado previo, el otro objeto exacto, las dos revisiones resultantes, la versión de cálculo, el saldo y los recibos de esa operación ya acreditados. Los campos del archivo que se prepara expresan qué cambio representa si llega a publicarse. No pueden certificar de antemano que se hizo una sincronización, que el cliente obtuvo respuesta o que la liberación se completó.

### Quién lleva el saldo

En cada paso se valida la pareja completa contra la base admitida. El registro que representa la última transición válida debe señalar inequívocamente la versión del otro archivo que quedó fija. La autoridad exige una única explicación de la pareja y la continuidad desde el cierre vigente. No se toma el máximo de dos números ni se suman los saldos de ambos archivos.

| Desde | Publicación única de negocio | Condición tras el cambio |
|---|---|---|
| Pareja cerrada C0, J0 | C1 de ADMIT | La misión y el saldo restante quedan vinculados a J0. La pareja base y su cierre se conocen por evidencia propia. |
| C1, J0 | C2 de PREPARED | C2 conserva los hechos necesarios de C1. Exigir confirmación durable antes del efecto. |
| C2, J0 | J1 de APPEND | J1 identifica C2 y la operación exacta, contiene la entrada y lleva el saldo posterior. El registro de C2 describe el pasado. No se necesita una escritura adicional de C para descontar J. |
| C2, J1 | C3 de LINEAGE | C3 reconoce J1 y el recibo aplicable. No fabricar linaje perdido ni inferirlo de una entrada preexistente. |
| C3, J1 | C4 de OBSERVE | C4 registra sólo una observación válida, con su propia procedencia. |
| C4, J1 | C5 de OUTCOME | C5 conserva los hechos finales de negocio. Falta acreditar el cierre del turno y la liberación. |

C0…C5 y J0…J1 son posiciones relativas. No equivalen a una revisión absoluta ni a rutas alternativas. La referencia desde el último objeto hacia el compañero es direccional. J1 puede seguir refiriéndose a C2 cuando ya existe C3. C3 tiene que conservar la evidencia necesaria del paso precedente y referirse al J1 exacto. Exigir punteros recíprocos siempre actuales volvería a necesitar dos escrituras.

### Por qué la propuesta es condicional

1. **B3 antes de leer.** Exigir una raíz única y G vigente, disponible y no desplazable. Confirmar HOLD durable antes de abrir X, incluidos atributos, temporales, restauración y mantenimiento. Si G no puede establecerlo, detener sin consultar C ni J. Un proceso nuevo ante HOLD tampoco puede abrirlos para determinar el paso.
2. **B2 al publicar.** La autoridad que realmente publica debe conservar el derecho exclusivo sin posibilidad de relevo o publicación diferida durante la decisión. En ese dominio indivisible se exige el titular vigente, turno, operación, fase, objetos, estado exacto de ambos y crédito suficiente. La publicación efectiva consume la fase una sola vez. El [criterio de cierre](EVIDENCIA.md#6-criterios-que-decidirían-la-viabilidad) explicita qué se exige si queda trabajo en vuelo. Si se puede perder el turno entre validación y publicación, o existe un escritor con acceso por otra vía, la propuesta queda descartada. Un rename ordinario no compara esos predicados.
3. **Publicación de un objeto.** Si se cumplen esas premisas, el compañero permanece fijo. Antes de cambiar el nombre canónico, sólo la versión anterior determina el saldo. Después de exponer el nuevo objeto completo, el JSON y su registro pertenecen a esa misma versión. El temporal carece de autoridad por sí solo. La visibilidad conjunta depende de que no haya modificaciones posteriores ni descriptores capaces de escribir por fuera del mediador.
4. **Persistencia.** Diferenciar preparación, sincronización del objeto y su metadata, sustitución del nombre, sincronización del directorio y confirmación a la operación. Un lector autorizado comprueba cuerpo y atributo del mismo objeto abierto. Un corte con resultado dudoso conserva indisponibilidad y crédito en disputa. No se declara que el almacenamiento del POCO garantice el estado anterior o el siguiente tras pérdida de energía.
5. **Control sin escritura de negocio.** El incidente pertenece al registro de control de X, con capacidad independiente preasignada y transición terminal única si todavía se dispone de autoridad. Sólo agrega hechos, nunca consume el saldo pendiente ni concede disponibilidad. Si se perdió autoridad o falla el registro, no se vuelve a abrir X para anotarlo. El HOLD anterior debe seguir deteniendo a los sucesores. El diagnóstico D2 queda limitado a metadata del protocolo y evidencia externa.
6. **Cierre y conservación.** Sellar el turno en X de forma que ya no acepte publicaciones, verificar liberación de los recursos de negocio y hacer durable el cierre permitido en G bajo exclusión viva. Sólo entonces soltar el control vivo. La conservación exigida de recibos e identidades debe sobrevivir al reemplazo de archivos en turnos futuros. Si se necesita archivo histórico, acreditar su capacidad y la retención previa a cualquier sustitución. Ningún dato de control libera por sí solo una reserva, recrea un objeto ni readmite tras un incidente.

**Alcance del argumento.** Suponiendo exclusión completa, conservación de la identidad y publicación durable de una versión completa, el cambio del saldo que acompaña a cada escritura de negocio puede reducirse al cambio de un solo objeto. La prueba se limita a las seis aristas de la tabla. Si otra rama cambia dos documentos a la vez, no puede aplicar esta reducción. El catálogo nativo, las otras ramas de recuperación y la durabilidad física siguen pendientes.

## 4. Decisión de continuidad

**Conservar P08 y O7 por ahora.** Esta alternativa no necesita mover la raíz, cambiar el nombre de los stores ni pedir permiso al cliente para elegirlos. Tampoco da por aprobado ampliar el formato físico, editar los escritores ni usar atributos en producción. La inicialización separada de J y el rechazo temprano de alta dentro de append siguen pendientes en las tres versiones de [AUTHORITY-01](../AUTHORITY_01_2026-12-30/RUTAS.md).

**Siguiente paso recomendado.** Contrastar el criterio de cierre con una propuesta concreta de ciclo de vida de MED, identificando para cada escritor cuándo se entrega y cuándo se extingue su última capacidad de publicar. Incluir tareas diferidas y descriptores. Exigir desacoplamiento de Termux y conciliación de A-01. Si esa exclusión no puede justificarse, descartar esta opción aunque el almacenamiento admita atributos. Si se sostiene, faltará demostrar capacidad del formato, soporte del host, identidad y durabilidad en R1. No se propone un build ni una nueva campaña de dispositivo.

M0 INCOMPLETE · P08 ratificada, implementación pendiente · O7/P09 UNKNOWN · B2/B3 abiertos · D14-OP integrado UNKNOWN · O0/R3 BLOCKING/UNKNOWN · P0/P1 NOT-RUN · D16 pendiente · authorization NOT_EVALUATED · protected effects STOP.
