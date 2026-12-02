#!/usr/bin/env bash
# Build the engine to WebAssembly (single-threaded).
# Needs the Emscripten SDK on PATH (emcc).
#   scan/wasm/build.sh                 Frisian 10x10 -> web/engine.js        (opening book and net packed)
#   VARIANT=malay scan/wasm/build.sh   Malay 10x10   -> web/malay/engine.js  (Frisian net, no book)
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
SRC="$HERE/../src"
DATA="$HERE/../data"
VARIANT="${VARIANT:-frisian}"
if [ "$VARIANT" = "frisian" ]; then
  OUT="${OUT:-$HERE/../../web}"
  BOOK=true
  PRELOAD=(--preload-file "$DATA/book_frisian@/data/book_frisian"
           --preload-file "$DATA/eval_frisian.net@/data/eval_frisian.net")
else
  OUT="${OUT:-$HERE/../../web/$VARIANT}"
  BOOK=false
  # a trained net data/eval_<variant>.net takes over; otherwise the Frisian net is the starting net
  if [ -f "$DATA/eval_$VARIANT.net" ]; then NET="eval_$VARIANT.net"; else NET="eval_frisian.net"; fi
  PRELOAD=(--preload-file "$DATA/$NET@/data/$NET")
fi
mkdir -p "$OUT"

SOURCES=$(ls "$SRC"/*.cpp | grep -v -E '/(main|dxp|socket)\.cpp$')

em++ -std=c++14 -O2 -fno-rtti -fexceptions -DNDEBUG -w \
  -DENGINE_VARIANT="\"$VARIANT\"" -DENGINE_BOOK="\"$BOOK\"" \
  $SOURCES "$HERE/api.cpp" \
  -I"$SRC" \
  -sMODULARIZE=1 -sEXPORT_NAME=createEngine \
  -sENVIRONMENT=web,worker \
  -sALLOW_MEMORY_GROWTH=1 -sSTACK_SIZE=8388608 -sINITIAL_MEMORY=134217728 \
  -sEXPORTED_RUNTIME_METHODS=ccall,cwrap,UTF8ToString \
  -sEXPORTED_FUNCTIONS=_analyze,_analyze_nobook,_analyze_fen,_set_depth,_geometry,_malloc,_free \
  "${PRELOAD[@]}" \
  -o "$OUT/engine.js"
echo "built $OUT/engine.js"
