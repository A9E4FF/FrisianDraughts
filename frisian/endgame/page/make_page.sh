#!/bin/sh
# Rebuild the local page frisian_2v1_endgames.html (about 2 minutes on 4 cores: 2v1 for 10x10 to
# 16x16, 3v1 for 14x14).  Usage: sh make_page.sh [OUT.html]
set -e
HERE=$(cd "$(dirname "$0")" && pwd)
T=${TMPDIR:-/tmp}/k2v1_page; mkdir -p "$T"
g++ -O2 -o "$T/k2v1" "$HERE/../k2v1.cpp"
g++ -O2 -fopenmp -o "$T/k3v1" "$HERE/../k3v1.cpp"
ARGS=""
for n in 10 12 14 16; do
  K2V1_EXPORT="$T/v$n.bin" "$T/k2v1" $n > /dev/null
  ARGS="$ARGS $n=$T/v$n.bin"
done
K3V1_EXPORT="$T/v3_14.bin" "$T/k3v1" 14 "$T/v14.bin" "$T/ex3_14.txt" > "$T/res3_14.txt"
gzip -9 -f "$T/v3_14.bin"
python3 -I "$HERE/k3info.py" "$T/ex3_14.txt" "$T/res3_14.txt" "$T/k3info.json"
python3 -I "$HERE/build_page.py" "${1:-$HERE/frisian_2v1_endgames.html}" $ARGS t3="$T/v3_14.bin.gz" k3info="$T/k3info.json"
