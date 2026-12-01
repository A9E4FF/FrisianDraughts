# Lidraughts play-against-the-computer port

Builds the real Lidraughts round UI (ui/round with ui/game, ui/draughtsground, ui/common) from a Lidraughts
checkout at /tmp/lidraughts and runs it on a static page. The opponent is the Frisian engine (wasm worker).

- entry.ts: setup screen (search depth 5/8/10/12/15/20, time per move, clock, colour, book, random book position)
  and `LocalGame`, a stand-in for the Lidraughts round server (rules, clocks, resign, draw offer, takeback, rematch).
- runtime.js: stand-in for window.lidraughts. build.mjs / css.mjs: esbuild bundle and sass build.
- lidraughts-round.patch: the changes to ui/round. lidraughts.play.scss: copy to ui/round/css/build/zz_play.light.scss.
- gen-i18n.py: English strings. index.html: page markup. NOTICE.md: licences.

Licence: derived from Lidraughts (AGPL-3.0); the sources must be published with the page.
