# Frisian draughts on 8 x 8 (variant 8x8)

Frisian rules on an 8 x 8 board, built from the variant roadmap (`roadmap/draughts_variant_roadmap.md`).
The game is tactical, so there is no neural net: the engine is a plain alpha-beta search with a
material and advancement evaluation.

## Files

| File | What it is |
|---|---|
| `frisian_ref.py` | Python reference (rules, move generator, perft, playouts). Same file as the 10x10/12x12 reference, run with N = 8. |
| `engine8.cpp` | The engine: move generator, search, the worker API used by the web pages, and a native test driver (`perft`, `check`, `selfplay`). |
| `run_tests.sh` | Perft 1 to 6 against the reference, and 30,901 playout positions (two seeds) whose full legal move lists must match. |
| `web/build.sh` | Emscripten build to `engine.js` / `engine.wasm`. |
| `net/net8.py`, `net/run_train.py` | Net layout, transfer from the 10x10 net, numpy training. |
| `net/eval8.net` | The net published to the site. |
| `web/gh-pages-8x8.diff` | The page changes (analysis board `?variant=8`, play page button "Frisian 8x8"), applied to `gh-pages`. |

## Board and rules (assumptions, to be confirmed)

- Board: 8 x 8, 32 dark squares, numbered 1 to 32 row by row from the top (the same convention as the 10x10 board). White starts on 21 to 32, black on 1 to 12 (three rows of four men each).
- Men move one step diagonally forward, and capture in all eight directions. A man that reaches the far row at the end of a move becomes a king; passing it during a multi-capture does not promote.
- Kings fly along the diagonals and capture with a flying jump in all directions.
- Captures are mandatory. The capture sequence with the greatest value must be played; a man is worth 1000 and a king 1999. If a king capture has the same value, the king capture is played.
- A king may make at most three quiet moves in a row while its side still has men (the same rule as the 10x10 and 12x12 references).
- Draw: 100 plies without a capture or a man move. **This draw rule is an assumption** (it mirrors the Malay rule); the rulebook for 8 x 8 was not checked.
- A side with no legal move loses.

These are the same assumptions the 12x12 variant uses (king value, the three-move rule); none has been checked against a rulebook.

## Engine

- Evaluation (centipawns, the page shows score / 100 men): the net (`net/eval8.net`, preloaded as `/data/eval8.net`) when present, otherwise material (man 100 plus 3 per row advanced, king 200). No book, no bitbases.
- Net: the 10x10 summed-vector architecture on 8 x 8. Four 4 x 4 windows tile the board exactly (starts 0 and 4), each with 3^8 states. The window tables, king, promotion, material and king-counter tables are transferred from the 10x10 net (`net/net8.py`, `transfer`). Round 1 was trained on 1.74 million self-play positions (depth-6 labels, 2 epochs, `net/run_train.py`).
- Net result: 400 games at equal depth 6 against the material engine, colours alternating: the net scores 62.9% (237 wins, 29 draws, 134 losses). The transferred net without training scores 62.8%, so the training round did not add measurable strength. Round 2 was started and stopped on request.
- Search: iterative deepening, alpha-beta, captures searched one extra ply when forced (up to 8 times per line), a 100-ply draw check. Time per move comes from the page; the depth limit from `set_depth`.
- Notation: quiet move `22-18`, capture `22x13x4` (landing squares only). Each legal move has a unique notation, checked by `run_tests.sh`.

## Checks done

- Perft from the start position matches the reference to depth 6 (22,534 nodes at depth 6; 98,664 at depth 7).
- 30,901 playout positions (400 random games with kings and the three-move rule) give 0 mismatches against the reference, including notation uniqueness.
- Self-play (native build, 100 ms per move, 20 games): no illegal moves, all games end by a no-move result.
- WebAssembly build in Chromium: start position has 7 legal moves, the engine answers `22-17` at depth 8. Play page: human `22-18` answered by `9-13`. Analysis page `?variant=8` renders the 8 x 8 board; the PDN handoff opens it.

## Not done

- No rulebook check for 8 x 8 (see assumptions above).
- Net training is only one round; more rounds (deeper labels) are the next step. No opening book, no bitbases, no search tuning.
- No hub notation / Windows executable for the 8 x 8 engine, no Lidraughts integration.
