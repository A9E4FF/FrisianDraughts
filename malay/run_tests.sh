#!/bin/sh
# Build the Malay C++ movegen and compare it with malay_ref.py.  Run from this folder.
set -e
OUT=${OUT:-/tmp/malay_tests}
mkdir -p "$OUT"
g++ -std=c++17 -O2 -Wall -Wextra -o "$OUT/movegen" malay_movegen.cpp

echo "== hand tests (reference)"
python3 test_malay.py | tail -1

echo "== Frisian anchor: switches off, 10x10 perft must equal Scan (9 81 658 3874 21265 102431)"
"$OUT/movegen" perft 10 6 --frisian > "$OUT/cpp_frisian.txt"
python3 malay_ref.py --frisian perft 10 6 > "$OUT/py_frisian.txt"
diff "$OUT/py_frisian.txt" "$OUT/cpp_frisian.txt"
cat "$OUT/cpp_frisian.txt"

echo "== Malay perft, C++ vs Python reference"
"$OUT/movegen" perft 10 6 > "$OUT/cpp_malay10.txt"
python3 malay_ref.py perft 10 6 > "$OUT/py_malay10.txt"
diff "$OUT/py_malay10.txt" "$OUT/cpp_malay10.txt"
cat "$OUT/cpp_malay10.txt"

echo "== random playouts, every position, all legal moves compared"
python3 malay_ref.py playouts 10 300 1010 "$OUT/play10.txt"
"$OUT/movegen" check "$OUT/play10.txt"
python3 malay_ref.py --frisian playouts 10 100 77 "$OUT/play10f.txt"
"$OUT/movegen" check "$OUT/play10f.txt" --frisian

echo "== 12x12 Malay playouts"
python3 malay_ref.py playouts 12 200 1212 "$OUT/play12.txt"
"$OUT/movegen" check "$OUT/play12.txt"

echo "== mutation check: Frisian engine on Malay positions must report mismatches"
if "$OUT/movegen" check "$OUT/play10.txt" --frisian > /dev/null; then echo "MUTATION NOT CAUGHT"; exit 1; else echo "caught"; fi
