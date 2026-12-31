# D14-R1-RESOURCE-BASELINE-01
Captura de referencia OWNER-REPORTED, 2026-12-31T10:54:49-06:00. Base 1473f5a618c7b15d19d2c10ac26c7e69c533f808. Publicación documental autorizada por el propietario.
## Entorno
API 37.
Fingerprint literal: POCO/rodin_global/rodin:17/CP2A.260605.016/OS4.0.2.0.XOJMIXM:user/release-keys
Node v26.4.0.
## Salida original de recursos
```
df -k "$HOME"
Filesystem       1K-blocks      Used Available Use% Mounted on
/dev/block/dm-67 235916256 188366996  47012392  81% /data/user/0
df -i "$HOME"
Filesystem         Inodes   IUsed    IFree IUse% Mounted on
/dev/block/dm-67 12812797 1059699 11753098    9% /data/user/0
stat -f "$HOME"
  File: "/data/data/com.termux/files/home"
    ID: fe4300000000 Namelen: 255     Type: f2fs
Block size: 4096       Fundamental block size: 4096
Blocks: Total: 58979064   Free: 11887315   Available: 11753098
Inodes: Total: 12812797   Free: 11753098
head -n 8 /proc/meminfo
MemTotal:        7483620 kB
MemFree:          101888 kB
MemAvailable:    2232568 kB
Buffers:            1752 kB
Cached:          2000864 kB
SwapCached:        31536 kB
Active:          1386256 kB
Inactive:        2166336 kB
ulimit -a
real-time non-blocking time  (microseconds, -R) unlimited
core file size              (blocks, -c) 0
data seg size               (kbytes, -d) unlimited
scheduling priority                 (-e) 40
file size                   (blocks, -f) unlimited
pending signals                     (-i) 28256
max locked memory           (kbytes, -l) 64
max memory size             (kbytes, -m) unlimited
open files                          (-n) 32768
pipe size                (512 bytes, -p) 8
POSIX message queues         (bytes, -q) 819200
real-time priority                  (-r) 0
stack size                   (kbytes, -s) 8192
cpu time                   (seconds, -t) unlimited
max user processes                  (-u) 28256
virtual memory              (kbytes, -v) unlimited
file locks                          (-x) unlimited
```
## Adjudicación
Disponibilidad observada: 48140689408 bytes (44.83 GiB); MemAvailable 2232568 KiB (2.13 GiB). Valores instantáneos, no reservas ni cotas garantizadas. Los límites reportados por shell no acreditan límites efectivos de todos los procesos ni disponibilidad física. Bloque filesystem no equivale a página de memoria. No se midieron costes transitorios ni consumo de Nexo. A04/B01 UNKNOWN; G02 evidencia parcial. No repetir captura para el mismo expediente. M0 INCOMPLETE; authorization NOT_EVALUATED; protected effects STOP. Sin cambios de producto, gates, STATUS, main ni workflows.
