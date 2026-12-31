# D14-A04-RC5-REAL-COST-03
Base 8ec1ad8c6398ed3906a23d29c4b7bbbe763356ed. Owner-reported R1 execution, Android 17, Node v26.4.0.
## Checkout receipt
Owner transcript: both existing repositories lacked RC5; aldea-ia had local modifications, ncs-m0 clean reported. New isolated checkout HOME/ncs-rc5-lab-nli4D9 fetched 3343 objects, 9.19 MiB transfer, 45M du, detached HEAD 80534d5dfbfe862b78db4727c225aa7bc789365d, empty status output, RC5_CHECKOUT_VERIFIED. Existing copies not modified by supplied commands.
## Original result
```jsonl
{"mission":"D14-A04-RC5-REAL-COST-03","date":"2026-12-31T17:45:23.105Z","node":"v26.4.0","baseline":{"rss":53616640,"heapTotal":9310208,"heapUsed":5038736,"external":2381866,"arrayBuffers":78290}}
{"phase":"initialize","logicalBytes":94,"allocatedBytes":4096,"memory":{"rss":53878784,"heapTotal":9310208,"heapUsed":5371480,"external":2383057,"arrayBuffers":81010},"maxRssKiB":52616}
{"phase":"append","logicalBytes":199,"allocatedBytes":4096,"memory":{"rss":54272000,"heapTotal":9572352,"heapUsed":5597536,"external":2517265,"arrayBuffers":215218},"maxRssKiB":53000}
{"phase":"readback","logicalBytes":199,"allocatedBytes":4096,"memory":{"rss":54403072,"heapTotal":9572352,"heapUsed":5626360,"external":2649169,"arrayBuffers":347122},"maxRssKiB":53128}
FUNCTIONAL_ASSERTIONS_COMPLETE
TEMP_CLEANUP_COMPLETE
EXIT_CODE=0
```
## Method and scope
Shell set -eu, exact HEAD and empty git status checks before Node heredoc. Imported real Chronicle store, created fresh HOME/d14-rc5- directory, initialize committed, append committed with operationKey d14-lab:sample and content Synthetic resource measurement, reopened store, asserted one entry and matching content. stat size and blocks*512, process memoryUsage and cumulative maxRSS after each phase. Finally removed owned directory. Owner reported exit 0 immediately after subshell. No independent observer or script SHA, no direct statfs in this run, no durability or transient allocation measurement. RSS delta 786432 bytes; maxRSS 53128 KiB. Low-volume Chronicle functional assertions PASS within this execution only. No Continuity measurement, no aggregate capacity guarantee, no integrated A04 PASS. Do not repeat baseline.
M0 INCOMPLETE; authorization NOT_EVALUATED; protected effects STOP.
