# D14-B01-R1-RESERVED-WRITE-15
Owner-reported receipt, 2026-12-31. Base 4b06cc97acb1b405943d39585ed387aa6b1a13f6. Retained scratch file from mission 14.
```
MISSION=D14-B01-R1-RESERVED-WRITE-15
{
  "logicalBefore": 16777216,
  "logicalAfter": 16777216,
  "allocatedBefore": 16797696,
  "allocatedAfter": 16797696,
  "allocatedDelta": 0,
  "sha256": "9fae9f8f5b897f2096ac6bc635306fd6e72a442dbebe06e2a50d42645d12b8b6",
  "readbackVerified": true
}
MEASUREMENT_COMPLETE
EXIT_CODE=0
```
Method: Node crypto.randomBytes(16 MiB), open retained HOME/d14-reserve-inYSXt/reserved.bin r+, writeFile, sync, close, readFile, deepEqual payload, stat before and after. SHA256 owner-reported, not independently verified. Observed equal logical lengths and allocated blocks, zero net allocation change. Sync returned successfully; no power-loss durability inference. No transient peak observation, capacity exhaustion, concurrency, independent observer, aggregate envelope or product execution. No mechanism selection or product changes. B01 preallocation/write component MEASURED LIMITED; integrated B01/B02 UNKNOWN. Do not repeat missions 13–15 without new obligation. M0 INCOMPLETE; authorization NOT_EVALUATED; protected effects STOP.
