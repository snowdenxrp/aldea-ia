# Chronicle R1 · resultado físico y diagnóstico de permisos

29 de diciembre de 2026. Recibo comunicado por Kevin desde su POCO X7 Pro después de ejecutar el [paquete fijado](https://github.com/snowdenxrp/aldea-ia/commit/6d76a41fbf6cb5ad50370242ffefc7bf68110d48). La terminal reportó la comprobación SHA-256 como OK. El recibo original se conserva en [TERMUX_RECEIPT_2026-12-29.json](TERMUX_RECEIPT_2026-12-29.json).

| Campo | Observación comunicada |
| --- | --- |
| SHA producto | 128828afad2d93bd973413d0a54975f46ebe19f3 |
| Dispositivo y arquitectura | rodin, android, arm64 |
| Node | v26.4.0 |
| Sistema de archivos | f2fs, f2f52010 |
| Fuentes verificadas | 6 |
| Resultado | STOP |
| Fase y código | link, EACCES |
| Limpieza informada | OK |
| Duración informada | 87 ms |

El resultado coincide con el paquete, el SHA y el entorno esperado. El verificador existente devolvió STOP_INCOMPLETE_OR_MISMATCH al recibir este JSON. Es el resultado esperado para un ensayo que se detuvo. No se completó la prueba de colisión ni el contrato del almacén. Este recibo aportado por el propietario no es una autenticación independiente del dispositivo.

## Adjudicación

La compatibilidad de la publicación propuesta no quedó demostrada. El grupo de operaciones bajo la etiqueta link comprende escribir el archivo de origen, enlazar, consultar metadatos, retirar el primer nombre, leer y volver a consultar metadatos. El primer recibo no identificaba la llamada exacta que devolvió EACCES. El resultado del diagnóstico posterior aparece al final de este documento. No atribuir el resultado a una política de Android, a F2FS ni a Node sin discriminar primero la operación fallida.

No promover la rama experimental ni convertir el resultado Linux en aceptación Android. El mecanismo de publicación del producto mantiene la obligación de detenerse ante incertidumbre. No intentar root, cambios de permisos del sistema, desactivación de controles ni mover el almacén a rutas compartidas para obtener un resultado favorable.

## Único diagnóstico siguiente

Este ensayo mínimo separa las llamadas de la fase fallida. Se ejecuta manualmente desde el mismo Termux, sin red ni dependencias. Solo trabaja dentro de un directorio nuevo en HOME y lo retira al terminar. No se instala nada ni se toca una instancia real. El resultado local en Linux Node v24.24.0 fue OK, cleanup OK; el directorio temporal padre quedó vacío. Esto no acredita Android.

```bash
NODE_OPTIONS= node --input-type=module <<'JS'
import fs from 'node:fs/promises';
import path from 'node:path';
let root, phase = 'mkdtemp';
const report = { node: process.version, status: 'STOP', cleanup: 'NOT_STARTED' };
try {
  root = await fs.mkdtemp(path.join(await fs.realpath(process.env.HOME), '.nexo-link-check-'));
  const temp = path.join(root, 'temp');
  phase = 'mkdir'; await fs.mkdir(temp);
  const a = path.join(temp, '.owner.tmp');
  const b = path.join(temp, 'owner.json');
  phase = 'writeFile'; await fs.writeFile(a, 'synthetic', {flag:'wx', mode:0o600});
  phase = 'link'; await fs.link(a,b);
  phase = 'stat-source'; const first = await fs.stat(a,{bigint:true});
  phase = 'stat-link'; const second = await fs.stat(b,{bigint:true});
  phase = 'identity';
  if (first.ino !== second.ino || first.dev !== second.dev || second.nlink !== 2n) throw new Error('IDENTITY');
  phase = 'unlink-source'; await fs.unlink(a);
  phase = 'readFile'; const bytes = await fs.readFile(b,'utf8');
  phase = 'stat-after-unlink'; const last = await fs.stat(b,{bigint:true});
  phase = 'content';
  if (bytes !== 'synthetic' || last.nlink !== 1n) throw new Error('CONTENT');
  report.status = 'OK';
} catch(e) {
  report.failure = {phase, code:e.code || e.message, syscall:e.syscall || null};
} finally {
  if (root) {
    try { await fs.rm(root,{recursive:true,force:false}); report.cleanup = 'OK'; }
    catch(e) { report.cleanup = e.code || 'UNKNOWN'; report.status = 'STOP'; }
  }
}
console.log(JSON.stringify(report));
JS
```

Si vuelve a aparecer EACCES, conservar la fase y syscall comunicadas y revisar el diseño según la operación exacta. No repetir la suite completa ni modificar el producto sin una hipótesis nueva y una solución compatible con el perfil autorizado. Si el diagnóstico mínimo pasa, comparar con las diferencias del ensayo inicial antes de concluir nada.

Las diez ejecuciones CI anteriores de 128828afad2d permanecen como evidencia Linux. R1 y la incorporación a la siguiente candidata quedan pendientes. B2/B3 y D14/D16 globales permanecen abiertos. M0 INCOMPLETE / authorization NOT_EVALUATED / protected effects STOP / UNKNOWN-STOP.


## Actualización · resultado del diagnóstico por llamada

El propietario informó la salida del ensayo mínimo de este documento. Se conserva literalmente el JSON en [TERMUX_LINK_RECEIPT_2026-12-29.json](TERMUX_LINK_RECEIPT_2026-12-29.json). Node v26.4.0, status STOP, cleanup OK, phase link, code EACCES, syscall link.

**La llamada de enlace físico quedó identificada.** El ensayo llegó a la llamada `fs.link` tras crear el directorio y escribir el archivo sintético. La terminal informó EACCES en esa llamada. La comprobación de identidad, las operaciones posteriores a la creación del enlace y el contrato completo no llegaron a ejecutarse. El resultado es evidencia comunicada por el propietario del entorno probado. No acredita por sí solo una causa de nivel de kernel, una política específica de Android ni una limitación universal de F2FS.

La corrección experimental requiere precisamente ese mecanismo para publicar el propietario. Se mantiene como evidencia Linux y queda sin aceptación para R1 en el POCO. No repetir este ensayo sin una hipótesis distinta, no cambiar permisos ni trasladar el almacén real. No sustituir el enlace por una escritura directa ni por otra operación que pueda reemplazar inadvertidamente un registro.

Siguiente misión de ingeniería: evaluar una representación de publicación compatible con las operaciones permitidas en Termux, con visibilidad completa, exclusión del reemplazo y conservación de los residuos inciertos; revisar compatibilidad de datos y contratos. Toda propuesta debe incluir oráculos y pruebas sintéticas en el mismo HOME. La selección y el cambio de producto quedan pendientes. RC4, main y la corrección experimental se conservan.
