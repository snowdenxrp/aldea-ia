#!/bin/bash
set -eu
umask 077
test ! -e logs/cross-exit
set +e
env -i PATH=/usr/bin:/bin HOME="$PWD/cross-home" TMPDIR="$PWD/cross-tmp" timeout 60s "$(command -v node)" --permission --allow-fs-read="$PWD/combined" --allow-fs-read="$PWD/cross.mjs" --allow-fs-read="$PWD/cross-tmp" --allow-fs-write="$PWD/cross-tmp" cross.mjs >logs/cross-out 2>logs/cross-err
status=$?
set -e
echo "$status" >logs/cross-exit
cat logs/cross-err
if test "$status" = 0; then python3 verify.py >logs/independent.json; cat logs/independent.json; fi
exit "$status"
