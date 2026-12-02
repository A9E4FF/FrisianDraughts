# Malay evaluation: the blockade term

Design: `/roadmap/malay_eval_design.md` in the project files. This file records what was built and measured (2 Dec 2026).

## What is in the engine

`eval()` for the Malay variant is the Frisian net score plus a table term `block::Table[idx]` (in men, for the side to move). The table is in `scan/src/block_table.cpp` and was fitted by `fit_block.py`. Frisian and other variants are unchanged.

`idx` (720 cells) comes from `block_features` and `block_index` in `scan/src/eval.cpp`:

- own mobility bucket (0, 1, 2, 3-4, 5-8, 9+): the number of legal moves for the side to move (captures only, if a capture is forced)
- opponent mobility bucket: the same for the other side, as if it were to move
- material difference bucket (men, a king counts two): <= -3, -2..-1, 0, 1..2, >= 3
- two flags: is the own / the opponent's move set a forced capture

The net alone is still available as `eval_net()`. The gate on the net's positional part from the design note is **not** built (the net is used at full weight).

## Data and fit

- `scan_malay_data.cpp`: the engine plays itself (net only at that point, club rule and 50-move rule on, depth 5, 6 random opening plies, 3% random moves from ply 12) and writes one line per position with the net score, the table index and the final result for the side to move.
- 6,000 games, 589,290 positions (white 2,150 wins, black 3,366, draws 462 over the four runs; 22 games dropped as unfinished). Files: `/mnt/project-files/malay_data/*.csv.gz`.
- `fit_block.py`: logistic regression on the result, `P(win) = sigmoid(a * net + T[idx])`, ridge penalty 40 on the table. On 3 files for training and the 4th for testing, the held-out log loss went from 0.5257 (net only) to 0.5161, a 1.8% improvement. The shipped table is fitted on all four files.

What the table says (averages in men): being mobile while the opponent has few moves is worth +2 to +5 men; having only one move while the opponent is free costs about 1.6 men; there is no simple "low mobility is good" rule, because a side only wins by having *no* move on its turn, and the opponent can usually give it a capture.

## Matches (equal depth, 200 games, colours swapped, Frisian book positions as starts)

| Opponent | Seed | Depth | Score of net + blockade |
|---|---|---|---|
| net only | 11 | 6 | 63.0% |
| net only | 11 | 8 | 57.0% |
| net only | 12 | 6 | 59.8% |
| net only | 12 | 8 | 60.0% |
| material only (100 games) | 7 | 6 | 69.5% |

Earlier results for reference: the Frisian net alone against material only gave 57% to 70% before the club rule, and 59% at depth 6 once the club rule was on. So the blockade term adds about +50 to +100 Elo over the net alone, but the Malay engine is still far from the strength the Frisian net has on Frisian (99% over material). Matches are equal depth, not equal time. The block features cost about two extra move generations per evaluation.

## Open

- The colour imbalance remains: 300 engine games at depth 4 gave white 86, black 192, draws 22. It is not caused by the missing club rule alone. It may be a property of the rules, or of an evaluation trained for Frisian.
- The table was fitted on games played by the net-only engine. A second round (new data from the engine with the term, refit) is the next cheap step.
- Not done: the gate on the net's positional part, the "unblock" flag from the sacrifice generator, search extensions at low mobility, a net retrained with mobility inputs.
