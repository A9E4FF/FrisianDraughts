#!/bin/sh
# Build Scan with the Malay variant and check it against malay_ref.py.  Run from this folder.
# Needs g++ and python3.  Outputs go to $OUT (default /tmp/malay_scan_tests).
set -e
OUT=${OUT:-/tmp/malay_scan_tests}
mkdir -p "$OUT"
SRC=../scan/src
g++ -std=c++14 -fno-rtti -O2 -mpopcnt -mbmi2 -pthread -I$SRC -o "$OUT/scan_malay_walk" scan_malay_walk.cpp $(ls $SRC/*.cpp | grep -v '/main.cpp')

cd ../scan   # Scan reads scan.ini and data/ from the scan folder
echo "== Frisian anchor: Frisian rules, perft must be 9 81 658 3874 21265 102431"
"$OUT/scan_malay_walk" perft 6 frisian
echo "== Malay perft (reference: 9 25 128 606 3091 15744)"
"$OUT/scan_malay_walk" perft 6
echo "== random games with Scan's generator, every position replayed in the reference"
"$OUT/scan_malay_walk" walk 300 4242 "$OUT/walk_malay.txt"
cd ../malay
python3 check_walk.py "$OUT/walk_malay.txt"
cd ../scan
"$OUT/scan_malay_walk" walk 150 99 "$OUT/walk_frisian.txt" frisian
cd ../malay
python3 check_walk.py "$OUT/walk_frisian.txt" --frisian
echo "== mutation check: Frisian positions against the Malay reference must mismatch"
if python3 check_walk.py "$OUT/walk_frisian.txt" > /dev/null; then echo "MUTATION NOT CAUGHT"; exit 1; else echo "caught"; fi
