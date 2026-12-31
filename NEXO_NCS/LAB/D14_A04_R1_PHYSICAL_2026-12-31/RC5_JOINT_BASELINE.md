# D14-A04-RC5-JOINT-COST-05
Base 10468dafdd97d53d1ea17f3199f6aec59311d51d. Owner-reported R1 Android 17 execution, exact RC5 80534d5dfbfe862b78db4727c225aa7bc789365d.
## Original output
```
5e41872c82b4b8b38dbeb15b8c6d088df809b0cd3f23894f5e52314b5a5ea68e  /data/data/com.termux/files/home/d14-joint-2doIWi/measure.mjs
{"mission":"D14-A04-RC5-JOINT-COST-05","date":"2026-12-31T18:33:35.067Z","node":"v26.4.0","filesystem":"f2f52010","blockSize":4096,"baseline":{"rss":55513088,"heapTotal":9310208,"heapUsed":6018392,"external":2679698,"arrayBuffers":254049}}
{"phase":"joint-initialize","chronicleBytes":94,"continuityBytes":283,"combinedLogicalBytes":377,"combinedAllocatedBytes":8192,"memory":{"rss":56823808,"heapTotal":10096640,"heapUsed":5983504,"external":2580336,"arrayBuffers":150571},"maxRssKiB":55492}
{"phase":"append-1024","chronicleBytes":1197,"continuityBytes":283,"combinedLogicalBytes":1480,"combinedAllocatedBytes":8192,"memory":{"rss":56823808,"heapTotal":10096640,"heapUsed":6221688,"external":2714752,"arrayBuffers":284987},"maxRssKiB":55492}
{"phase":"append-16384","chronicleBytes":17658,"continuityBytes":283,"combinedLogicalBytes":17941,"combinedAllocatedBytes":24576,"memory":{"rss":57085952,"heapTotal":10096640,"heapUsed":6515432,"external":2849168,"arrayBuffers":419403},"maxRssKiB":55748}
{"phase":"append-65536","chronicleBytes":83271,"continuityBytes":283,"combinedLogicalBytes":83554,"combinedAllocatedBytes":90112,"memory":{"rss":57479168,"heapTotal":10096640,"heapUsed":7317160,"external":3132391,"arrayBuffers":702626},"maxRssKiB":56132}
{"phase":"append-131072","chronicleBytes":214420,"continuityBytes":283,"combinedLogicalBytes":214703,"combinedAllocatedBytes":221184,"memory":{"rss":59052032,"heapTotal":11452416,"heapUsed":7833048,"external":3201455,"arrayBuffers":771690},"maxRssKiB":57668}
{"phase":"joint-readback","chronicleBytes":214420,"continuityBytes":283,"combinedLogicalBytes":214703,"combinedAllocatedBytes":221184,"memory":{"rss":61149184,"heapTotal":12337152,"heapUsed":9226496,"external":4178796,"arrayBuffers":1718824},"maxRssKiB":59716}
FUNCTIONAL_ASSERTIONS_COMPLETE
TEMP_CLEANUP_COMPLETE
EXIT_CODE=0
```
## Method and scope
Shell exact HEAD and clean status checks, fresh HOME directory, instrument SHA256 owner-reported, instrument deleted during cleanup; source bytes not independently recovered or hash verified. Same process real Chronicle and test Continuity store, empty Continuity snapshot, four sequential Chronicle appends of repeated x (1024,16384,65536,131072 bytes), readback content equality and empty Continuity snapshot equality. File stats sampled sequentially after operations, excludes script, directory metadata, temporary and control costs. RSS delta 5636096 bytes, maxRSS 59716 KiB, final allocation minus logical 6481 bytes. Readback highest reported cumulative maxRSS, not causal attribution. No Continuity updates, concurrent writes, independent observer, durability proof, peak transient allocation or integrated runtime. Functional assertions PASS only for this execution. A04/B01 integrated UNKNOWN. Do not repeat this baseline.
M0 INCOMPLETE; authorization NOT_EVALUATED; protected effects STOP.
