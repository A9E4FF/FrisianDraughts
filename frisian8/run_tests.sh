#!/usr/bin/env sh
# Checks for the 8 x 8 Frisian engine.
#  1. perft from the start position against frisian_ref.py (the Python reference)
#  2. random playouts: every legal move list must match the reference, and every
#     notation must be unique within its position
set -e
cd "$(dirname "$0")"
WORK="${WORK:-${TMPDIR:-/tmp}/frisian8_tests}"
mkdir -p "$WORK"
g++ -O2 -std=c++14 -Wall -Wextra engine8.cpp -o "$WORK/engine8"
python3 frisian_ref.py perft 8 6 > "$WORK/ref_perft.txt"
"$WORK/engine8" perft 6 > "$WORK/eng_perft.txt"
for d in 1 2 3 4 5 6; do
  r=$(grep "depth $d " "$WORK/ref_perft.txt" | awk '{print $NF}')
  e=$(grep "depth $d " "$WORK/eng_perft.txt" | awk '{print $NF}')
  [ "$r" = "$e" ] || { echo "perft depth $d: reference $r, engine $e"; exit 1; }
done
echo "perft 1-6 agree with the reference: $(tail -1 "$WORK/eng_perft.txt")"
for seed in 1 2; do
  python3 frisian_ref.py playouts 8 400 $seed "$WORK/playouts_$seed.txt" > /dev/null
  "$WORK/engine8" check "$WORK/playouts_$seed.txt"
done
