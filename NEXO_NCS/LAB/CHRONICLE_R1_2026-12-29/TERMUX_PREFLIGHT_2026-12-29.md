# Chronicle R1 · comprobación preliminar aportada por el propietario

29 de diciembre de 2026. Evidencia de terminal comunicada por Kevin. Se registran únicamente las tres observaciones necesarias para el ensayo.

| Comando | Resultado comunicado | Evaluación preliminar |
| --- | --- | --- |
| `node --version` | v26.4.0 | Satisface Node >= 22 |
| `df -h "$HOME"` | 45G disponibles en /data/user/0 | Supera 160 MiB |
| `getprop ro.product.device` | rodin | Coincide con el dispositivo esperado |

El contenido del paquete fijado sigue disponible en GitHub. Blob 932aa5b68e0dd55f744a91b7f58ccd204809aa6a. La copia previamente ensayada conserva SHA-256 e8b31a576e81b723ac9975806a25783af254d59d30965abd4a8d015b98e177ad.

Siguiente paso: ejecutar el bloque de [README.md](README.md) en Termux y compartir el recibo JSON completo, incluso STOP, o el error de descarga. Todavía no hay comprobación física de enlaces, sistema de archivos, contrato Chronicle ni limpieza. El preflight es evidencia aportada por el usuario, no una ejecución observada de forma independiente. No se modifica producto ni se promueve candidata. M0 INCOMPLETE / authorization NOT_EVALUATED / protected effects STOP / UNKNOWN-STOP.
