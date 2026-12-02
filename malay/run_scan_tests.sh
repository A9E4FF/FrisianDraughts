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

echo "== net transfer (roadmap 1.8): Frisian net as the Malay net against material only, equal depth"
cd ../scan
CXXF="-std=c++14 -fno-rtti -O2 -mpopcnt -mbmi2 -pthread -Isrc"
g++ $CXXF -Deval=eval_new -Deval_init=eval_init_new -c -o "$OUT/eval_new.o" src/eval.cpp
g++ $CXXF -o "$OUT/malay_match" ../malay/malay_match.cpp "$OUT/eval_new.o" $(ls src/*.cpp | grep -v 'main.cpp\|eval.cpp')
for v in frisian malay; do
  echo "$v:"; "$OUT/malay_match" --openings tools/frisian_book_6-14_60.txt --games 100 --depth 6 --seed 7 --variant $v 2>&1 | tail -1
done

echo "== notation and hub round trips (roadmap 1.5)"
g++ $CXXF -o "$OUT/scan_malay_notation" ../malay/scan_malay_notation.cpp $(ls src/*.cpp | grep -v '/main.cpp')
"$OUT/scan_malay_notation" 300 5

echo "== baseline games (roadmap 1.6): engine plays itself, every position checked in the reference"
"$OUT/scan_malay_walk" play 1000 21 "$OUT/play1000.txt" 4
cd ../malay
python3 check_walk.py "$OUT/play1000.txt"

echo "== blockade term (EVAL.md): net + blockade against net only, equal depth, 100 games"
cd ../scan
"$OUT/malay_match" --openings tools/frisian_book_6-14_60.txt --games 100 --depth 6 --seed 11 --variant malay --vs net 2>&1 | tail -1
