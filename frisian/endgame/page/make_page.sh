#!/bin/sh
# Rebuild the local page frisian_2v1_endgames.html (a few seconds).  Usage: sh make_page.sh [OUT.html]
set -e
HERE=$(cd "$(dirname "$0")" && pwd)
T=${TMPDIR:-/tmp}/k2v1_page; mkdir -p "$T"
g++ -O2 -o "$T/k2v1" "$HERE/../k2v1.cpp"
K2V1_EXPORT="$T/v12.bin" "$T/k2v1" 12 > /dev/null
K2V1_EXPORT="$T/v10.bin" "$T/k2v1" 10 > /dev/null
python3 -I "$HERE/build_page.py" "$T/v12.bin" "$T/v10.bin" "${1:-$HERE/frisian_2v1_endgames.html}"
