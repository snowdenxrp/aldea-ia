# D14-A04-R1-PHYSICAL-01
Base a7ecc6b3e380569bcb5aad8a0ed10e29c92ab400. Owner-authorized documentary preservation. Owner-reported Termux output, not independently acquired. Earlier environment baseline 5513b340ba5cb2d97e8b4a608af6eace21321fcc; Android 17 API37, F2FS HOME, Node v26.4.0. Actual temporary directory filesystem not independently checked in this run.
## Original result lines
```jsonl
{"mission":"D14-A04-R1-PHYSICAL-01","date":"2026-12-31T17:31:04.586Z","node":"v26.4.0","platform":"android","arch":"arm64"}
{"targetMiB":1,"logicalBytes":1048576,"allocatedBytes":1048576,"before":{"rss":51556352,"heapTotal":7213056,"heapUsed":4921056,"external":2079543,"arrayBuffers":138698},"afterSerialize":{"rss":55398400,"heapTotal":9842688,"heapUsed":6399528,"external":2079583,"arrayBuffers":137474},"afterWrite":{"rss":55398400,"heapTotal":9842688,"heapUsed":6419888,"external":3126935,"arrayBuffers":1186050},"processMaxRssKiB":55084}
{"targetMiB":16,"logicalBytes":16777216,"allocatedBytes":16797696,"before":{"rss":55398400,"heapTotal":9842688,"heapUsed":6451400,"external":3126935,"arrayBuffers":1186050},"afterSerialize":{"rss":90529792,"heapTotal":43929600,"heapUsed":39928688,"external":2078359,"arrayBuffers":137474},"afterWrite":{"rss":107307008,"heapTotal":43929600,"heapUsed":39931328,"external":18855575,"arrayBuffers":16914690},"processMaxRssKiB":104792}
{"targetMiB":32,"logicalBytes":33554432,"allocatedBytes":33591296,"before":{"rss":107307008,"heapTotal":43929600,"heapUsed":39936048,"external":18855575,"arrayBuffers":16914690},"afterSerialize":{"rss":155660288,"heapTotal":91373568,"heapUsed":87612000,"external":18834152,"arrayBuffers":16914690},"afterWrite":{"rss":189214720,"heapTotal":91373568,"heapUsed":87614920,"external":52388584,"arrayBuffers":50469122},"processMaxRssKiB":184780}
TEMP_CLEANUP_COMPLETE
```
## Method
One Node process, sequential 1/16/32 MiB JSON documents, content x repeated MiB*1048576-14, JSON.stringify, writeFileSync wx, stat blocks*512, memoryUsage before/after serialization/after write, resourceUsage maxRSS cumulative. mkdtemp under os.tmpdir; unlink each file and finally remove owned directory. No fsync, no RC5 invocation, no concurrent documents, no independent observer, no script hash or explicit shell exit receipt. Cleanup marker reported, not independently verified.
## Adjudication
Allocated minus logical: 0, 20480, 36864 bytes. Final RSS 189214720 bytes; initial 51556352; delta 137658368 bytes. Maximum reported RSS 184780 KiB. Sequential observations are not independent per-size peaks. Allocated blocks are not total physical device cost. No guaranteed reserve or integrated PASS. A04 UNKNOWN; B01 UNKNOWN. Next measurement should isolate processes and measure coexistence of synthetic documents and temporary copies, with filesystem identity and explicit exit receipt. Do not repeat this acquisition.
M0 INCOMPLETE; authorization NOT_EVALUATED; protected effects STOP.
