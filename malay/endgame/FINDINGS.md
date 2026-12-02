# Malay endgames: how many kings are needed to win against one king

Question (B, 2 Dec 2026): how many kings are needed to capture a lone king under the Malay rules (gap capture, kings also move along rows and columns, club rule, 50-move rule)? Unknown so far.

**Answer: three kings win, two kings do not.** Three kings force a win from 99.7% of all positions with the attackers to move, in at most 19 plies (10 attacker moves). Two kings win only when the lone king is already in a tactic of at most 3 plies, so 2 kings against 1 is a draw (and ends by the 50-move rule). A fourth king adds little: 99.995% of positions with the attackers to move are won, again in at most 19 plies.

## Method

Exact retrograde analysis (distance to win in plies) of every kings-only position with K attacker kings against one defender king on the 10x10 board, both sides to move, with the rules of `malay_ref.py` (gap capture for kings, flying kings on diagonals and on rows and columns, mandatory maximal capture, club rule: a side with pieces and no move wins, a side with no pieces loses). Without men the three-quiet-move limit does not apply. Captures can go both ways, so positions with fewer pieces are included.

Files: `kings_retro.cpp` (solver, `g++ -O2 -std=c++17 -o kings_retro kings_retro.cpp`, `./kings_retro K`), `kings_retro.py` (the same analysis in pure Python on top of `malay_ref.py`, K = 1 and 2 only, about 20 s), `verify_pv.py` (checks).

Checks:
- The Python solver and the C++ solver agree exactly for K = 1 and K = 2 (state counts, wins by distance).
- 20,000 random kings-only positions (2, 3 and 4 attacker kings, both sides to move): the C++ successor positions equal the Python reference's, 0 mismatches.
- 400 principal variations of 3v1 wins, replayed in `malay_ref.py`: every move legal, the final position is a reference win for the attackers, the length equals the claimed distance, 0 bad.

## Results (positions counted over all placements, squares 1 to 50)

| attackers | side to move | positions | attackers win | draw | longest win |
|---|---|---|---|---|---|
| 1 king | attacker | 2,450 | 400 (capture at once) | 2,050 | 1 ply |
| 2 kings | attacker | 58,800 | 19,736 (16,232 capture at once, 3,504 in 3 plies) | 39,064 | 3 plies |
| 2 kings | lone king | 58,800 | 196 (lost in 2 plies) | 55,340 | 2 plies |
| 3 kings | attacker | 921,200 | 918,146 (99.67%) | 3,054 | 19 plies |
| 3 kings | lone king | 921,200 | 569,370 (61.8%) | 326,602 | 20 plies |
| 4 kings | attacker | 10,593,800 | 10,593,266 (99.995%) | 534 | 19 plies |
| 4 kings | lone king | 10,593,800 | 8,561,452 (80.8%) | 1,865,774 | 20 plies |

"Lone king to move" rows count wins of the attackers. The lone king wins only by capturing (all attackers at once in 25,226 of the 3v1 positions) or, in 2 positions with 3 kings (96 with 4), by being stuck, which the club rule rewards.

What decides the result:
- With 3 kings the lone king is lost in 97.1% of positions where it has no capture (550,324 of 566,822) and only draws in 2.9%. The draws in the lone king's favour come almost entirely from positions where it has a capture: it must capture, takes one king, and the game is 2 kings against 1, which is a draw (310,106 of the 354,378 such positions). So the attackers must never leave a king where it can be taken, even as a "trade".
- The 3,054 drawn 3v1 positions with the attackers to move are almost all lone kings on the edge (2,894, mostly on 5, 46, 1, 6, 45, 50, 2, 16, 49 and 35) where every attacker move walks into a capture, so they are tempo problems, not a missing mating pattern.
- Typical wins are short: 3v1 wins with the attackers to move are 1 ply (327,508), 3 (129,478), 5 to 15 (about 460,000) and only 4,044 take 17 or 19 plies. Distances are odd for the attackers to move and even for the lone king to move.

## What it means for the rules and the engine

- The 50-move rule (100 plies) never matters for 3 or more kings against 1: the longest forced win is 20 plies. It only decides the drawn 2v1 and 1v1 endings. 
- Engine search: a search depth of about 20 plies finds every 3v1 win. Below that the engine needs an evaluation that scores "3 or more kings, no men, against a lone king" as a win and "2 against 1" as a draw. A kings-only endgame table is cheap if wanted: 3v1 has 2.0 million states (the solver builds it in 2 seconds), 4v1 23.7 million (40 seconds, 25.6 million index slots); the file format would be the same win/draw/loss plus distance as in `kings_retro.cpp`. No table is needed for correctness.
- Keep the capture check in the search: a lone king with a capture is the only way for it to draw 3v1, so the engine, when ahead 3 to 1, should prefer moves that leave the lone king no capture (the table shows this is exactly the winning plan).
- Limits of this study: only kings against one king, no men on the board, 10x10 board. Positions with men (three-quiet-move limit applies) and 3v2, 4v2 and similar endings are not covered. Win distances are game-theoretic plies, not engine search depth.

## Local explorer page

`page/` builds `malay_kings_endgames.html`, a single local file (not published): a Lidraughts-styled board with an exact 3v1 trainer (every move with its exact result), a "how to win" guide, and an edge-case browser (all 3,054 drawn 3v1 positions, the 4th king that fixes each, worked lines for 4 and 5 kings). Build: dump the tables (`./kings_retro 3 /tmp/k3.bin`, `./kings_retro 4 /tmp/k4.bin`), build `kings_dfs`, run `python3 -I page/build_data.py` then `python3 -I page/build_page.py`. Finding from the model lines: in 400 sampled optimal 3v1 wins of 3 plies or more, White always gives up one or two kings in the last 2 to 6 plies (a forced-capture combination).
