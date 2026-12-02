# Notices

This folder is a port of the Lidraughts analysis board (https://github.com/RoepStoep/lidraughts), licensed AGPL-3.0.
The analysis UI, engine panel and draughtsground code are Lidraughts code, used unchanged except where noted below.

Changes made for this port:
- `runtime.js`: a stand-in for the Lidraughts site runtime (window.lidraughts), since the page is static.
- `analyse.js`: the bundled UI plus `entry.ts`: the Frisian engine panel and a local stand-in for the server socket (legal moves and new nodes come from a Frisian worker).
- `ui/analyse/src/ctrl.ts` (one call added in `startCeval`, see lidraughts-ctrl.patch): the controller also starts the Frisian engine on the same move list.

Engines:
- Scan 3.1 by Fabien Letouzey (GPL-3.0), WebAssembly build taken from Lidraughts. Files in `vendor/scan/`.
  Licence text: `engines/LICENSE-Scan-GPL-3.0.txt` in the analysis folder of the repository.
- Frisian engine (FrisianDraughts browser build), in `engines/frisian-fen/`. GPL-3.0 (Scan-derived).

Source for this page: https://github.com/A9E4FF/FrisianDraughts/tree/claude/project-thread-9yt63r/analysis-port
The Lidraughts source is at https://github.com/RoepStoep/lidraughts (licence: LICENSE in this folder).
