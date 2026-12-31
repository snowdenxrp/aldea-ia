# D14-A04-RC5-CONTINUITY-UPDATE-06
Base efe15a8e469752c5189a7c99e00647b2b01d7269. Owner-reported R1 Android 17, exact RC5 80534d5dfbfe862b78db4727c225aa7bc789365d.
## Original output
```
INSTRUMENT=/data/data/com.termux/files/home/d14-update-WHBv9d/measure.mjs
a7a5300b98ee22d229440a77b2e6e7c9b6afe3287eb30701a98db762cfd170b0  /data/data/com.termux/files/home/d14-update-WHBv9d/measure.mjs
{"mission":"D14-A04-RC5-CONTINUITY-UPDATE-06","date":"2026-12-31T19:06:41.691Z","node":"v26.4.0","filesystem":"f2f52010","blockSize":4096,"baseline":{"rss":52682752,"heapTotal":8785920,"heapUsed":5158416,"external":2371421,"arrayBuffers":182369}}
{"phase":"initial-reference","revision":0,"logicalBytes":283,"allocatedBytes":4096,"memory":{"rss":53338112,"heapTotal":8785920,"heapUsed":5512688,"external":2386105,"arrayBuffers":192937},"maxRssKiB":52088}
{"phase":"update-10","revision":1,"logicalBytes":1147,"allocatedBytes":4096,"memory":{"rss":53862400,"heapTotal":9048064,"heapUsed":5925440,"external":2529098,"arrayBuffers":335930},"maxRssKiB":52600}
{"phase":"update-100","revision":2,"logicalBytes":8977,"allocatedBytes":12288,"memory":{"rss":57667584,"heapTotal":10358784,"heapUsed":6177192,"external":2477686,"arrayBuffers":284518},"maxRssKiB":57592}
{"phase":"update-1000","revision":3,"logicalBytes":88177,"allocatedBytes":90112,"memory":{"rss":67813376,"heapTotal":15339520,"heapUsed":7059040,"external":2494139,"arrayBuffers":300971},"maxRssKiB":67280}
{"phase":"final-readback","revision":3,"logicalBytes":88177,"allocatedBytes":90112,"memory":{"rss":68599808,"heapTotal":15863808,"heapUsed":8164440,"external":2453146,"arrayBuffers":229771},"maxRssKiB":67280}
FUNCTIONAL_ASSERTIONS_COMPLETE
DATA_CLEANUP_COMPLETE
INSTRUMENT_RETAINED
EXIT_CODE=0
```
## Scope
Exact HEAD and clean status checked by shell. Fresh HOME lab, separate data directory. Test Continuity store initialized empty, sequential commitIfCurrent with 10,100,1000 synthetic doNotRepeat entries (action synthetic_measurement, target lab-i), revisions 1,2,3 asserted; reopened revision and snapshot equality asserted. Data removed and absence checked. Instrument retained locally; reported hash not independently verified. RSS delta 15917056 bytes; maxRSS 67280 KiB. Final file allocation overhead 1935 bytes. Post-operation samples, no transient disk peak, concurrency, durability, independent observer or integrated capacity proof. Functional assertions PASS for this execution only. A04/B01 integrated UNKNOWN. Do not repeat.
M0 INCOMPLETE; authorization NOT_EVALUATED; protected effects STOP.
