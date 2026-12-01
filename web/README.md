# Browser build

`index.html`, `app.js` and `worker.js` are the page. `engine.js`, `engine.wasm` and `engine.data` are
built from the engine sources by `scan/wasm/build.sh` (Emscripten, single-threaded). `engine.data`
packs the opening book and the v0.1 evaluation network from `scan/data/`.

Rebuild: `source ~/emsdk/emsdk_env.sh && scan/wasm/build.sh`
