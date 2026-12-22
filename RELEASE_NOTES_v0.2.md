Draft release notes for v0.2. Not released yet.

**Evaluation:** int16 tables with a fitted scale and 32-bit sums, AVX2. This replaces the float evaluation of v0.1. The first int16 version clipped weights above 16 men, which damaged newer networks; that is fixed.

**Rules:** 1 king against 1 king is drawn after both sides have made 2 moves (the lidraughts rule). A repetition no longer ends a game.

**Hub protocol:** the engine reports itself as "Run 0.2" (it was "Scan 3.1"). These no longer crash it: more than 1023 moves in `pos`, more than 16 threads, `go` before `init`, turning the book or bitbases on after `init`, and malformed numbers or quotes. `quit` ends the program at once.

**Data generator and trainer:** restarting a run plays new games instead of repeating the old ones, a cut-off record is repaired, and the trainer refuses damaged files instead of crashing. New options `--depth-max` and `--hours`, a held-out set of test openings, and `--valid-data` for validation on separate games.

**Windows:** `scan/tools/Makefile.win` now builds the engine too. The programs were cross-compiled and run under Wine, not yet on Windows.

**Network:** gen2mix (SHA-256 starts with FA5E05FE), trained on the self-play games of the first two rounds. It needs the new int16 evaluation: with `NN_QUANT=16` some of its weights are clipped.

**Strength against Scan 3.1** (maintainer's benchmark of 20 December 2026: gen2mix with the same int16 evaluation, before the v0.2 rule and Hub changes):

| Setting | Games | Score | Elo difference (95% interval) |
|---|---|---|---|
| Depth 12 | 500 | 64.9% | +107 (+82 to +133) |
| Depth 15 | 300 | 65.8% | +114 (+84 to +146) |
| Depth 20 | 200 | 63.2% | +94 (+62 to +129) |
| 0.2 s per move | 500 | 57.8% | +55 (+34 to +76) |
| 0.5 s per move | 300 | 56.8% | +48 (+24 to +72) |
| 2 s per move | 60 | 56.7% | +47 (-8 to +104) |
