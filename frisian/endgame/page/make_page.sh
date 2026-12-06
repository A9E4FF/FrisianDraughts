#!/bin/sh
# Rebuild the local page frisian_2v1_endgames.html (about 6 minutes on 4 cores: 2v1 for 10x10 to
# 16x16, 3v1 for 14x14 and 16x16).  Usage: sh make_page.sh [OUT.html]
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
for n in 14 16; do   # 16x16: about 4 minutes, 1.2 GB of memory
  K3V1_EXPORT="$T/v3_$n.bin" "$T/k3v1" $n "$T/v$n.bin" "$T/ex3_$n.txt" > "$T/res3_$n.txt"
  gzip -9 -f "$T/v3_$n.bin"
  python3 -I "$HERE/k3info.py" "$T/ex3_$n.txt" "$T/res3_$n.txt" "$T/k3info_$n.json"
  ARGS="$ARGS t3_$n=$T/v3_$n.bin.gz k3info_$n=$T/k3info_$n.json"
done
python3 -I "$HERE/build_page.py" "${1:-$HERE/frisian_2v1_endgames.html}" $ARGS
