# D14-B01-R1-PREALLOCATION-14
Owner-reported receipt 2026-12-31. Base bc1447a69a6ac29654990e9933002304fa4942c8. Scratch files only.
```
MISSION=D14-B01-R1-PREALLOCATION-14
LAB=/data/data/com.termux/files/home/d14-reserve-inYSXt
TOOL_VERSION:
fallocate from util-linux 2.42.1
FILESYSTEM:
  File: "/data/data/com.termux/files/home/d14-reserve-inYSXt"
    ID: fe4300000000 Namelen: 255     Type: f2fs
Block size: 4096       Fundamental block size: 4096
Blocks: Total: 58979064   Free: 12063101   Available: 11928884
Inodes: Total: 12812797   Free: 11928884
LOGICAL_RESIZE:
logical=16777216 blocks=0 unit=512
PREALLOCATION:
logical=16777216 blocks=32808 unit=512
TOTAL_ALLOCATED:
0       /data/data/com.termux/files/home/d14-reserve-inYSXt/logical.bin
16404   /data/data/com.termux/files/home/d14-reserve-inYSXt/reserved.bin
16408   /data/data/com.termux/files/home/d14-reserve-inYSXt
MEASUREMENT_COMPLETE
EVIDENCE_DIRECTORY=/data/data/com.termux/files/home/d14-reserve-inYSXt
EXIT_CODE=0
```
truncate -s 16777216 versus fallocate -l 16777216 in fresh HOME directory. Allocated 0 versus 16797696 bytes; overhead 20480 bytes (0.1220703125%). Same logical length. Observed preallocation supported for this invocation, not a guarantee of all future writes or physical media occupancy. No write/readback, exhaustion, durability, aggregate resource, memory or independent observation test. No product execution or changes. Directory retained. B01 component MEASURED LIMITED; integrated B01/B02 UNKNOWN. Next bounded discriminator: ordinary in-range write and readback on retained scratch file, without exhaustion, compare allocation before/after. No repeated baseline. M0 INCOMPLETE; authorization NOT_EVALUATED; protected effects STOP.
