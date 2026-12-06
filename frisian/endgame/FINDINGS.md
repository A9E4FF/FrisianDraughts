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
