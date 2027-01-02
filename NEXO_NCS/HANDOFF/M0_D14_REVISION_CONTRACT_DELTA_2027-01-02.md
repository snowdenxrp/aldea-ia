# M0-D14-REVISION-CONTRACT-DELTA-01 · 2027-01-02
Base 6de453011b7cce1ddd921b032587b53606ccb1ba. Rama aislada ncs-m0-external-review-continuity-2026-12-30.

## Continuidad y alcance
HEAD verificado idéntico. Se cotejó la salida documental del estudio anterior y P09 por Git blob y SHA-256 (source_refs.json). Se verificó el paquete de representación 7d8082ec30683adaaa1017a461729593a22683682cc2bebbf98210513ce9c611, CRC y manifiesto 27/27. La búsqueda de misiones pertinentes no localizó una unidad posterior equivalente, sin vista exhaustiva de trabajos privados. Se reutilizan las 15 superficies conocidas de PUBLIC_SURFACES.csv del expediente anterior. No se repite el inventario P09, los 12 escalares y 144 comparaciones previas, las campañas C13/D14 ni los estudios de Dot y RCC.

## Resultado nuevo
CONTRACT_PROPOSAL.md delimita una propuesta documental de evolución en siete invariantes. Tres decisiones futuras se mantienen separadas. El formato vigente se conserva. La dirección textual exacta exige una versión explícita de representación y compatibilidad de consumidores. No se define un mecanismo de migración. COMPATIBILITY.csv relaciona las 15 superficies ya inventariadas con la condición que exigiría una eventual versión futura y la evidencia que falta.

El modelo independiente compara tres dominios numéricos: Number seguro actual y dos ejemplos textuales hipotéticos de 64 y 128 bits con signo, restringidos a magnitudes no negativas. No propone esos topes como decisión final. Las 38 comprobaciones corresponden a 27 celdas de representabilidad, cuatro de compatibilidad estricta de tipo JSON, cuatro casos de presencia/tipo y tres anchos escalares. Todos los resultados esperados se comprobaron. No son pruebas de Nexo, de un codec, de durabilidad ni de Android.
- Un consumidor estricto de Number no es compatible con un valor de tipo texto aunque el valor matemático que represente sea idéntico. La insuficiencia no se resuelve con un rango mayor sin acuerdo del consumidor.
- Dentro del rango antiguo es matemáticamente posible representar el mismo entero numéricamente. Fuera de ese dominio una proyección al entero seguro no existe. La ausencia no es cero. No se define un adaptador ni comportamiento nuevo para la CLI.
- Los máximos de las dos hipótesis de precisión ocupan 21 y 41 bytes en una representación escalar textual JSON ASCII, respectivamente. El máximo Number seguro ocupa 16 bytes como literal numérico decimal. Estas son longitudes de escalares máximos, no presupuesto agregado ni mediciones de stores.

## Siguiente dependencia auténtica
P09 y DISC08A/B ratificados, B-DOC-3 PARTIAL. El despliegue objetivo y su vínculo con una identidad exacta no están declarados en el registro P09 recuperado. No se reabre una nueva investigación nominal ni se afirma compatibilidad de consumidores desconocidos. La siguiente evidencia necesaria es una declaración de despliegue auténtica (artefacto, manifiesto, configuración, entorno y consumidores efectivos), o una decisión expresa de alcance si se estudia un contrato distinto. Los 15 ámbitos conocidos permanecen con compatibilidad futura UNKNOWN. No se requiere repetir la aritmética.
La evolución de largo plazo no se convierte por este documento en un nuevo gate de M0 ni se usa para excluir obligaciones existentes. No acredita recuperación de los siete estados sintéticos retenidos, ni acredita que un cambio de formato resuelva por sí mismo autoridad, P05, P07-C, B2/B3, R3/O0 o RCC. No se alteran los topes ratificados.

## Reproducción
compatibility_model.py no importa ni ejecuta Nexo ni accede a archivos de stores. Python produce model.json con los tipos y el análisis matemático de dominios hipotéticos. Se conservan salida, error y exit 0, entorno y manifiesto. El borrador es consultivo, no un esquema ejecutable. La evidencia de compatibilidad real y el formato definitivo permanecen UNKNOWN.

M0 INCOMPLETE · V0 UNKNOWN / NO FREEZE · Authorization NOT_EVALUATED · D16 NOT-RUN · Protected effects STOP.
# Propuesta documental de evolución del contrato de representación
Base 6de453011b7cce1ddd921b032587b53606ccb1ba. No ratificada. Sin cambios de schema, código o estados.
 
## Invariantes
1. La identidad de la revisión incluye el dominio y objeto establecido por el contrato vigente. El entero representa el valor de revisión en ese dominio. Ninguna representación crea una identidad nueva, un orden entre dominios distintos o un hecho de vigencia.
2. Un mismo valor lógico conserva su significado histórico. El formato actual continúa siendo el contrato vigente. Una revisión expresada en otro formato no constituye evidencia de una modificación del estado, frescura, autoridad ni liberación.
3. El formato prospectivo tiene un único tipo de representación explícito por versión y un rango finito acordado. Para estudio se considera texto decimal de entero no negativo con representación inequívoca, sin rellenos alternativos. No se define un nombre de campo, número de versión, límite final o esquema utilizable en Nexo.
4. La igualdad y el orden corresponden al valor lógico dentro del mismo dominio. Las relaciones históricas entre objetos y los hechos pendientes conservan su significado. Las propiedades de ausencia, valor conocido e incertidumbre se conservan según cada contrato público vigente. No se inventa un valor ni se convierte un estado incierto en conclusión.
5. La compatibilidad con consumidores existentes requiere una versión expresamente aceptada por cada consumidor pertinente. Un consumidor estricto del tipo numérico sigue sujeto al dominio de Number seguro. Una vista numérica de un valor dentro de ese dominio sería matemáticamente posible, pero ninguna vista de compatibilidad se aprueba aquí y no puede ampliar el dominio. Fuera de ese rango no existe una representación Number segura con el mismo valor. Debe registrarse la incompatibilidad; no se prescribe una respuesta operativa nueva.
6. Los diez límites aceptados permanecen intactos, incluidas cotas de bytes, cardinalidades y lectura acotada. Un ancho escalar mayor puede incrementar el presupuesto necesario. El presupuesto agregado y la capacidad disponible efectiva requieren evidencia independiente.
7. Todo estado retenido sigue retenido. La propuesta no autoriza cargar, transformar, migrar, restaurar o reemplazar un store, ni readmitir una operación. La autorización por incidente y la frescura independiente se mantienen separadas.

## Alcance de las decisiones futuras
- D-A (representación): ratificar alcance de evolución del contrato antes de proponer schema. Los ejemplos text64 y text128 del modelo se limitan a comparar dominios hipotéticos, no se seleccionan.
- D-B (compatibilidad): definir qué versiones e interfaces forman parte del despliegue declarado, incluida la evidencia para consumidores que no se conocen todavía. No excluir consumidores para lograr aceptación.
- D-C (validación): en una candidata auténtica, acreditar coincidencia de valores y tipo esperado, conservación de ausencia y hechos, orden por dominio, recursos y correspondencia entre interfaces. No hay autorización de migración, commissioning o cambio de gates mediante este documento.

La alternativa recomendada para estudio sigue siendo texto decimal exacto en una versión nueva explícita, con un rango finito ratificado. La propuesta conserva el formato actual hasta una decisión separada. Especificar un formato de almacenamiento o una migración exige preservar originales y obligaciones según los contratos existentes, con evidencia del entorno objetivo. El historial segmentado y el motor de almacenamiento siguen fuera de esta unidad.

## Custodia remota
NEXO_M0_D14_REVISION_CONTRACT_DELTA_20270102.zip · 8408 bytes · SHA-256 e327ae178cd03eb6fa4aee3e4ce118a42dc171fcc8bc2a047408c6a13599b7b3 · Library libfile_3c915ed298548191bc7eb779efa1e195. Manifiesto 9/9, relectura idéntica. Sin ejecución de Nexo o cambios de producto.
