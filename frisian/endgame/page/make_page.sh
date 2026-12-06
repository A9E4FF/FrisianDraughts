#!/bin/sh
# Rebuild the local page frisian_2v1_endgames.html (about 15 s, 10x10 to 16x16).  Usage: sh make_page.sh [OUT.html]
set -e
HERE=$(cd "$(dirname "$0")" && pwd)
T=${TMPDIR:-/tmp}/k2v1_page; mkdir -p "$T"
g++ -O2 -o "$T/k2v1" "$HERE/../k2v1.cpp"
ARGS=""
for n in 10 12 14 16; do
  K2V1_EXPORT="$T/v$n.bin" "$T/k2v1" $n > /dev/null
  ARGS="$ARGS $n=$T/v$n.bin"
done
python3 -I "$HERE/build_page.py" "${1:-$HERE/frisian_2v1_endgames.html}" $ARGS
