# Qué cubren los 256 bytes de la maqueta

Se usa el [recibo histórico](../D14_DURABLE_CREDIT_2026-12-30/results.json) sin ejecutar el laboratorio. Esta derivación cuenta únicamente bytes lógicos de cuatro campos del control de la maqueta. El diseño de [AUTHORITY-01 §3](../AUTHORITY_01_2026-12-30/README.md#L36-L50) exige separar la coordinación G y el dominio de negocio X. La maqueta reúne datos y control en la misma base. Por ello queda prohibido trasladar este subtotal al tamaño de G.

## Reproducción aritmética

1. Tomar la base del corte previo al primer HOLD con fase 0 y las ocho entradas de la traza del caso exacto. La primera base es de otro escenario con los mismos campos iniciales. [CAMPOS.tsv](CAMPOS.tsv) las distingue por fase. No concatenar ejecuciones como si fueran una única medición.
2. En [lab.py L36–51](../D14_DURABLE_CREDIT_2026-12-30/lab.py#L36-L51) se crea una fila con binding, lim y credit como texto, además de slots binario. En [L68–100](../D14_DURABLE_CREDIT_2026-12-30/lab.py#L68-L100) la admisión modifica el saldo. En los estados del recibo, los atributos correspondientes son b, lim, r y slots. Aplicar a los tres primeros el formato predeterminado de json.dumps del laboratorio, incluyendo un espacio tras cada coma. Los caracteres de estas listas son ASCII. No medir el JSON exterior del recibo. Dividir la longitud hexadecimal de slots por dos.
3. binding aporta 74 bytes y lim 82. Para 13 enteros no negativos, los corchetes y doce separadores aportan 26 bytes. El saldo inicial de trece ceros ocupa 39. ADMIT y PREPARED tienen 25 dígitos en total y ocupan 51. slots conserva 256 bytes. En HOLD el subtotal es 74 + 82 + 39 + 256 = 451. En ADMIT es 74 + 82 + 51 + 256 = 463. En APPEND es 462 y al final de la rama de parada por liberación incierta es 457. Los dos cálculos de longitud, por representación textual y por serialización de los valores archivados, coincidieron en las nueve filas.
4. Para la misma identidad, límites y codificación, si cada componente entero satisface 0 ≤ rᵢ ≤ limᵢ, su ancho decimal no supera el del límite correspondiente. Por tanto credit ocupa como máximo 82 bytes y el subtotal es como máximo 74 + 82 + 82 + 256 = **494 bytes por versión**. Si además se acredita el tope más ajustado rᵢ ≤ reserva inicialᵢ, el ancho máximo de esa lista es 51 y se obtiene **463 bytes**. En la traza exacta se alcanza. La reducción desde la admisión se justifica sólo para la ruta con decrementos no negativos de lab.py L82–91. No extrapolarla a otras deudas, identidades o historiales.

## Qué no se puede acreditar con ese cálculo

El crecimiento de 12 bytes desde HOLD descarta interpretar el subtotal inicial como máximo de toda la ruta. No demuestra que una base de datos deba crecer físicamente 12 bytes. Quedan fuera id, phase, debt, cabeceras, versiones simultáneas, documentos, índices, journal, páginas, sincronización, almacenamiento de identidades y costes de proceso. Ni 494 ni 463 pueden restarse del valor hipotético de 512 bytes de [P08/O7 §4](../P08_O7_2026-12-30/EVIDENCIA.md#L48-L63) para deducir holgura. Son representaciones diferentes.

En la traza exacta las posiciones 1–7 corresponden a HOLD y seis pasos de negocio. La octava posición se usa para STOP_RELEASE_UNKNOWN. En la [rama de incidente L32–44](../D14_DURABLE_CREDIT_2026-12-30/incident.py#L32-L44) se escribe esa misma última posición desde APPEND, en otro escenario. Ambas ramas muestran usos alternativos. El recibo no acredita una novena escritura ni una posición independiente para confirmar cierre normal, registrar un incidente posterior y entregar el turno. Tampoco demuestra que el producto necesite nueve posiciones. La rama de incidente lee documentos en la maqueta y no se ofrece como procedimiento D2.

## Identidad y límites del cotejo

Base [6a1f3c96](https://github.com/snowdenxrp/aldea-ia/commit/6a1f3c96de2800868457d369972ad49616e9dd50). Se cotejaron las identidades de las fuentes reutilizadas contra el árbol remoto del checkpoint y se leyó la rama de incidente. Blobs de la carpeta D14_DURABLE_CREDIT_2026-12-30

| Archivo | Blob Git |
|---|---|
| lab.py | 486be6abfa853a0fba72766d7343acab0c7f5139 |
| results.json | 0c59d56c8d9d38ec561ff8792c05baefb4e5fceb |
| incident.py | cef66e715d84819aece7532d3e7e9dca9e09a2ef |
| verification.json | 5db8ba60de7fbc70aed2dec07799408b61808737 |

Las referencias de diseño y decisiones se conservan en [FUENTES](../D14_MED_04_2026-12-30/FUENTES.md). Se mantienen separadas la [propuesta residual](https://github.com/snowdenxrp/aldea-ia/blob/fbd15cd38db1943f307de1d67df23030b29e1430/NEXO_NCS/LAB/B2_B3_ADMISSION_2026-12-29/D14_OP_2026-12-29/RESIDUAL_DESIGN.md#L26-L41), la [maqueta de crédito](../D14_DURABLE_CREDIT_2026-12-30/README.md#L14-L45) y el [modelo de relevo](../B2_MED_2026-12-30/MODELO.md#L17-L41). No se ejecutaron producto, laboratorios históricos, pruebas en dispositivo, simulaciones de fallos ni CI. Ninguna conclusión promueve un gate.
