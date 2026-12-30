#!/bin/bash
set -eu
umask 077
test ! -e logs/negative-exit
set +e
env -i PATH=/usr/bin:/bin HOME="$PWD/negative-home" TMPDIR="$PWD/negative-tmp" timeout 60s "$(command -v node)" --permission --allow-fs-read="$PWD/combined" --allow-fs-read="$PWD/negative.mjs" --allow-fs-read="$PWD/negative-tmp" --allow-fs-write="$PWD/negative-tmp" negative.mjs > logs/negative-out 2> logs/negative-err
status=$?
echo "$status" > logs/negative-exit
cat logs/negative-out logs/negative-err
exit "$status"
