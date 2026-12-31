# D14-A04-RC5-CONTINUITY-COST-04
Base cad79b4149e5a11f4845a3840ec6fea2ef973426. Owner-reported R1 execution, RC5 80534d5dfbfe862b78db4727c225aa7bc789365d, Android 17.
## Original output
```jsonl
{"mission":"D14-A04-RC5-CONTINUITY-COST-04","date":"2026-12-31T18:32:03.059Z","node":"v26.4.0","filesystemType":"f2f52010","blockSize":4096,"baseline":{"rss":53755904,"heapTotal":9048064,"heapUsed":5235208,"external":2327300,"arrayBuffers":137894}}
{"phase":"initialize","logicalBytes":283,"allocatedBytes":4096,"memory":{"rss":54149120,"heapTotal":9048064,"heapUsed":5589072,"external":2341986,"arrayBuffers":148464},"maxRssKiB":52880}
{"phase":"readback","logicalBytes":283,"allocatedBytes":4096,"memory":{"rss":54411264,"heapTotal":9310208,"heapUsed":5844008,"external":2513627,"arrayBuffers":289898},"maxRssKiB":53136}
FUNCTIONAL_ASSERTIONS_COMPLETE
TEMP_CLEANUP_COMPLETE
EXIT_CODE=0
```
## Scope
Exact HEAD and clean status checked by shell set -eu. Imported createNexoContinuityStoreForTest from tests/nexo/support/continuity-test-support.mjs. Fresh HOME/d14-continuity- directory, empty NEXO_OPERATIONAL_CONTINUITY schemaVersion 1 snapshot with five empty collections. initialize committed; reopened loadCurrent loaded and snapshot deepEqual. statfs F2FS, block size 4096. File stat and process memory sampled after operations; RSS delta 655360 bytes, cumulative maxRSS 53136 KiB. Cleanup reported and exit 0. No script hash, independent observer, update measurement, transient peak disk measurement or durability proof. Functional assertions PASS only for this execution. Separate processes and different workloads from Chronicle baseline; do not sum RSS as integrated measurement. Do not repeat baseline. A04/B01 integrated UNKNOWN.
M0 INCOMPLETE; authorization NOT_EVALUATED; protected effects STOP.
