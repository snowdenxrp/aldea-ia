# B2 · Validar la publicación en la propia transacción

29 de diciembre de 2026 · Evidencia local sintética · [Primer checkpoint B3](https://github.com/snowdenxrp/aldea-ia/commit/96a7e88c68b1afbf16da6bd3f6ba21c83d082b03)

**Resultado.** Cuando se mantuvieron iguales la revisión original, los bytes originales y los propuestos, cambiar sólo el turno o sólo el titular bastó para que el ejemplo rechazara la escritura. El registro y la tabla de recibos quedaron iguales. La comparación se hizo en el UPDATE que modifica el único registro de prueba. La inserción de su recibo se confirmó en la misma transacción.

| Ensayo | Resultado observado |
|---|---|
| Titular A, 1024 combinaciones | 1 confirmación y 1023 rechazos sin cambios |
| Titular B, 1024 combinaciones | 1 confirmación y 1023 rechazos sin cambios |
| Propuesta anterior primero y actual primero, por ambos titulares | En 4 secuencias terminó la revisión 4 con un único recibo del titular actual. El intento repetido no avanzó. |
| Cancelación voluntaria antes de insertar el recibo y antes de confirmar, para ambos titulares | En 4 casos se conservaron revisión 3, contenido original y cero recibos. |

## Cómo se obtuvo

[Programa](publication.py) · [Resumen registrado](publication.json) · [Verificador de los resúmenes](verify_publication.py)

Una conexión SQLite en memoria. Cada combinación es una muestra independiente. Los primeros ocho campos son dominio, instancia, almacén, generación, titular, operación, revisión esperada y contenido de base. Los dos restantes son estado de admisión y resultado registrados por la autoridad sintética. Cada uno tiene dos valores. El bit i de la máscara indica la selección del valor alternativo del campo i en el orden de fields. Sólo se aceptó la máscara 0. El programa contrasta las filas de ambas tablas tras cada operación y conserva un resumen por titular, los diez cambios individuales y los estados finales de las secuencias. El verificador reconstruye la tabla de decisión y las secuencias a partir de una especificación separada. No dispone de una traza individual de todas las combinaciones.

Python 3.12.16 y SQLite 3.55.0. Comando de origen `python3 -I -B publication.py`, salida 0, stderr vacío. Para verificar sin ejecutar SQL usar `python3 -I -B verify_publication.py` desde esta carpeta. SHA-256 de publication.json `68555cb029f499f92aa3b291536ef75ed960b5af162c84d23e27cb4640ceb122`.

## Alcance

La base del ejemplo nace con la reserva vigente ya asignada. Su identidad y los valores recibidos son datos sintéticos, no credenciales autenticadas. La comparación de contenido sólo incluye dos cadenas ficticias. El ensayo no demuestra transferencia segura de titularidad, frescura frente a restauración, exclusividad del escritor, persistencia en disco, release, limpieza ni ejecución concurrente de las solicitudes. La cancelación SQL es local a la maqueta y no revierte ningún estado de Nexo.

La garantía sólo vale dentro de la misma transacción. Autorizar una escritura en esta tabla y después publicar un archivo de forma independiente dejaría la publicación fuera de lo medido. Este ejemplo no prueba DOT-T01 ni B2-R2, no ejecuta RC5 y no selecciona backend.
