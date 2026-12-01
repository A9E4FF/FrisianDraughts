# Lidraughts analysis port (work in progress)

Builds the real Lidraughts analysis UI (ui/analyse, ui/ceval, ui/draughtsground, ui/tree, ui/common,
ui/draughts, ui/game) from a Lidraughts checkout, with a shim for the `window.lidraughts` site runtime.

Status: the analysis UI bundles and runs with no console errors. The engine panel, FEN/PDN fields and
menus render. The board does not lay out yet (cg-board has zero width, so draughtsground CSS is
incomplete), and the second engine is not integrated.

Files:
- runtime.js: stand-in for window.lidraughts (storage, trans, pubsub, socket stub, misc helpers).
- entry.ts: imports jQuery and the analysis `start`, with the jQuery plugins stubbed.
- build.mjs: esbuild bundle with a resolver for the Lidraughts workspace packages. Expects a
  Lidraughts checkout at /tmp/lidraughts (adjust the U path).
- css.mjs: compiles ui/analyse/css/build/analyse.free.{light,dark}.scss with sass. Needs
  breakpoint-sass in node_modules and a symlink so `../../../node_modules` resolves.
- index.html: harness page (copy of the served page; board theme classes brown/is2d/frisianovsky).

Licence: this port is derived from Lidraughts (AGPL-3.0). The Lidraughts sources and this shim
must be published with the page.
