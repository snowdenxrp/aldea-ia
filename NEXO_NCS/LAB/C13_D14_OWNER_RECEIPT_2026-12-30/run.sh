#!/bin/bash
set -eu
umask 077
test ! -e logs/exit
root=$PWD
cd combined
set +e
env -i PATH="$(dirname "$(command -v node)"):/usr/bin:/bin" HOME="$root/home" TMPDIR="$root/tmp" NODE_OPTIONS=--disable-warning=PERM0002 timeout 180s node --permission --allow-fs-read="$PWD" --allow-fs-read="$root/tmp" --allow-fs-write="$root/tmp" --allow-child-process tests/nexo/chronicle-runtime.test.mjs > "$root/logs/out" 2> "$root/logs/err"
status=$?
set -e
cd "$root"
echo "$status" > logs/exit
cat logs/out logs/err
exit "$status"
