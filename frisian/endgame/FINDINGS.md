# Frisian draughts: 2 kings vs 1 king on 10x10, 12x12, 14x14 and 16x16

Exact retrograde solve of every position with two white kings against one black king,
both sides to move, plus the 1 king vs 1 king positions it leads into.
Solver: `k2v1.cpp` (`g++ -O2 -o k2v1 k2v1.cpp && ./k2v1 12 examples.txt`, under 1 s).

## Rules used

From the Official Rules for Frisian Draughts (2011) and `frisian12/frisian_ref.py`
(A9E4FF/FrisianDraughts12), nothing changed for 12x12:

* Kings move any distance along the diagonals and capture in all eight directions
  (orthogonal steps go to the next dark square in the row or column), flying, landing
  on any empty square behind the captured piece.
* Capturing is mandatory and must take the most value, so the lone king must take
  both kings when it can. Captured pieces block until the sequence ends.
* The three-move king restriction does not apply (only kings on the board).
* A side that cannot move loses. 1 king vs 1 king is a draw unless a shot is
  forced (Art. 21.1); the exact 1v1 solve agrees: its longest win is 3 plies.
* **Art. 18, 7-move rule:** with 2 kings vs 1 the player with two kings must win
  within seven moves, otherwise the game is a draw. The solver computes exact
  distances without the rule; the rule is applied afterwards as "win in at most
  13 plies with the 2 kings to move, 14 plies with the lone king to move"
  (7 moves of the 2-king side, counted from the moment the ending arises).

## Checks

* Move graph: every one of the 368,064 states on 12x12 (122,500 on 10x10) was
  compared with the independent Python reference `frisian_ref.py`
  (`check_k2v1.py`): 0 mismatches.
* Values: every state satisfies the minimax equations (built-in check, 0 bad states).

## Results, quiet positions (neither side has a capture)

A quiet position here is one where **neither side** has a capture available (B's definition),
so the same 82,864 positions (12x12) / 23,954 (10x10) are counted once with each side to move.

| | 12x12, 2 kings to move | 12x12, lone king to move | 10x10, 2 kings to move | 10x10, lone king to move |
|---|---|---|---|---|
| quiet positions | 82,864 | 82,864 | 23,954 | 23,954 |
| won for the 2 kings (no move limit) | 82,756 (99.87%) | 79,606 (96.07%) | 23,902 (99.78%) | 22,912 (95.65%) |
| draw | 108 (27 symmetry classes) | 3,258 (865 classes) | 52 (13 classes) | 1,042 (289 classes) |
| lone king wins | 0 | 0 | 0 | 0 |
| longest win | 35 plies (18 moves) | 38 plies | 17 plies (9 moves) | 18 plies |
| **won within 7 moves (Art. 18)** | **19,996 (24.1%)** | **1,604 (1.9%)** | 23,202 (96.9%) | 20,168 (84.2%) |

(Positions count the two white kings as an unordered pair; "symmetry classes" use the four
board symmetries that keep dark squares dark.)

**Answer.** Without a move limit, 2 kings still beat 1 king on 12x12 almost always, just as on
10x10. But the wins are about twice as long: the longest takes 18 moves of the 2-king side
(9 on 10x10), and most take 11 to 16. Under the Frisian 7-move rule only 24.1% of quiet
positions with the kings to move (1.9% with the lone king to move) are won in time, against
96.9% / 84.2% on 10x10. So on 12x12 with the current rules, 2 kings vs 1 is in practice a draw
unless the lone king is already badly placed.

Win lengths, quiet positions, 12x12, 2 kings to move (plies: count):
3:10714 5:1352 7:1292 9:1422 11:2624 13:2592 | 15:2332 17:2900 19:7040 21:17992 23:17788
25:3656 27:1144 29:3662 31:5152 33:1084 35:10

### The drawn positions (no move limit)

Every drawn quiet position with the 2 kings to move is a zugzwang: every move of either
white king lets the lone king capture one of them, after which 1 vs 1 is a draw
(checked for all 27 classes). Example 12x12, white to move: W K16, K28; B K4, all three on
one column. Neither side can capture now, but any white move unblocks a capture for the
lone king. The drawn positions with the lone king to move are those where it can step into
such a fork. Full lists: `draws_and_longest_12x12.txt` (and `_10x10`).

## 14x14 and 16x16

Same rules, nothing changed for the bigger boards (an assumption: no rulebook covers them).
Board: dark squares (r + c) odd, numbered row by row from the top. The move graph was again
checked state by state against `frisian_ref.py` (931,588 states on 14x14, 2,080,768 on 16x16,
0 mismatches) and passes the minimax check. Solve time 3 s and 8 s.

| quiet positions (no capture for either side) | 10x10 | 12x12 | 14x14 | 16x16 |
|---|---|---|---|---|
| positions (each side to move) | 23,954 | 82,864 | 233,912 | 568,694 |
| won, 2 kings to move, no limit | 99.78% | 99.87% | **9.19%** | **6.12%** |
| won, lone king to move, no limit | 95.65% | 96.07% | **0.14%** | **0.07%** |
| longest win (plies), kings / lone king to move | 17 / 18 | 35 / 38 | 9 / 8 | 9 / 8 |
| won within 7 moves, 2 kings to move | 96.9% | 24.1% | 9.19% | 6.12% |
| won within 7 moves, lone king to move | 84.2% | 1.9% | 0.14% | 0.07% |
| draws, 2 kings to move | 52 | 108 | 212,410 | 533,912 |

**From 14x14 on, 2 kings against 1 is a general draw, even without the 7-move rule.**
The kings win only by a short tactic (at most 9 plies) against a badly placed lone king; there is
no forced win from any ordinary position. 12x12 is the largest of these boards where 2 kings
still win in general (without the move limit).

### Longest win, 12x12

W K5, K11; B K39, white to move: won in 35 plies (`K2V1_PV=5,11,39,w ./k2v1 12` prints the
line); the black king is finally forced to take a king and the other king takes it back.

## 3 kings vs 1 king on 14x14

Solver `k3v1.cpp` (`g++ -O2 -fopenmp`; needs the 2v1 table: `K2V1_EXPORT=v14.bin k2v1 14`, then
`k3v1 14 v14.bin examples.txt`; about 1 minute on 4 cores, 400 MB). Moves are generated on the fly;
when the lone king captures, the result is looked up in the exact 2v1 / 1v1 table.
Checks: 40,000 random states compared with `frisian_ref.py` (0 mismatches; 30,000 on 10x10 too),
and every state satisfies the minimax equations.

The official rules have no move limit for 3 kings vs 1 (Art. 18 covers only 2 vs 1). Where the lone
king takes a king and a 2 vs 1 follows, the no-limit 2 vs 1 value is used; on 14x14 every 2 vs 1 win
takes at most 5 White moves, so the 7-move rule would change nothing there.

| quiet positions (no capture for either side), 14x14 | 3 kings to move | lone king to move |
|---|---|---|
| positions | 5,327,328 | 5,327,328 |
| won for the 3 kings | 5,327,296 (99.9994%) | 5,145,684 (96.59%) |
| draw | 32 (8 symmetry classes) | 181,644 (3.41%) |
| lone king wins | 0 | 0 |
| longest win | 15 plies (8 moves) | 18 plies (9 moves) |

Win lengths, 3 kings to move (plies: count): 1:214 3:1132714 5:943500 7:1621356 9:1324176
11:290540 13:14788 15:8. (Win in 1 = a move that leaves the lone king without a move.)

**Answer.** On 14x14, 3 kings beat 1 king: every quiet position with the kings to move is won
except 32 positions, all within 8 moves. The 32 draws are forks again (every move lets the lone king
take a king, and 2 vs 1 on 14x14 is a draw), e.g. W K2, K9, K10; B K8. With the lone king to move,
3.4% are draws: it can force the capture of a king, and the 2 vs 1 that follows is a draw on this board.
Like on 10x10 (Malay as well), the win is a combination: in the longest line
(W K5, K18, K19; B K21, `K3V1_PV=5,18,19,21,w`) White gives up two kings at ply 14 so that the
third takes the lone king.

For comparison (quiet, 3 kings to move / lone king to move): 10x10 no draws / 772 draws, longest
13 / 16 plies; 12x12 no draws / 5,656 draws, longest 31 / 38 plies (the long ones go through a slow
2 vs 1 win, which the 7-move rule would make a draw). Full output in `results_3v1_*.txt`.

## 3 kings vs 1 king on 16x16

Same solver and rules (`k3v1 16 v16.bin`, 85 million states, about 4 minutes on 4 cores, 1.2 GB).
40,000 random states checked against `frisian_ref.py` (0 mismatches); minimax check 0 bad states.

| quiet positions (no capture for either side), 16x16 | 3 kings to move | lone king to move |
|---|---|---|
| positions | 17,698,508 | 17,698,508 |
| won for the 3 kings | 17,698,464 (99.9998%) | 17,093,124 (96.58%) |
| draw | 44 (11 symmetry classes) | 605,384 (3.42%, 151,346 classes) |
| lone king wins | 0 | 0 |
| longest win | 17 plies (9 moves) | 20 plies (10 moves) |

Win lengths, 3 kings to move (plies: count): 1:278 3:2773234 5:2029508 7:4075328 9:6013016
11:2556424 13:249216 15:1452 17:8.

**Answer.** 3 kings beat 1 king on 16x16 too, almost exactly as on 14x14: 44 drawn quiet positions
with the kings to move (all forks, checked for the 11 classes, e.g. W K2, K10, K11; B K9), and the
longest win grows by one move per board size (15 plies on 14x14, 17 on 16x16). Longest line:
W K6, K21, K22; B K24, white to move (`K3V1_PV=6,21,22,24,w`).

## 3 kings vs 1 king on 18x18 to 26x26

Solver `kvs1.cpp` (1 byte per position, white kings stored as a combination, moves generated on the
fly, 1v1 then 2v1 then 3v1, checkpoint every 10 minutes; `kvs1_run_big.sh`). It reproduces the
14x14 2v1 and 3v1 results exactly. Every board: minimax consistency check 0 bad states, 20,000 random
states compared with `frisian_ref.py`, 0 mismatches.

| quiet positions | 14x14 | 16x16 | 18x18 | 20x20 | 22x22 | 24x24 | 26x26 |
|---|---|---|---|---|---|---|---|
| positions (each side to move) | 5,327,328 | 17,698,508 | 50,419,620 | 127,421,520 | 292,660,024 | 621,778,596 | 1,238,270,556 |
| draws, 3 kings to move (classes) | 32 (8) | 44 (11) | 56 (14) | 68 (17) | 80 (20) | 92 (23) | 104 (26) |
| longest win, kings / lone king to move (plies) | 15 / 18 | 17 / 20 | 17 / 20 | 17 / 20 | 17 / 22 | 17 / 22 | 19 / 22 |
| won, lone king to move | 96.59% | 96.58% | 96.68% | 96.85% | 97.03% | 97.25% | 97.44% |
| solve time (4 cores) | 1 min | 4 min | 10 min | 26 min | 68 min | 2.5 h | 2.3 h* |

(*26x26: about 4 h of solving in total; it was paused after round 9 and resumed from its checkpoint.)
On 26x26 the longest win with the kings to move grows to 19 plies (400 positions).

The drawn positions with the kings to move grow by exactly 12 per board size (3 symmetry classes),
all forks along the edge (e.g. 18x18: W K2, K11, K12; B K10). 2 vs 1 stays a general draw on all
these boards (under 5% of quiet positions won). Statistics and lists of all drawn positions with the
3 kings to move: project files `frisian_endgames/3v1_big/`.
