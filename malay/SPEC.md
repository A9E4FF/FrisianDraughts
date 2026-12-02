# Malay Draughts: variant spec (roadmap step 1.1) and status

Source: WFD Official Tournament Book, World Championships Classic, Harlingen 2024, page 14.
The book says the setup and rules are the same as Frisian Draughts, with these differences:

1. A piece captures only if there is an empty square between it and the opponent's piece.
2. A king captures only if there is at least one empty square between it and the opponent's piece.
3. Kings also move vertically and horizontally.
4. Club rule (De Ruge Wolf): a player who is stuck and cannot capture or move wins.

The book gives no board size, no diagrams (they did not come through in the text), no notation, and no positional weights.

## Interpretation used in `malay_ref.py` (switches in `RULES`)

| Switch | Meaning | Default |
|---|---|---|
| `gap_capture` | Adjacent pieces cannot be captured. A man captures a piece two lattice steps away (the square between must exist and be empty) and lands directly behind it. A king needs at least one empty square before the captured piece and may land on any empty square beyond. The same applies after each jump in a sequence. | on |
| `king_ortho_moves` | Kings fly along the four orthogonal lines (next dark square in a row or column) as well as the four diagonals. | on |
| `club_rule` | A stuck side wins instead of losing. `result()` reports it; perft is unaffected. | off |

Everything else is plain Frisian: 10x10 assumed, mandatory maximal capture by value (man 1000, king 1999), king capture preferred on equal value, three quiet king moves limit, men move one step forward diagonally and capture in all eight directions.

## Open points (readings confirmed by B except the club rule)

- Does "piece" in rule 1 mean men too? The reading above makes men unable to capture adjacent pieces, which changes the opening a lot: Malay perft is 9, 25, 128, 606, 3091 at depths 1 to 5 against Frisian 9, 81, 658, 3874, 21265, because white's first move leaves a hole that black can jump into.
- Is the board 10x10, and is the start position the Frisian one?
- Does the club rule apply to every game or only to club events? It is off by default.
- Do the three-quiet-move king limit and the king value 1999 still hold?

## Status (roadmap steps)

- 1.1 spec: this file. Needs B's answers above.
- 1.2 Python reference: `malay_ref.py`. Anchor passes: with all switches off (`--frisian`), perft 10x10 depths 1 to 6 is 9, 81, 658, 3874, 21265, 102431, the same as Scan.
- Hand tests: `python3 test_malay.py` (11 checks, all pass).
- 1.3 C++ movegen: `malay_movegen.cpp`, run `sh run_tests.sh`. Malay perft 10x10 depths 1 to 6 is 9, 25, 128, 606, 3091, 15744 in both implementations. 22,827 random-playout positions on 10x10 and 22,198 on 12x12 give 0 mismatches. The Frisian engine on Malay positions gives 20,517 mismatches, so the checks bite.
- Rule readings (gap rule for men and kings, king orthogonal moves, 10x10 board) confirmed by B on 2026-12-02. Club rule still off by default.
- Next: wire into Scan's bitboard code (roadmap 1.4 is small here because the board is the Frisian 10x10 board), then 1.5 onward.
