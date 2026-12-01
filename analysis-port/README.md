# Lidraughts analysis port (work in progress)

Builds the real Lidraughts analysis UI (ui/analyse, ui/ceval, ui/draughtsground, ui/tree, ui/common,
ui/draughts, ui/game) from a Lidraughts checkout, with a shim for the `window.lidraughts` site runtime.

Status: the real analysis UI runs in the page. The board draws the start position. The Scan engine runs in the
engine panel and streams its principal variation. The Frisian engine runs on the same move list in a bar at the
bottom (one result per 3 s search). Layout is still rough (the page header and site menus are missing).

Files:
- runtime.js: stand-in for window.lidraughts (storage, trans, pubsub, socket stub, misc helpers).
- entry.ts: imports jQuery and the analysis `start`, with the jQuery plugins stubbed.
- build.mjs: esbuild bundle with a resolver for the Lidraughts workspace packages. Expects a
  Lidraughts checkout at /tmp/lidraughts (adjust the U path).
- css.mjs: compiles ui/analyse/css/build/analyse.free.{light,dark}.scss with sass. Needs
  breakpoint-sass in node_modules and a symlink so `../../../node_modules` resolves.
- lidraughts-ctrl.patch: the one change to ui/analyse/src/ctrl.ts (call the Frisian engine from startCeval).
- NOTICE.md and LICENSE (AGPL-3.0, from Lidraughts): licence and attribution for the published page.
- index.html: harness page (copy of the served page; board theme classes brown/is2d/frisianovsky).

Licence: this port is derived from Lidraughts (AGPL-3.0). The Lidraughts sources and this shim
must be published with the page.
