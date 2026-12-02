#!/usr/bin/env bash
# Build the 8x8 engine to WebAssembly (single-threaded). Needs emcc on PATH (Emscripten SDK).
#   frisian8/web/build.sh   -> $OUT/engine.js, engine.wasm, engine.data (default OUT: ./out)
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
OUT="${OUT:-$HERE/out}"
mkdir -p "$OUT"
em++ -std=c++14 -O2 -fno-rtti -fno-exceptions -DNDEBUG -w \
  "$HERE/../engine8.cpp" \
  -sMODULARIZE=1 -sEXPORT_NAME=createEngine \
  -sENVIRONMENT=web,worker \
  -sALLOW_MEMORY_GROWTH=1 -sINITIAL_MEMORY=33554432 -sSTACK_SIZE=1048576 \
  -sEXPORTED_RUNTIME_METHODS=ccall,cwrap,UTF8ToString \
  -sEXPORTED_FUNCTIONS=_analyze,_analyze_nobook,_analyze_fen,_set_depth,_geometry,_malloc,_free \
  -o "$OUT/engine.js"
echo "built $OUT/engine.js"
