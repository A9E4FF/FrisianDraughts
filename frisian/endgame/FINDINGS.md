# Frisian draughts: 2 kings vs 1 king on 12x12 (and 10x10 for comparison)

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

## Results, quiet positions (side to move has no capture)

| | 12x12, 2 kings to move | 12x12, lone king to move | 10x10, 2 kings to move | 10x10, lone king to move |
|---|---|---|---|---|
| quiet positions | 105,456 | 103,012 | 33,480 | 32,260 |
| won for the 2 kings (no move limit) | 104,276 (98.88%) | 99,296 (96.39%) | 32,966 (98.46%) | 31,022 (96.16%) |
| draw | 1,180 (301 symmetry classes) | 3,716 (985 classes) | 514 (133 classes) | 1,238 (342 classes) |
| lone king wins | 0 | 0 | 0 | 0 |
| longest win | 37 plies (19 moves) | 38 plies | 19 plies (10 moves) | 18 plies |
| **won within 7 moves (Art. 18)** | **28,036 (26.6%)** | **3,058 (3.0%)** | 31,858 (95.2%) | 27,254 (84.5%) |

(Positions count the two white kings as an unordered pair; "symmetry classes" use the four
board symmetries that keep dark squares dark.)

**Answer.** Without a move limit, 2 kings still beat 1 king on 12x12 almost always, just as on
10x10. But the wins are about twice as long: the longest takes 19 moves of the 2-king side
(10 on 10x10), and most take 11 to 16. Under the Frisian 7-move rule only 26.6% of quiet
positions with the kings to move (3.0% with the lone king to move) are won in time, against
95.2% / 84.5% on 10x10. So on 12x12 with the current rules, 2 kings vs 1 is in practice a draw
unless the lone king is already badly placed.

Win lengths, quiet positions, 12x12, 2 kings to move (plies: count):
1:30 3:16916 5:1792 7:1480 9:1574 11:3076 13:3168 | 15:2724 17:3504 19:8020 21:20852
23:22128 25:6072 27:1344 29:4102 31:5880 33:1576 35:26 37:12

### The drawn positions (no move limit)

Every drawn quiet position with the 2 kings to move is a zugzwang: every move of either
white king lets the lone king capture one of them, after which 1 vs 1 is a draw
(checked for all 301 classes). Example 12x12, white to move: W K10, K44; B K43.
The black king on 43 attacks K44 orthogonally and lies on K10's diagonal, so any move
leaves one of them en prise. The drawn positions with the lone king to move are those
where it can step into such a fork. Full lists: `draws_and_longest_12x12.txt`
(and `_10x10`).

### Longest win, 12x12

W K5, K16; B K6, white to move: won in 37 plies (`K2V1_PV=5,16,6,w ./k2v1 12` prints the
line); the black king is finally forced to take a king and the other king takes it back.
