# Lidraughts analysis port (work in progress)

Builds the real Lidraughts analysis UI (ui/analyse, ui/ceval, ui/draughtsground, ui/tree, ui/common,
ui/draughts, ui/game) from a Lidraughts checkout, with a shim for the `window.lidraughts` site runtime.

Status: the real Lidraughts analysis page layout runs on a static page (header, variant menu, board with the
Frisian piece set, engine panel, move list, controls, FEN/PDN, fonts, translations). Moves can be played on the
board. Scan runs in the Lidraughts engine panel; the Frisian engine appears as a second panel under it.

The Lidraughts server is replaced by a local stand-in (entry.ts): a Frisian worker supplies legal moves, the
node a move creates, and the destination squares that the UI normally requests over its socket. Not done:
PDN import, studies, the opening explorer, the evaluation graph, and Frisian king-move history in FENs.

Files:
- runtime.js: stand-in for window.lidraughts (storage, trans, pubsub, socket stub, misc helpers).
- entry.ts: imports jQuery and the analysis `start`, with the jQuery plugins stubbed.
- build.mjs: esbuild bundle with a resolver for the Lidraughts workspace packages. Expects a
  Lidraughts checkout at /tmp/lidraughts (adjust the U path).
- css.mjs: compiles ui/analyse/css/build/analyse.free.{light,dark}.scss with sass. Needs
  breakpoint-sass in node_modules and a symlink so `../../../node_modules` resolves.
- lidraughts-ctrl.patch: the one change to ui/analyse/src/ctrl.ts (call the Frisian engine from startCeval).
- NOTICE.md and LICENSE (AGPL-3.0, from Lidraughts): licence and attribution for the published page.
- index.html: the page, using the markup of the Lidraughts layout template.
- lidraughts.analyse.scss: entry stylesheet (common site CSS plus analysis CSS); copy it into ui/analyse/css/build/ as zz_port.light.scss before running css.mjs.
- gen-i18n.py: builds i18n.js (English strings) from the Lidraughts translation files.

Licence: this port is derived from Lidraughts (AGPL-3.0). The Lidraughts sources and this shim
must be published with the page.
