#!/bin/sh
# Rebuild the local explorer page malay_kings_endgames.html from scratch (about 4 minutes on 4 cores).
# Usage: sh make_page.sh [EGDIR]   (work folder for binaries and dumps, default /tmp/eg)
set -e
HERE=$(cd "$(dirname "$0")" && pwd)
EG=${1:-/tmp/eg}; mkdir -p "$EG"
g++ -O2 -std=c++17 -o "$EG/kings_retro" "$HERE/../kings_retro.cpp"
g++ -O2 -std=c++17 -o "$EG/kings_dfs" "$HERE/../kings_dfs.cpp"
[ -f "$EG/k3.bin" ] || (cd "$EG" && ./kings_retro 3 k3.bin > k3.out)
[ -f "$EG/k4.bin" ] || (cd "$EG" && ./kings_retro 4 k4.bin > k4.out)
[ -f "$EG/edge4.pkl" ] || python3 -I "$HERE/gen_edge4.py" "$EG" 9
cd "$HERE"
EGDIR="$EG" python3 -I build_data.py
python3 -I build_page.py
ls -l malay_kings_endgames.html
