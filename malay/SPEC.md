# Malay Draughts: variant spec (roadmap step 1.1) and status

Source: WFD Official Tournament Book, World Championships Classic, Harlingen 2024, page 14.
The book says the setup and rules are the same as Frisian Draughts, with these differences:

1. A piece captures only if there is an empty square between it and the opponent's piece.
2. A king captures only if there is at least one empty square between it and the opponent's piece.
3. Kings also move vertically and horizontally.
4. Club rule (De Ruge Wolf): a player who is stuck and cannot capture or move wins (a player with no pieces loses).
5. Draws: Frisian draw rules plus a 50-move rule (B, 2 Dec): 50 moves (100 plies) without a capture or a man move are a draw.

The book gives no board size, no diagrams (they did not come through in the text), no notation, and no positional weights.

## Interpretation used in `malay_ref.py` (switches in `RULES`)

| Switch | Meaning | Default |
|---|---|---|
| `gap_capture` | Adjacent pieces cannot be captured. A man captures a piece two lattice steps away (the square between must exist and be empty) and lands directly behind it. A king needs at least one empty square before the captured piece and may land on any empty square beyond. The same applies after each jump in a sequence. | on |
| `king_ortho_moves` | Kings fly along the four orthogonal lines (next dark square in a row or column) as well as the four diagonals. | on |
| `club_rule` | A stuck side with pieces wins; a side with no pieces loses. `result()` reports it; perft is unaffected. | on |

Everything else is plain Frisian: 10x10 assumed, mandatory maximal capture by value (man 1000, king 1999), king capture preferred on equal value, three quiet king moves limit, men move one step forward diagonally and capture in all eight directions.

## Open points (readings confirmed by B except the club rule)

- Does "piece" in rule 1 mean men too? The reading above makes men unable to capture adjacent pieces, which changes the opening a lot: Malay perft is 9, 25, 128, 606, 3091 at depths 1 to 5 against Frisian 9, 81, 658, 3874, 21265, because white's first move leaves a hole that black can jump into.
- Is the board 10x10, and is the start position the Frisian one?
- Club rule: B confirmed (2 Dec) that it is always on. A side with pieces and no legal move wins, a side with no pieces loses, and a mandatory capture counts as a move (so it unblocks a stuck side).
- Do the three-quiet-move king limit and the king value 1999 still hold?

## Status (roadmap steps)

- 1.1 spec: this file. Needs B's answers above.
- 1.2 Python reference: `malay_ref.py`. Anchor passes: with all switches off (`--frisian`), perft 10x10 depths 1 to 6 is 9, 81, 658, 3874, 21265, 102431, the same as Scan.
- Hand tests: `python3 test_malay.py` (11 checks, all pass).
- 1.3 C++ movegen: `malay_movegen.cpp`, run `sh run_tests.sh`. Malay perft 10x10 depths 1 to 6 is 9, 25, 128, 606, 3091, 15744 in both implementations. 22,827 random-playout positions on 10x10 and 22,198 on 12x12 give 0 mismatches. The Frisian engine on Malay positions gives 20,517 mismatches, so the checks bite.
- Rule readings (gap rule for men and kings, king orthogonal moves, 10x10 board) confirmed by B on 2026-12-02. Club rule still off by default.
- 1.4 Scan wiring: `variant = malay` in `scan.ini`. New `var::Malay`, `var::is_frisian()` for the shared Frisian code (wolf counter, capture scores), gap-capture logic and orthogonal king moves in `gen.cpp` and `bit.cpp`. Run `sh run_scan_tests.sh`: Frisian anchor perft 102,431, Malay perft 9, 25, 128, 606, 3091, 15744 (same as the reference), 23,305 random-game positions with 0 mismatches against `malay_ref.py` (8,988 with kings, 1,364 with a restricted king). The existing `scan/tools/difftest` still passes. The engine searches in Malay mode over the hub protocol with the Frisian net (`eval_name()`).
- 1.8 net transfer: same board and same input windows as Frisian, so the Frisian net is used unchanged (`var::eval_name()`; a file `data/eval_malay.net` takes over once it exists). `malay_match.cpp` plays the net against a material-only evaluation at equal depth (100 games, colours swapped, Frisian book positions as starts):

  | variant | depth | seed | net score |
  |---|---|---|---|
  | Frisian (sanity) | 6 | 7 | 99.0% |
  | Malay | 6 | 7 | 65.0% |
  | Malay | 6 | 3 | 57.5% |
  | Malay | 8 | 7 | 69.5% |

  The transfer works but is much weaker than for Frisian (99%) or 12x12 (90.5%): the gap-capture rule changes the tactics, so the Frisian weights fit only partly. The roadmap target of about 90% needs self-play and training (1.9), which B has put off for now. Matches are equal depth, not equal time.
- 1.5 notation and hub: `scan_malay_notation.cpp`. Over 23,381 positions and 150,891 legal moves (10,855 captures, 1,178 multi-captures, 35,823 quiet king moves): hub and text move strings round-trip, are unique within a position, and the hub and FEN position strings round-trip, 0 failures. All 50 square names round-trip. The board and notation are the Frisian 10x10 ones, so no change was needed beyond the variant switch.
- 1.6 baseline games: the engine with the transferred net plays itself (6 random opening plies, then depth 4). 1,000 games, 93,895 plies: no crash, no illegal move, and all 94,847 positions agree with `malay_ref.py` (0 mismatches). Another 100 games at depth 8 (12,404 positions): 0 mismatches. Results: white 265, black 658, draws 29, 48 unfinished at 300 plies (depth 4); white 22, black 62, draws 2, unfinished 14 (depth 8).
- **Observation:** black wins about 2.5 times as often as white. This may be a real property of the gap rule (white's first move leaves a hole black can jump into), or a weakness of the net, which was trained on Frisian. It should be checked against Malay game records, if any exist, before training.
- Phases 2 and 3 (web): see `web/README.md`. Malay is a third game on the play page and `?variant=malay` on the analysis board, with a Malay WASM build of Scan (`VARIANT=malay scan/wasm/build.sh`). Tested locally; not published.
- Step 0 of the evaluation work (club rule and 50-move rule): in the engine, `pos::result` and the search terminal score (`end_score`) give a stuck side with pieces the win and a side with no pieces the loss; the search checks for a stuck side in quiescence too, and the loss-distance pruning allows a loss one ply earlier. `Node::is_draw` ends a game after 100 plies without a capture or a man move. Checks: result of every terminal position in 23,305 random-game positions agrees with `malay_ref.py` (0 mismatches); in 1,000 engine games, 22 positions reached 100 quiet plies and all were ended as draws by the engine (0 missed). Hand tests cover stuck-wins, no-pieces-loses and the forced capture that unblocks. With the club rule, the 1,000 baseline games give white 370, black 573, draws 56 (before: 265, 658, 29): the colour imbalance shrank but is still there.
- Blockade evaluation term: see `EVAL.md`. A fitted mobility and material table is added to the net score for Malay. It beats the net alone 57% to 63% at equal depth (200 games per run) and a material-only engine 69.5%; the colour imbalance remains.
- Known limits: bitbases (`bb_index.cpp`) and the opening book are Frisian only, so keep `bb-size = 0` and `book = false` for Malay. The quiet-move helpers `add_sacs` and the `contact_captures` fast path assume nothing about Malay, but search heuristics have not been tuned.
- Next: 1.5 notation and hub protocol check, 1.6 baseline games; training (1.9) when B wants it.
