# Lidraughts play-against-the-computer port

Builds the real Lidraughts round UI (ui/round with ui/game, ui/draughtsground, ui/common) from a Lidraughts
checkout at /tmp/lidraughts and runs it on a static page. The opponent is the Frisian engine (wasm worker).

- entry.ts: setup screen (search depth 5/8/10/12/15/20, time per move, clock, colour, book, random book position)
  and `LocalGame`, a stand-in for the Lidraughts round server (rules, clocks, resign, draw offer, takeback, rematch).
- runtime.js: stand-in for window.lidraughts. build.mjs / css.mjs: esbuild bundle and sass build.
- lidraughts-round.patch: the changes to ui/round. lidraughts.play.scss: copy to ui/round/css/build/zz_play.light.scss.
- gen-i18n.py: English strings. index.html: page markup. NOTICE.md: licences.

Licence: derived from Lidraughts (AGPL-3.0); the sources must be published with the page.

## 12x12 Frisian mode (core)

The setup screen has a Game selector (10x10 / 12x12). The 12x12 variant table in entry.ts points at
`engine12/worker.js`, a placeholder JS engine (full Frisian 12x12 rules, material-only negamax, no book).
To plug in the real engine, replace `engine12/worker.js` with a worker that speaks the same message API
(`{id, moves, ms, depth?}` -> board, turn, over, result, legal, engine, score, depth, nodes).
12x12 uses `brown_144.svg` as board image and has no opening book or analysis handoff yet.
