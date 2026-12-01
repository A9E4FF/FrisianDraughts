#!/usr/bin/env bash
# Build the Frisian engine to WebAssembly (single-threaded).
# Needs the Emscripten SDK on PATH (emcc). Output: web/engine.js and web/engine.wasm
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
SRC="$HERE/../src"
OUT="$HERE/../../web"
mkdir -p "$OUT"

SOURCES=$(ls "$SRC"/*.cpp | grep -v -E '/(main|dxp|socket)\.cpp$')

em++ -std=c++14 -O2 -fno-rtti -fexceptions -DNDEBUG -w \
  $SOURCES "$HERE/api.cpp" \
  -I"$SRC" \
  -sMODULARIZE=1 -sEXPORT_NAME=createEngine \
  -sENVIRONMENT=web,worker \
  -sALLOW_MEMORY_GROWTH=1 -sSTACK_SIZE=8388608 -sINITIAL_MEMORY=134217728 \
  -sEXPORTED_RUNTIME_METHODS=ccall,cwrap,UTF8ToString \
  -sEXPORTED_FUNCTIONS=_analyze,_analyze_nobook,_analyze_fen,_set_depth,_geometry,_malloc,_free \
  --preload-file "$SRC/../data/book_frisian@/data/book_frisian" \
  --preload-file "$SRC/../data/eval_frisian.net@/data/eval_frisian.net" \
  -o "$OUT/engine.js"
echo "built $OUT/engine.js"
