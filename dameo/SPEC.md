# Dameo variant spec (8x8)

Version 1, 3 December 2026. Source of rules: MindSports rules page (Christian Freeling), with decisions by B. Items marked **open** are not decided. The reference implementation is `dameo_ref.py`; it follows this spec.

## 1. Board and setup

- 8x8 board, all 64 squares playable. Files a-h, ranks 1-8.
- White starts on ranks 1-3: 8 men on rank 1, 6 on rank 2 (b2-g2), 4 on rank 3 (c3-f3). Black mirrors this on ranks 6-8. 18 men per side.
- White moves first; turns alternate.

The MindSports page gives the setup only as a diagram. The setup above matches the review, but it must be checked against the diagram before the engine is trusted. **Verify.**

## 2. Men

- Quiet moves: one square forward, straight or diagonally. Men never move sideways or backwards by a quiet move.
- **Linear move (decided by B):** a maximal straight line of contiguous own men along one of the three forward axes (vertical, both diagonals) moves together one square along that axis, if the square in front of the front man is empty. Diagonal lines count. A man with no own-man neighbour on an axis is a line of one, so it may move alone on that axis.
- A man that has another own man next to it on a line (in the same column, or on the same diagonal) cannot step forward alone along that line. It moves only as part of the whole line. Example: men on c2 and c3, with c4 empty. The line c2-c3 moves to c3-c4 together; c3 alone may not go to c4. A man with no neighbour on an axis may step alone along that axis. Its moves on the other axes are unaffected.
- Promotion: a man that ends its move on the far rank becomes a king. For a linear move, only the head man (the front one) is promoted.

## 3. Men captures

- A man captures by a short leap over an adjacent enemy man to the empty square beyond.
- Captures go forwards, backwards and sideways, orthogonally only, never diagonally. (MindSports.)
- A man may capture an enemy king exactly as it captures a man (B, 3 Dec 2026).
- A man passing the far rank during a capture is not crowned; it is crowned only if its move ends there. (MindSports.)

## 4. Kings

- Kings are men that have been crowned.
- Quiet moves: queen-like, any number of empty squares in any of the 8 directions.
- Captures: rookwise (orthogonal only). A king may be captured by a man or by a king. A king jumps an enemy piece from any distance along a line of empty squares, and may land on any empty square beyond the captured piece. (B, 3 Dec 2026.)
- Kings may capture backwards and sideways.

## 5. Captures and maximum capture

- Captures are compulsory, and take precedence over quiet moves.
- Multi-capture: a capture sequence continues while another capture is available. A sequence ends only when no capture is possible.
- Captured pieces stay on the board until the whole move ends, then are removed together. They block movement and cannot be jumped twice.
- A vacated origin square counts as empty during the move; a square may be passed more than once.
- **Maximum capture applies (B, 3 Dec 2026):** the player must choose a move with the largest number of captured pieces. Kings and men count equally. This applies across all pieces.

## 6. End of game and draws

- A player with no legal move loses. This covers no pieces left and all pieces blocked.
- **Draw, one king vs one king (B, 3 Dec 2026):** an immediate draw when each side has exactly one piece, and that piece is a king. Men may not remain on the board.
- **Draw, 50 plies of king moves (B, 3 Dec 2026):** the reference counts plies (one side's turn each) in which only kings made a quiet move. Any man move or any capture by either side resets the count to zero. At 50 the game is a draw. Source: playstrategy ("25 consecutive king moves"), which the authoritative rules file reads as 50 plies.
- **Threefold repetition is a draw (B, 3 Dec 2026):** the same position with the same side to move occurs three times in the game, not necessarily in a row.

## 7. Notation

- Squares: file letter, rank number (for example, `d4`).
- Quiet move: `from-to` for each moving piece, separated by spaces. A linear move lists every moving man, for example `b2-b3 c3-c4`.
- Capture: squares of the path joined by `x`, for example `c3xe5xe7`.
- PDN game type and hub move strings: to be fixed in step 1.5 of the roadmap.

## 8. Open points summary

3. The starting setup against the MindSports diagram (verify).
