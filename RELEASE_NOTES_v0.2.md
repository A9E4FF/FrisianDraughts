Draft release notes for v0.2. Not released yet.

**Evaluation:** int16 tables with a fitted scale and 32-bit sums, AVX2. This replaces the float evaluation of v0.1. The first int16 version clipped weights above 16 men, which damaged newer networks; that is fixed.

**Rules:** 1 king against 1 king is drawn after both sides have made 2 moves (the lidraughts rule). A repetition no longer ends a game.

**Hub protocol:** the engine reports itself as "Run 0.2" (it was "Scan 3.1"). These no longer crash it: more than 1023 moves in `pos`, more than 16 threads, `go` before `init`, turning the book or bitbases on after `init`, and malformed numbers or quotes. `quit` ends the program at once.

**Several best moves:** with the new Hub parameter `multi-pv` (1 to 10, default 1), `go analyze` reports that many best moves, each with its own score and line. See the README.

**Data generator and trainer:** restarting a run plays new games instead of repeating the old ones, a cut-off record is repaired, and the trainer refuses damaged files instead of crashing. New options `--depth-max` and `--hours`, a held-out set of test openings, and `--valid-data` for validation on separate games.

**Windows:** `scan/tools/Makefile.win` now builds the engine too. The programs were cross-compiled and run under Wine, not yet on Windows.

**Network:** still the v0.1 network in `scan/data/eval_frisian.net`. To be decided before the release.
