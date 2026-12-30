#!/bin/bash
set -eu
umask 077
mkdir -p home tmp
test ! -e results.json
env -i PATH=/usr/bin:/bin HOME="$PWD/home" TMPDIR="$PWD/tmp" timeout 100s "$(command -v python3)" -I -B lab.py > results.json 2> stderr.txt
test ! -s stderr.txt
