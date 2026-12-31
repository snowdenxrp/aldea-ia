# D14-A04-CONTROL-COST-09
Owner-reported read-only inventory, 2026-12-31, following mission 08 checkpoint 3ccecbb6d1372927599ab214a4cd9ed69efb7b93. No rerun.
```
MISSION=D14-A04-CONTROL-COST-09
FILESYSTEM:
  File: "/data/data/com.termux/files/home/d14-transient-8Dwhms"
    ID: fe4300000000 Namelen: 255     Type: f2fs
Block size: 4096       Fundamental block size: 4096
Blocks: Total: 58979064   Free: 12071739   Available: 11937522
Inodes: Total: 12812797   Free: 11937522
RESIDUAL_INVENTORY:
type=directory logical=3452 blocks=7 unit=512 name=/data/data/com.termux/files/home/d14-transient-8Dwhms
type=directory logical=3452 blocks=7 unit=512 name=/data/data/com.termux/files/home/d14-transient-8Dwhms/data
type=regular file logical=88177 blocks=176 unit=512 name=/data/data/com.termux/files/home/d14-transient-8Dwhms/data/continuity.json
type=regular file logical=1306 blocks=8 unit=512 name=/data/data/com.termux/files/home/d14-transient-8Dwhms/result.jsonl
ALLOCATED_STORAGE:
88      /data/data/com.termux/files/home/d14-transient-8Dwhms/data/continuity.json
92      /data/data/com.termux/files/home/d14-transient-8Dwhms/data
4       /data/data/com.termux/files/home/d14-transient-8Dwhms/result.jsonl
99      /data/data/com.termux/files/home/d14-transient-8Dwhms
RECEIPT_SHA256:
5de19b9765e52b4490d99dfdb98eecfd75e169dc0e48bd287df164275dba4655  /data/data/com.termux/files/home/d14-transient-8Dwhms/result.jsonl
INVENTORY_COMPLETE
EXIT_CODE=0
```
Allocated sum: 90112 canonical + 7168 directories + 4096 log = 101376 bytes (99 KiB). Data subtree 93696 bytes (91.5 KiB, du rounded 92). Sum of reported logical sizes 96387 bytes, not a payload size. Mission 08 peak 99 KiB refers to data subtree only, not entire lab. No attribution of transient control costs, no internal filesystem metadata accounting, no guaranteed reserve. Log digest owner-reported, not independently verified. Inventory not atomic. Lab retained. A04 MEASURED LIMITED; B01 UNKNOWN; R3 BLOCKING; M0 INCOMPLETE; authorization NOT_EVALUATED; protected effects STOP. No repeat inventory absent specific delta.
