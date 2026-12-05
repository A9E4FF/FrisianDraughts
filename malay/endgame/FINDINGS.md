# Malay endgames: how many kings are needed to win against one king

Question (B, 2 Dec 2026): how many kings are needed to capture a lone king under the Malay rules (gap capture, kings also move along rows and columns, club rule, 50-move rule)? Unknown so far.

**Answer: three kings win, two kings do not.** Three kings force a win from 99.7% of all positions with the attackers to move, in at most 19 plies (10 attacker moves). Two kings win only when the lone king is already in a tactic of at most 3 plies, so 2 kings against 1 is a draw (and ends by the 50-move rule). A fourth king adds little: 99.995% of positions with the attackers to move are won, again in at most 19 plies. **Even five kings do not always win:** 108 positions (27 up to symmetry) are drawn, because every attacker move allows a compulsory multi-capture of 3 to 5 kings. **Three kings against two is mostly a draw** (see the 3v2 section).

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
| 5 kings | attacker | 95,344,200 | 95,344,092 (99.9999%) | 108 | 19 plies |
| 5 kings | lone king | 95,344,200 | 83,592,808 (87.7%) | 10,882,628 | 20 plies |

"Lone king to move" rows count wins of the attackers. The lone king wins only by capturing (all attackers at once in 25,226 of the 3v1 positions) or, in 2 positions with 3 kings (96 with 4, 2,262 with 5), by being stuck, which the club rule rewards.

What decides the result:
- With 3 kings the lone king is lost in 97.1% of positions where it has no capture (550,324 of 566,822) and only draws in 2.9%. The draws in the lone king's favour come almost entirely from positions where it has a capture: it must capture, takes one king, and the game is 2 kings against 1, which is a draw (310,106 of the 354,378 such positions). So the attackers must never leave a king where it can be taken, even as a "trade".
- The 3,054 drawn 3v1 positions with the attackers to move are almost all lone kings on the edge (2,894, mostly on 5, 46, 1, 6, 45, 50, 2, 16, 49 and 35) where every attacker move walks into a capture, so they are tempo problems, not a missing mating pattern.
- Typical wins are short: 3v1 wins with the attackers to move are 1 ply (327,508), 3 (129,478), 5 to 15 (about 460,000) and only 4,044 take 17 or 19 plies. Distances are odd for the attackers to move and even for the lone king to move.

## Five kings against one: 108 draws

`kings_ab.cpp` (below) solves 5v1 completely (211.9 million index slots, about 4 minutes on 4 cores). 108 positions with the attackers to move are drawn, 27 up to the four board symmetries, all with the lone king on the edge or one square in (1, 2, 3, 5, 6, 10, 16, 25, 26, 35, 41, 45, 46, 48, 49, 50). Example: kings on 3, 21, 22, 24, 33, lone king on 1, White to move. In every one, each attacker move (41 to 85 per position) lets the lone king capture 3, 4 or all 5 kings in one compulsory maximum capture; the best the attackers can get is a drawn 2v1 or 1v1. Independent check (`page/gen_draws51.py`): for every attacker move in all 108 positions, `malay_ref.py` generates the lone king's replies, and the separate `kings_retro` 4v1 table confirms one of them reaches a position the attackers do not win. Earlier work had only shown that a fifth king added to the 534 drawn 4v1 positions wins; that remains true.

## Three kings against two

`kings_ab.cpp` solves 3v2 with every smaller ending (3v1, 2v2, 1v2, ...) in about 15 seconds on 4 cores (48.0 million index slots).

| position set | side to move | positions | White wins | draw | Black wins | longest |
|---|---|---|---|---|---|---|
| all | White | 21,187,600 | 11,514,672 (54.3%) | 9,636,934 (45.5%) | 35,994 (0.2%) | 27 plies |
| all | Black | 21,187,600 | 314,306 (1.5%) | 19,756,682 (93.2%) | 1,116,612 (5.3%) | 28 plies |
| quiet (no capture for either side) | White | 5,335,618 | 666,722 (12.5%) | 4,668,896 (87.5%) | 0 | 27 plies |
| quiet | Black | 5,335,618 | 4,346 (0.1%) | 5,262,452 (98.6%) | 68,820 (1.3%) | 24 plies |

- **3 kings do not beat 2.** With Black to move in a quiet position Black holds 99.9%. White's 54% with White to move comes from black kings already en prise; in quiet positions White wins 12.5%, mostly 3 or 5 ply tactics, and about 172,000 real manoeuvring wins (11 to 27 plies).
- Black pairs in the corners or on the edge (46+50, 45+50, 5+50, 1+45, ...) hold in 100% (rounded) of quiet positions with White to move; adjacent centre pairs (12+18, 17+22, 29+34, 33+39) hold only 41%.
- Black wins 5.3% with Black to move, 894,756 of them at once by capturing all three white kings. In 52 positions White loses by the club rule: every White move leaves Black stuck.
- 2v2 (part of the same run): 11.3% won for the side to move (1 or 3 plies, tactics), 0.2% lost, 88.5% drawn, identical for both colours as it must be.
- The 50-move rule never matters (longest win 28 plies).

Checks (`verify_ab.py`, `kings_ab_stats.cpp`): `kings_ab` reproduces the `kings_retro` 3v1 and 4v1 numbers exactly (all distances); 400 optimal 3v2 lines replayed in `malay_ref.py` with 0 bad; the move generator matches `malay_ref.py` on 30,000 random positions (3v2, 2v2, 2v3, 3v1, 4v1, 5v1; 14,520 with captures), 0 mismatches; the 3v2 table is identical under all four board symmetries (127 million comparisons, 0 differences).

Solver: `g++ -O2 -fopenmp -std=c++17 -o kings_ab kings_ab.cpp`, `./kings_ab AMAX BMAX [dumpdir]`. It stores no move graph: each material class is solved after the smaller ones, positions with a capture are resolved from the smaller classes in a forward pass, and the rest by unmoving kings backwards level by level (quiet king moves are reversible). Memory is about 4 bytes per index slot, so 4v2 (C(50,4)·C(50,2)·2 = 564 million slots) needs about 3 GB with this layout.

## Four kings against two: a win

`./kings_ab 4 2` solves 4v2 with every smaller ending in 8 minutes on 4 cores (564 million index slots, about 4 GB of memory; dump 1.7 GB).

| position set | side to move | positions | White wins | draw | Black wins | longest |
|---|---|---|---|---|---|---|
| all | White | 238,360,500 | 225,850,232 (94.8%) | 12,256,646 (5.1%) | 253,622 (0.1%) | 63 plies |
| all | Black | 238,360,500 | 84,902,387 (35.6%) | 146,858,427 (61.6%) | 6,599,686 (2.8%) | 64 plies |
| quiet (no capture for either side) | White | 42,195,804 | 42,164,813 (99.93%) | 30,991 (0.07%) | 0 | 59 plies |
| quiet | Black | 42,195,804 | 33,997,272 (80.6%) | 7,925,882 (18.8%) | 272,650 (0.6%) | 64 plies |

- **4 kings beat 2**: with White to move a quiet position is won 99.93% of the time. The extra king does against two what the third king does against one.
- With Black to move in a quiet position Black still draws 18.8%, using the tempo to force a capture or exchange. Best black pairs with Black to move: on the edge next to a corner (41+46, 5+10, 45+50, 1+6), about 50 to 57%; centre pairs about 2%.
- Wins are long: up to 63 plies (White to move) and 64 (Black to move), most quiet wins 13 to 31 plies. Still below 100 plies, so the 50-move rule never decides 4v2 with best play.
- Checks: 400 optimal lines replayed in `malay_ref.py` (0 bad); move generator vs reference on 30,000 positions (0 mismatches); table identical under the four board symmetries (1.43 billion comparisons, 0 differences); the smaller classes computed in the same run equal the earlier runs (3v2, 4v1).
- The explorer's trainer holds the 4v2 table (with 0v2 to 3v2): `kings_ab_pack.cpp` keeps one position per symmetry class (130.5 million) and zeroes the rest, 55 MB compressed; the page is about 85 MB and needs about 600 MB of browser memory (loads in about 6 s in desktop Chrome). Checked in the browser against the dumps: 3,000 random 2v2/3v2/4v2 positions and all positions of the five stored lines, 0 differences.

## Five kings against two: an even clearer win

`kings_ab_big.cpp` solves one large class with one byte per position (code: 0 draw, 1 + d win, 128 + d loss, 255 invalid) plus one candidate bit, reading all smaller classes from `kings_ab` dumps. Instead of move counters it marks the predecessors of positions won by the opponent as candidates and checks them forward, level by level, so distances stay exact. On 4v2 it reproduces the `kings_ab` table in every one of the 564 million slots (194 s instead of 470 s). 5v2 (5.19 billion slots, about 7 GB of memory) takes 28 minutes on 4 cores: `./kings_ab_big 5 2 big52.code ab42 ab`.

| position set | side to move | positions | White wins | draw | Black wins | longest |
|---|---|---|---|---|---|---|
| all | White | 2,097,572,400 | 2,050,025,280 (97.73%) | 46,144,302 (2.20%) | 1,402,818 (0.07%) | 59 plies |
| all | Black | 2,097,572,400 | 1,322,857,490 (63.07%) | 743,526,792 (35.45%) | 31,188,118 (1.49%) | 62 plies |
| quiet | White | 274,609,800 | 274,609,448 (99.9999%) | 352 | 0 | 39 plies |
| quiet | Black | 274,609,800 | 255,601,998 (93.08%) | 17,924,960 (6.53%) | 1,082,842 (0.39%) | 58 plies |

- With White to move a quiet 5v2 position is drawn in only 352 cases out of 274.6 million.
- With Black to move Black still draws 6.5% of quiet positions (4v2: 18.8%); the best pairs are again on the edge near a corner (32+46, 5+19, 41+46, 5+10: about a third), centre pairs about 0.4%.
- Wins are a little shorter than in 4v2 (longest 59 and 62 plies against 63 and 64); the 50-move rule never decides 5v2 either.
- Checks (`kings_ab_bigstats.cpp`, `verify_ab.py`): table identical under the four board symmetries (12.6 billion comparisons, 0 differences); 400 optimal lines replayed in `malay_ref.py`, 0 bad.
- The 5v2 table is not in the explorer page (even folded by symmetry it would add several hundred MB).

## What it means for the rules and the engine

- The 50-move rule (100 plies) never matters for 3 or more kings against 1: the longest forced win is 20 plies. It only decides the drawn 2v1 and 1v1 endings. 
- Engine search: a search depth of about 20 plies finds every 3v1 win. Below that the engine needs an evaluation that scores "3 or more kings, no men, against a lone king" as a win and "2 against 1" as a draw. A kings-only endgame table is cheap if wanted: 3v1 has 2.0 million states (the solver builds it in 2 seconds), 4v1 23.7 million (40 seconds, 25.6 million index slots); the file format would be the same win/draw/loss plus distance as in `kings_retro.cpp`. No table is needed for correctness.
- Keep the capture check in the search: a lone king with a capture is the only way for it to draw 3v1, so the engine, when ahead 3 to 1, should prefer moves that leave the lone king no capture (the table shows this is exactly the winning plan).
- Limits of this study: only kings against one king, no men on the board, 10x10 board. Positions with men (three-quiet-move limit applies) and 4v2 and larger endings are not covered. Win distances are game-theoretic plies, not engine search depth.

## Local explorer page

`page/` builds `malay_kings_endgames.html`, a single local file (not published): a Lidraughts-styled board with an exact 3v1 trainer (every move with its exact result), a "how to win" guide, and an edge-case browser (all 3,054 drawn 3v1 positions, the 4th king that fixes each, worked lines for 4 and 5 kings). It also lists the 108 drawn 5v1 positions (the trainer shows the result of every attacker move) and has a 3 vs 2 tab with the results above; the trainer holds the whole 3v2 table (with 2v2 and 1v2), so any position with up to 3 white and 2 black kings is evaluated exactly (page about 24 MB). Build everything with `sh page/make_page.sh [workdir]` (about 10 minutes on 4 cores: the tables, `gen_draws51.py`, `gen_edge4.py`, then `build_data.py` and `build_page.py`). Finding from the model lines: in 400 sampled optimal 3v1 wins of 3 plies or more, White always gives up one or two kings in the last 2 to 6 plies (a forced-capture combination).

## Drawn positions with 5 to 8 kings against 1 (attackers to move)

Question (B, 5 Dec 2026): are there drawn positions with 6 kings against 1 with the 6 kings to move, and can this be shown without a full 6v1 table?

**Answer: yes, and also with 7 and 8 kings.** Proven draws with the attackers to move:

| attackers | proven draws | up to symmetry | kings the lone king takes after each attacker move |
|---|---|---|---|
| 5 | 108 | 27 | 3 to 5 (equals the full 5v1 table of `kings_ab`) |
| 6 | 136 | 34 | 4 to 6 |
| 7 | 122 | 31 | 5 to 7 |
| 8 | 76 | 19 | 6 to 8 |

Example (6v1): White kings 3, 7, 21, 23, 24, 43, Black king 1, White to move. White has 86 legal moves; after each, the compulsory maximal capture of the Black king takes 4, 5 or all 6 kings, leaving a drawn 2v1, 1v1 or no White king at all. 8v1 example: White 3, 12, 24, 25, 28, 31, 40, 43, Black 1.

Proof method (`kings_lonedraw.cpp`): a certificate search over every placement (symmetry: the 4 maps of the dark-square board that keep the move rules). A position is accepted when the attackers have no capture, have a move, and after every attacker move the lone king has a maximal capture into a position with the attackers to move that is not an attacker win, by the exact table (up to 4 attackers) or by an earlier certificate (5 or more). Each accepted position therefore is a complete, finite proof of a draw. For 6 to 8 attackers the captures always leave 2 kings or fewer, so the proofs only need the 2v1 table.

Checks: on 4v1 the search finds all 534 draws of the exact table, on 5v1 exactly the 108 of the full table; all 442 certificates (44,516 attacker moves) replayed in `malay_ref.py` with `verify_lonedraw.py`, 0 mismatches. Positions: `lonedraw_positions.txt` ("D a1 a2 ...", squares 1 to 50). Runtime with 4 threads: 6v1 30 s, 7v1 3 min, 8v1 15 min.

What these positions are: not zugzwangs in the usual sense. In 132 of the 136 6v1 draws, and in all 7v1 and 8v1 draws, the lone king already threatens to take every attacker (if it were its move). The attackers sit with one-square gaps along a route the flying king can follow; moving a king off the route leaves enough on it, moving one into a gap opens another route, and the lone king itself cannot be taken because no attacker has an empty square in front of it. Almost all have the lone king on square 1 or 5 (by symmetry also 46 and 50), a few on 2, 3 or 10.

Full 6v1 table (B, 5 Dec 2026): `DRAWS=d.txt LONGEST=l.txt ./kings_ab 6 1` solves 6v1 with distances (1.59 billion index slots, 23 minutes for the 6v1 class on 4 cores, about 10 GB of memory, no dump). Result with the 6 kings to move: 699,190,800 positions, 699,190,664 won, 136 drawn, 0 lost. The 136 draws are exactly the certificate list above, so **6v1 has no draw from a quiet position**: every draw is one where each attacker move allows a 4 to 6 king capture. Wins with White to move by plies: 1: 338,256,944, 3: 215,798,120, 5: 125,822,330, 7: 19,200,026, 9: 101,874, 11: 6,522, 13: 2,306, 15: 2,096, 17: 426, 19: 20. The longest win is 19 plies, the same as 3v1, 4v1 and 5v1. The longest lines are not new manoeuvres: White gives up 3 kings at once in the first 2 plies (example W 3, 11, 25, 32, 34, 42 v 5: 34-35, the lone king takes 3 kings) and then plays the longest 3v1 win. With the lone king to move: 641,961,376 lost, 53,561,910 drawn, 3,667,514 won by the lone king (captures all, or stuck). 200 longest lines (17 and 19 plies) replayed in `malay_ref.py`, 0 bad.

Proven versus open:
- Proven: every listed position is a draw, and for 6v1 the list is complete (full table).
- Not proven: that the lists are complete for 7 and 8 kings. A draw where some attacker move leaves the lone king no capture would not be found (3v1 has 104 such draws among its 3,054; 4v1, 5v1 and 6v1 have none). Not checked: 9 or more kings (9v1 would take about 75 minutes with this tool).
- Practical meaning: these are composed traps. In play, the side with many kings simply avoids such set-ups; 3 or more kings still win almost every position.
