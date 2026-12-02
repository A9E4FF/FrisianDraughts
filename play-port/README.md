# Lidraughts play-against-the-computer port

Builds the real Lidraughts round UI (ui/round with ui/game, ui/draughtsground, ui/common) from a Lidraughts
checkout at /tmp/lidraughts and runs it on a static page. The opponent is the Frisian engine (wasm worker).

- entry.ts: setup screen (search depth 5/8/10/12/15/20, time per move, clock, colour, book, random book position)
  and `LocalGame`, a stand-in for the Lidraughts round server (rules, clocks, resign, draw offer, takeback, rematch).
- runtime.js: stand-in for window.lidraughts. build.mjs / css.mjs: esbuild bundle and sass build.
- lidraughts-round.patch: the changes to ui/round. lidraughts.play.scss: copy to ui/round/css/build/zz_play.light.scss.
- gen-i18n.py: English strings. index.html: page markup. NOTICE.md: licences.

Licence: derived from Lidraughts (AGPL-3.0); the sources must be published with the page.

## 12x12 Frisian mode

The setup screen has a Game selector (10x10 / 12x12). The 12x12 worker is `engine12v2/worker.js` (same message API as
the 10x10 worker) with `engine.js/wasm/data` built from `scan72/wasm` in the repo A9E4FF/FrisianDraughts12
(`OUT=... scan72/wasm/build.sh`, needs Emscripten and `scan72/data/eval_frisian12.net`, the net transferred from the 10x10 net).
The engine is Scan ported to 72 squares with that net; there is no opening book or bitbases, and no analysis handoff for 12x12.
Board image: `brown_144.svg`.
