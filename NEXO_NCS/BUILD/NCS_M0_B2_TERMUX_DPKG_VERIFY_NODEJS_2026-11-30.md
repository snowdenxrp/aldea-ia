# NCS M0 — dpkg -V nodejs verification (2026-11-30)

## Owner-provided command and raw result

Command executed in Termux:

```sh
dpkg -V nodejs
```

Output: no output (empty; shell prompt returned).

## Interpretation

The local dpkg verification command reported no detected discrepancies for package files covered by the local dpkg verification metadata. This is consistent with the previously recorded local package receipt:

- executable owner: `nodejs`
- package version/revision: `26.4.0-1`
- architecture: `aarch64`
- executable path: `/data/data/com.termux/files/usr/bin/node`

This is a local consistency check only. It does **not** establish repository provenance/authenticity of the installed package, prove byte-for-byte identity with a specific official .deb archive, or prove the exact embedded `internal/fs/rimraf.js` source in the installed executable. The result is not evidence of R-OBJ/R-NAME or destructive-operation observability.

## Scope and safety

The command was read-only. No Node process was executed; no package was downloaded, installed, upgraded, or modified; no hashes, tracing, filesystem experiment, tests, or CI were run. No protected effect or commissioning occurred.

## Gate disposition

No gate changes. B2/P07-C remain UNKNOWN/BLOCKING; B3/P05 GAP/UNKNOWN/OPEN; P09 OPEN/NOT ENFORCED; O7 UNKNOWN/OPEN; O8 UNKNOWN; O9 PARTIAL; E2/E3 PARTIAL; mechanism NONE; `authorization: NOT_EVALUATED`; commissioning/protected effects STOP; NCS M0 INCOMPLETE.

## Next bounded step

If exact artifact identity is still necessary, first define a separate, reversible plan to obtain and compare the exact Termux `nodejs 26.4.0-1 aarch64` package payload against the installed executable. Do not infer authenticity from this dpkg verification result and do not execute Node or alter packages as part of this checkpoint.


## DELTA — RECIBO COMPLETO DE METADATOS DPKG NODEJS (2026-11-30)

El propietario ejecutó en Termux:

```sh
dpkg-query -s nodejs
```

Salida recibida:

```
Package: nodejs
Status: install ok installed
Installed-Size: 50488
Maintainer: Yaksh Bariya <thunder-coding@termux.dev>
Architecture: aarch64
Version: 26.4.0-1
Replaces: nodejs-current, nodejs-dev
Depends: libc++, openssl, c-ares, libicu, libsqlite, zlib, libffi
Recommends: npm
Suggests: clang, make, pkg-config, python
Breaks: nodejs-dev
Conflicts: nodejs-lts, nodejs-current
Description: Open Source, cross-platform JavaScript runtime environment
Homepage: https://nodejs.org/
```

Interpretación: la base de datos local de dpkg registra el paquete como instalado, versión/revisión `26.4.0-1`, arquitectura `aarch64`, con los metadatos, relaciones y mantenedor declarados arriba. El campo Maintainer y el dominio `termux.dev` son metadatos declarados por el paquete; esta consulta no autentica criptográficamente al publicador ni identifica el repositorio desde el que se obtuvo el artefacto. Tampoco demuestra identidad byte-a-byte entre el ejecutable instalado y un archivo `.deb` concreto.

Esta captura complementa —no repite ni sustituye— las capturas previas `dpkg-query -S`, `dpkg-query -W`, `dpkg-query -L` y `dpkg -V`.

Alcance: consulta de solo lectura. No se ejecutó Node; no se descargó, instaló, actualizó ni modificó ningún paquete; no se calcularon hashes ni se hicieron pruebas, tracing o experimentos de filesystem.

Gates sin cambio: B2/P07-C UNKNOWN/BLOCKING; NCS M0 INCOMPLETE; no se declara PASS ni se promueve ningún gate.

Siguiente paso documental propuesto, sujeto a checkpoint y revisión: consultar la política local de APT para conocer el origen/candidato declarado para `nodejs`. Esa consulta tampoco demostraría por sí sola la procedencia histórica del paquete ya instalado.


## DELTA — POLÍTICA APT ACTUAL DE NODEJS (2026-11-30)

El propietario ejecutó en Termux:

```sh
apt-cache policy nodejs
```

Salida íntegra:

```
nodejs:
  Installed: 26.4.0-1
  Candidate: 26.13.1
  Version table:
     26.13.1 500
        500 https://mirror.nevacloud.com/applications/termux/termux-main stable/main aarch64 Packages
 *** 26.4.0-1 100
        100 /data/data/com.termux/files/usr/var/lib/dpkg/status
```

Interpretación: dpkg mantiene instalado `nodejs 26.4.0-1`; el índice APT actualmente configurado ofrece `26.13.1` como candidato desde `https://mirror.nevacloud.com/applications/termux/termux-main`, suite `stable/main`, arquitectura `aarch64`. La prioridad 100 corresponde al registro local instalado; la prioridad 500, al paquete disponible en el índice remoto configurado.

Límite de procedencia: esta salida identifica la fuente actualmente configurada que ofrece el candidato 26.13.1. **No identifica el repositorio histórico desde el que se descargó/instaló 26.4.0-1**, ni demuestra identidad byte-a-byte del paquete/binario ni autenticidad histórica. La coincidencia entre el candidato actual 26.13.1 y la versión observada en la receta Termux posterior no atribuye retroactivamente el paquete instalado a ese mirror.

La consulta es de solo lectura. No se ejecutó Node ni se descargó, instaló, actualizó o modificó ningún paquete; tampoco hubo hashes, tracing, pruebas ni experimentos de filesystem.

Gates sin cambio: B2/P07-C UNKNOWN/BLOCKING; NCS M0 INCOMPLETE; no PASS ni promoción.
