# Notices

This folder is a port of the Lidraughts game UI for playing against the computer (https://github.com/RoepStoep/lidraughts), licensed AGPL-3.0.
The round UI (board, clocks, move list, resign/draw/takeback/rematch buttons) and draughtsground code are Lidraughts code, used unchanged except where noted below.

Changes made for this port:
- `runtime.js`: a stand-in for the Lidraughts site runtime (window.lidraughts), since the page is static.
- `play.js`: the bundled UI plus `entry.ts`: the setup screen and a local stand-in for the round server (rules, clocks, engine replies come from a Frisian worker in the browser).
- `ui/round` (see lidraughts-round.patch): a capture is shown from the FEN of the step, full-capture destinations are passed to the board, and the opponent is named "Frisian engine, depth N".

Engine: Frisian engine (FrisianDraughts browser build), in `engine/`. GPL-3.0 (derived from Scan 3.1 by Fabien Letouzey).
The opening book (`book.txt`) comes from the FrisianDraughts project.

Source for this page: https://github.com/A9E4FF/FrisianDraughts/tree/claude/project-thread-9yt63r/play-port
The Lidraughts source is at https://github.com/RoepStoep/lidraughts (licence: LICENSE in this folder).
