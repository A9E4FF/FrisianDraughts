#!/usr/bin/env python3
"""Walk check: replay random games with dameo_ref.py and compare each position's
legal-move count with the C++ generator (movegen.cpp, mode `count`).

Usage (from the repository root, after building the C++ binary):
    g++ -O2 -std=c++17 -o /tmp/dameo_perft dameo/movegen.cpp
    python3 -I dameo/cross_check.py /tmp/dameo_perft [games]
"""
import os
import subprocess
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import dameo_ref as D  # noqa: E402

CODE = {None: ".", (D.WHITE, D.MAN): "w", (D.WHITE, D.KING): "W",
        (D.BLACK, D.MAN): "b", (D.BLACK, D.KING): "B"}


def encode(board, side):
    return "".join(CODE[p] for p in board) + " " + str(side) + "\n"


def main():
    binary = sys.argv[1]
    games = int(sys.argv[2]) if len(sys.argv) > 2 else 300
    positions = []  # (line, python count)
    for seed in range(games):
        g = D.Game()
        plies = 0
        while g.result is None and plies < 400:
            ms = g.moves()
            positions.append((encode(g.board, g.side), len(ms)))
            g.play(D.random.Random(seed * 1000 + plies).choice(ms))
            plies += 1
    text = "".join(line for line, _ in positions)
    out = subprocess.run([binary, "count"], input=text, capture_output=True, text=True, check=True).stdout
    cpp = [int(x) for x in out.split()]
    bad = [(i, positions[i][1], cpp[i]) for i in range(len(positions)) if positions[i][1] != cpp[i]]
    print(f"{len(positions)} positions compared, {len(bad)} mismatches")
    for i, py, cc in bad[:10]:
        print(f"  position {i}: python {py}, c++ {cc}")
    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(main())
