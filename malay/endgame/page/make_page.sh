#!/bin/sh
# Rebuild the local explorer page malay_kings_endgames.html from scratch (about 20 minutes on 4 cores, 4 GB of memory).
# Usage: sh make_page.sh [EGDIR]   (work folder for binaries and dumps, default /tmp/eg)
set -e
HERE=$(cd "$(dirname "$0")" && pwd)
EG=${1:-/tmp/eg}; mkdir -p "$EG"
g++ -O2 -std=c++17 -o "$EG/kings_retro" "$HERE/../kings_retro.cpp"
g++ -O2 -std=c++17 -o "$EG/kings_dfs" "$HERE/../kings_dfs.cpp"
[ -f "$EG/k3.bin" ] || (cd "$EG" && ./kings_retro 3 k3.bin > k3.out)
[ -f "$EG/k4.bin" ] || (cd "$EG" && ./kings_retro 4 k4.bin > k4.out)
g++ -O2 -fopenmp -std=c++17 -o "$EG/kings_ab" "$HERE/../kings_ab.cpp"
mkdir -p "$EG/ab"
[ -f "$EG/ab/k5v1.bin" ] || (cd "$EG" && ./kings_ab 5 1 ab > ab51.out)
[ -f "$EG/ab/k3v2.bin" ] || (cd "$EG" && ./kings_ab 3 2 ab > ab32.out)
mkdir -p "$EG/ab42"
[ -f "$EG/ab42/k4v2.bin" ] || (cd "$EG" && ./kings_ab 4 2 ab42 > ab42.out)   # 8 minutes, about 4 GB of memory
g++ -O2 -fopenmp -std=c++17 -o "$EG/kings_ab_pack" "$HERE/../kings_ab_pack.cpp"
[ -f "$EG/pack42.bin" ] || (cd "$EG" && ./kings_ab_pack ab42 4 pack42.bin)
[ -f "$EG/draws51.json" ] || python3 -I "$HERE/gen_draws51.py" "$EG"
[ -f "$EG/edge4.pkl" ] || python3 -I "$HERE/gen_edge4.py" "$EG" 9
cd "$HERE"
EGDIR="$EG" python3 -I build_data.py
python3 -I build_page.py
ls -l malay_kings_endgames.html
