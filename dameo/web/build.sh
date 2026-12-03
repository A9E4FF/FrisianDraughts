#!/usr/bin/env bash
# Build the Dameo 8x8 engine to WebAssembly (single-threaded). Needs emcc on PATH (Emscripten SDK 3.1.64).
#   dameo/web/build.sh   -> $OUT/engine.js and engine.wasm (default OUT = dameo/web/out)
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
OUT="${OUT:-$HERE/out}"
mkdir -p "$OUT"
em++ -std=c++17 -O2 -fno-rtti -fno-exceptions -DNDEBUG -w \
  "$HERE/../engine.cpp" \
  -sMODULARIZE=1 -sEXPORT_NAME=createDameoEngine \
  -sENVIRONMENT=web,worker,node \
  -sALLOW_MEMORY_GROWTH=1 -sINITIAL_MEMORY=33554432 -sSTACK_SIZE=1048576 \
  -sEXPORTED_RUNTIME_METHODS=ccall,cwrap,UTF8ToString \
  -sEXPORTED_FUNCTIONS=_analyze,_apply_move,_malloc,_free \
  -o "$OUT/engine.js"
echo "built $OUT/engine.js"
