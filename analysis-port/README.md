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

## 12x12 (?variant=12)

`index.html?variant=12` opens the Frisian 12x12 board (72 squares). The same page code serves both: `entry.ts` has a
variant config (`CFG`). 12x12 has one engine, Scan on 72 squares (`scan72/wasm` in A9E4FF/FrisianDraughts12, with the net
transferred from the 10x10 net), shown in the second panel and graph; Lidraughts' own 10x10 Scan is not used there.
FEN/PDN import takes squares 1 to 72; 12x12 material pasted into the 10x10 page opens the 12x12 page. No opening explorer for 12x12.
The lidraughts-ctrl.patch now also covers ui/draughts (piotr up to 72), ui/tree (node ids) and ui/ceval (skip on 12x12).

## Opening book and explorer settings

The explorer reads static shards from `book/shards/` (and `book/players/<name>/` for one player's games), built by the
opening-book thread (`opening_book/v3` in the project files; node format in its FORMAT_v3.md): move-path keys, 30 plies,
stats split by rating band, speed, timeout/provisional flags and year. The explorer's settings panel (gear button) filters
by player, rating bucket, time control, year, exclude timeouts and exclude provisional ratings; all filters sum the stored
combos. Off the book (and with default filters) it falls back to the Daily Frisian Arena data. The shard files are not in git
(about 27 MB); they are published on gh-pages under `analysis/book/`.
