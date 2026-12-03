#!/usr/bin/env python3
"""Checks for dameo_ref.py: hand-derived positions and playout sanity.

Run: python3 -I dameo/test_dameo.py   (from the repository root)
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import dameo_ref as D  # noqa: E402

W, B, M, K = D.WHITE, D.BLACK, D.MAN, D.KING


def sq(name):
    return ("abcdefgh".index(name[0]), int(name[1]) - 1)


def board(pieces):
    b = [None] * 64
    for name, pc in pieces.items():
        c, r = sq(name)
        b[D.idx(c, r)] = pc
    return b


def captures(b, side):
    return [m for m in D.legal_moves(b, side) if m[0] == "c"]


def check(cond, msg):
    if not cond:
        raise AssertionError(msg)
    print("ok  ", msg)


def test_start_depth1_hand_checked():
    # 8 vertical runs + 7 + 7 diagonal runs = 22 (worked out by hand)
    n = D.perft(D.initial_board(), W, 1)
    check(n == 22, f"start position: 22 White moves at depth 1 (got {n})")


def test_man_backward_capture():
    # White man d5 jumps the black man on d4 backwards to d3.
    b = board({"d5": (W, M), "d4": (B, M)})
    caps = captures(b, W)
    ok = any(m[2] == (sq("d4"),) and m[1][-1][1] == sq("d3") for m in caps)
    check(ok, "man captures backwards (d5 over d4 to d3)")


def test_king_flying_landing_any_square():
    # White king d1 (rookwise), black man d4, empty d5..d8: four landing squares.
    b = board({"d1": (W, K), "d4": (B, M)})
    lands = sorted(D.sq_name(m[1][-1][1]) for m in captures(b, W))
    check(lands == ["d5", "d6", "d7", "d8"], f"king lands on any empty square beyond ({lands})")


def test_maximum_capture_is_mandatory():
    # c3 has a two-capture (c4 -> c5, then d5 -> e5); g5 has only a one-capture (g6 -> g7).
    b = board({"c3": (W, M), "c4": (B, M), "d5": (B, M), "g5": (W, M), "g6": (B, M)})
    moves = D.legal_moves(b, W)
    check(moves and all(len(m[2]) == 2 for m in moves),
          "maximum capture: only the two-piece capture is legal")


def test_promotion_only_when_move_ends_on_back_row():
    # d6 jumps d7 to d8 (back row), jumps e8 to f8, then jumps f7 down to f6:
    # the move passes the back row but ends on f6, so the man is not crowned.
    b = board({"d6": (W, M), "d7": (B, M), "e8": (B, M), "f7": (B, M)})
    moves = D.legal_moves(b, W)
    mid = [m for m in moves if m[1][-1][1] == sq("f6")]
    check(mid and not mid[0][3], "man passing the back row mid-capture is not crowned")


def test_man_captures_king():
    # Black king on e5 is taken by the white man on e4 (short leap to e6).
    b = board({"e4": (W, M), "e5": (B, K)})
    caps = captures(b, W)
    check(any(m[2] == (sq("e5"),) for m in caps), "man captures an enemy king")


def test_king_blocked_by_man_on_d6():
    # White king d1, black man d4, black man d6: only d1xd5xd7 and d1xd5xd8.
    b = board({"d1": (W, K), "d4": (B, M), "d6": (B, M)})
    seqs = sorted(D.move_text(m) for m in captures(b, W))
    check(seqs == ["d1xd5xd7", "d1xd5xd8"], f"king blocked by d6 man ({seqs})")


def test_playouts_no_crash():
    results = {}
    for s in range(300):
        res, _ = D.random_playout(s)
        results[res] = results.get(res, 0) + 1
    check(sum(results.values()) == 300, f"300 random playouts finished ({results})")


if __name__ == "__main__":
    test_start_depth1_hand_checked()
    test_man_backward_capture()
    test_king_flying_landing_any_square()
    test_maximum_capture_is_mandatory()
    test_promotion_only_when_move_ends_on_back_row()
    test_man_captures_king()
    test_king_blocked_by_man_on_d6()
    test_playouts_no_crash()
    print("all checks passed")
