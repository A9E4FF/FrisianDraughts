# FrisianDraughts

rún, a Frisian draughts engine based on Scan 3.1 by Fabien Letouzey (GPL-3.0, see
`scan/UPSTREAM.md`).  Scan already plays the Frisian variant; here its pattern
evaluation is replaced by a **summed-vector network** and the tools to train it
are added.

## Layout

| Path | What |
|---|---|
| `scan/src/` | the engine (Scan 3.1 + new evaluation `nnet.hpp/.cpp`, `eval.cpp`) |
| `scan/data/` | `book_frisian` (opening book), `eval_frisian.net` (the network) |
| `scan/tools/` | trainer, data generator, test and helper programs (below) |
| `scan/tools/legacy/` | the original Scan pattern evaluation, used only to make the very first training labels |
| `hub_match_patch/` | changes to the user's hub_match tool (random start positions from a book) |

Build the engine: `cd scan/src && make` on Linux, `cd scan\tools` and `mingw32-make -f Makefile.win engine`
on Windows (g++ with `-mbmi2`; remove that flag for CPUs without BMI2, the code then falls back to a slower path).  Run it from the `scan` folder: `./src/scan hub`
(Hub protocol) or `./src/scan` (text mode); `scan.ini` selects `variant = frisian`.  The engine reports itself
as "Run 0.2" (plain ASCII, because not every GUI handles "rún").

## The evaluation (`scan/src/nnet.hpp`)

9 overlapping 4x4 windows (3x3 grid, stride 3, 8 dark squares each, 3^8 = 6561 states of
empty / own man / opponent man).  Each state has a vector of 32 values; the nine vectors, one
vector per king (own/opponent, square) and a bias are summed, passed through a clipped ReLU, and
a dot product with an output vector gives the score.  Added directly: a material table indexed by
(own men, own kings, opponent men, opponent kings), a table for the king-restriction counters of both
sides, and one for men one or two steps from promotion.  All of it is seen from the side to move, in men
(the engine multiplies by 100).

The network file holds floats.  At start-up the engine makes int16 tables from it, with a scale fitted to the
largest weight, and adds them with 32-bit sums (needs AVX2; without it the float path is used).  The environment
variable `NN_QUANT` selects another path for comparison: `0` float, `16` the first int16 version (weights above
16 men are clipped, do not use it for new nets), `8` int8.  `scan/tools/quantcheck net.net data.bin` measures the error
of each path against the float network.

## Training

    make -C scan/tools                      # trainer, datagen, datagen_legacy, ... (add -j)

1. **Round 0 labels** from the original Scan evaluation (needs `tools/legacy/data/eval_frisian`; run from that folder):

       cd scan/tools/legacy
       ../datagen_legacy --out D:/data/gen0 --processes 9 --games 3000 --depth 8 --seed 100 \
           --openings ../frisian_book_6-14_60.txt

   `--processes P` starts P copies of the program (own seed, files `<out>_<seed>.bin` and `.log`);
   one process is one search thread.  About 1,500 positions per second per process at depth 8 (one game
   is about 60 stored positions).
   An existing output file is appended to.  A restarted run plays new games, because the random numbers then also
   depend on the number of positions already in the file, and a record that was cut off when the run was killed is removed.
   Give runs into different folders seeds that do not overlap (P processes use the seeds S+1 to S+P).
2. **Train**:

       scan/tools/trainer --out new.net --data D:/data/gen0_101.bin --data ... --epochs 10 --threads 8

   `--lambda` mixes the search score (1.0) with the game result (0.0), default 0.75; `--init old.net`
   continues from a net; `--lr`, `--lr-end`, `--scale` are described at the top of `trainer.cpp`.
3. **Install**: copy `new.net` to `scan/data/eval_frisian.net`.
4. **Next round**: run `datagen` (not `_legacy`) from the `scan` folder so the labels come from the new net,
   train on the new data (optionally plus the old), install, repeat.

`scan/tools/selfmatch` plays the new net against the original evaluation at equal search depth
(a fast sanity check; real strength tests at equal time are done with hub_match).

## Rules check

`scan/tools/difftest.cpp` compares Scan's Frisian move generator with an independent array-based
implementation of the official rules (perft from the start position and random playouts comparing the
full move set at every ply):

    make -C scan/tools difftest
    cd scan && ./tools/difftest perft 6
    cd scan && ./tools/difftest random 1000 1

The 1 king against 1 king ending is a draw once both sides have made 2 moves in it, as on lidraughts.  Frisian
draughts has no repetition rule, so a repetition does not end a game; the search still scores a repeated position
as a draw, and the data generator stops a game at the third repetition to save time.  The lidraughts rule that
2 kings against 1 is drawn after 7 moves each is not applied by the engine itself; Scan's bitbases include it.

## Several best moves (Hub)

    set-param name=multi-pv value=5     (1 to 10, default 1 = off; can be set again before any search)
    pos pos=...
    level depth=20
    go analyze

The engine then reports its best moves in blocks of `info` lines, best first, each with its own score and line:

    info depth=20 mean-depth=... score=0.12 nodes=... time=... nps=... pv="32-28 ..." multi-pv=1
    info depth=20 mean-depth=... score=0.08 nodes=... time=... nps=... pv="33-29 ..." multi-pv=2
    ...

- A block is written each time one of the moves is finished. It always replaces the previous block and always has the same
  number of lines in one search: `multi-pv`, or the number of legal moves if that is smaller.
- During an iteration the first lines are from the new depth and the rest still from the previous depth, so look at `depth`
  before comparing two scores.
- `done move=...` is the move with `multi-pv=1`.
- A GUI can tell that the engine supports this from `param name=multi-pv ...` in the answer to `hub`.
- It only works with `go analyze`. `go think` and `go ponder` ignore the parameter, so it cannot weaken play.
- If the position is in the bitbases, winning moves come before drawing moves and those before losing moves, whatever their score.

## Start positions from the book

`scan/tools/bookdump` samples balanced start positions from `book_frisian`; see the top of
`bookdump.cpp`.  `frisian_book_6-14_60.txt` has 13,561 of them.

## Windows

`scan/tools/Makefile.win` builds the engine (`scan\src\scan.exe`) and the tools as static `.exe` files with MinGW-w64
(`mingw32-make -f Makefile.win` in `scan\tools`; on Linux add `CXX=x86_64-w64-mingw32-g++-posix`).
`gen_launcher.exe` (double-click or run from a console) starts 9 `datagen.exe` processes in parallel, shows combined
progress and stops at the target (default 5,000,000 positions; output in `scan\gen_data\gen_<seed>.bin`, re-running
continues).  Options: `--processes 9 --target 5000000 --depth 8 --legacy` (round 0, labels from the original Scan
evaluation via `datagen_legacy.exe`), `--out-dir`, `--openings`, `--seed`, `--tt`.
