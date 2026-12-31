# D14-A04-RC5-TRANSIENT-COST-08
Owner-reported Termux receipt, 2026-12-31T19:19:23.199Z. RC5 80534d5dfbfe862b78db4727c225aa7bc789365d; preceding preflight reported clean checkout and instrument SHA256 a7a5300b98ee22d229440a77b2e6e7c9b6afe3287eb30701a98db762cfd170b0 OK. Instrument 06 preserved at preceding checkpoint cf19c4ab2e65150929a5808624ed1b68d9ca1665. No independent device access.

## Receipt
```
LAB=/data/data/com.termux/files/home/d14-transient-8Dwhms
MISSION=D14-A04-RC5-TRANSIENT-COST-08
{"mission":"D14-A04-RC5-CONTINUITY-UPDATE-06","date":"2026-12-31T19:19:23.199Z","node":"v26.4.0","filesystem":"f2f52010","blockSize":4096,"baseline":{"rss":53129216,"heapTotal":8523776,"heapUsed":5006856,"external":2230847,"arrayBuffers":137679}}
{"phase":"initial-reference","revision":0,"logicalBytes":283,"allocatedBytes":4096,"memory":{"rss":53391360,"heapTotal":8785920,"heapUsed":5355560,"external":2245531,"arrayBuffers":148247},"maxRssKiB":52140}
{"phase":"update-10","revision":1,"logicalBytes":1147,"allocatedBytes":4096,"memory":{"rss":53915648,"heapTotal":9048064,"heapUsed":5764968,"external":2388525,"arrayBuffers":291241},"maxRssKiB":52652}
{"phase":"update-100","revision":2,"logicalBytes":8977,"allocatedBytes":12288,"memory":{"rss":56426496,"heapTotal":10358784,"heapUsed":5994456,"external":2381385,"arrayBuffers":284101},"maxRssKiB":57260}
{"phase":"update-1000","revision":3,"logicalBytes":88177,"allocatedBytes":90112,"memory":{"rss":67727360,"heapTotal":14815232,"heapUsed":6907040,"external":2398255,"arrayBuffers":300971},"maxRssKiB":66140}
{"phase":"final-readback","revision":3,"logicalBytes":88177,"allocatedBytes":90112,"memory":{"rss":68251648,"heapTotal":16388096,"heapUsed":9460320,"external":2365261,"arrayBuffers":237770},"maxRssKiB":66652}
FUNCTIONAL_ASSERTIONS_COMPLETE
SAMPLES=15
OBSERVED_PEAK_KIB=99
FINAL_STORAGE:
88      /data/data/com.termux/files/home/d14-transient-8Dwhms/data/continuity.json
92      /data/data/com.termux/files/home/d14-transient-8Dwhms/data
INSTRUMENT_EXIT_CODE=0
EVIDENCE_DIRECTORY=/data/data/com.termux/files/home/d14-transient-8Dwhms
```
## Scope
Periodic du -sk on synthetic data directory, requested sleep 20 ms, 15 successful samples, actual intervals unknown. Peak 99 KiB vs final 92 KiB, difference 7 KiB (7.61%). Non-atomic traversal, no per-sample inventory, no exact transient attribution or upper bound. Output log and sampler resource costs excluded. Final canonical 88 KiB allocated, 88177 logical bytes. Process maxRSS 66652 KiB; final minus baseline RSS 15122432 bytes. Functional assertions completed, exit 0. Directory retained, cleanup not performed. No independent R3 observer, durability or reserve proof. No repeat identical sampling. A04 MEASURED LIMITED; B01 UNKNOWN; M0 INCOMPLETE; authorization NOT_EVALUATED; protected effects STOP.
