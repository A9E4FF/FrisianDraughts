# Malay Draughts on the web pages (roadmap phases 2 and 3)

The play and analysis pages live on the `gh-pages` branch (Lidraughts-derived UI, AGPL-3.0, see `NOTICE.md` there).
Published to `gh-pages` on 2 Dec 2026 (commit edd931f). `gh-pages-malay.diff` is the change to the page sources; the engine files are built, not committed here.

## What the change does

- `analysis/?variant=malay`: Malay board with its own engine panel ("Malay engine"). It uses the same configuration switch as the 12x12 variant (`CFG` in `analyse.js`).
  Lidraughts' own Scan (Frisian rules) is switched off for Malay, because it would show wrong evaluations. The opening explorer says there is no data.
- `play/`: a third game button, "Malay Draughts", with the note about the rules. Games open in the Malay analysis board (`?variant=malay`).
- Handoff: the play page writes `[Variant "Malay"]` into the PDN. The plain analysis page redirects any PDN with that tag to the Malay board.
- Board, square numbers, FEN and PDN notation are the Frisian 10x10 ones. The legal moves come from the engine, so no rule code was changed in the Lidraughts UI.

## Build and apply

```
source ~/emsdk/emsdk_env.sh
VARIANT=malay OUT=/path/to/gh-pages/analysis/engines/malay-v2 scan/wasm/build.sh   # engine.js, engine.wasm, engine.data
cp <gh-pages>/analysis/engines/frisian12/worker.js <gh-pages>/analysis/engines/malay-v2/worker.js   # worker with search depth support
cd <gh-pages> && git apply /path/to/malay/web/gh-pages-malay.diff
```

The play page loads the same engine files (`../analysis/engines/malay-v2/worker.js`), so there is one copy of the 7.7 MB data file.

## Tested locally (Chromium, local web server)

- Analysis page: engine ready, start position has 9 legal moves; an adjacent piece is not capturable (`W:W32:B27` gives only `32-28`), a piece with a gap is (`W:W31:B22` gives `31x18`), a king moves along rows and columns.
- Play page: Malay game starts, the engine answers (white `32-28`, black `19x32`).
- Handoff: a 10-ply Malay PDN opened on the plain analysis page redirects to `?variant=malay` and loads all plies.
- The 10x10 and 12x12 analysis pages still load without errors.

## Licences

The pages are AGPL-3.0 (Lidraughts code), the engine is GPL-3.0 (Scan). Malay adds no new third-party code. The source link and notices on the pages stay as they are.

## Update (2 Dec, later)

The engine on the pages now has the club rule, the 50-move rule and the blockade term (`../EVAL.md`). It lives in `analysis/engines/malay-v2/` (a new folder name so that browsers do not keep the old engine). The play-page note describes the rules.

## Not done

- The Malay net is still the Frisian net plus the fitted blockade term; no Malay net training.
- No Malay opening data for the explorer, no Windows exe build of the Malay engine (the existing build scripts only need `variant = malay` in `scan.ini`).
