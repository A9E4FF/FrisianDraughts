#!/usr/bin/env python3
"""Check position lines written by scan_malay_walk against malay_ref.py.
usage: check_walk.py FILE [--frisian]"""
import sys
import malay_ref as m

args = [a for a in sys.argv[1:] if a != "--frisian"]
if "--frisian" in sys.argv:
    for k in m.RULES:
        m.RULES[k] = False
n_lines = mismatches = 0
for line in open(args[0]):
    line = line.rstrip("\n")
    if not line:
        continue
    f = dict(x.split("=", 1) for x in line.split("\t"))
    n = int(f["N"])
    board = m.parse_pieces(f["pieces"], n)
    streak = {}
    for side, key in ((m.WHITE, "streak_w"), (m.BLACK, "streak_b")):
        v = f[key]
        if v != "-":
            sq, cnt = v.split(",")
            streak[side] = (m._num_to_rc(n, int(sq)), int(cnt))
    pos = m.Position(n, board, f["side"], streak)
    want = ";".join(m.canonical_moves(pos))
    n_lines += 1
    if "result" in f and not want:
        won = m.result(pos)
        if won != f["result"]:
            mismatches += 1
            print("RESULT MISMATCH line", n_lines, "scan:", f["result"], "reference:", won)
    if want != f["moves"]:
        mismatches += 1
        if mismatches <= 5:
            print("MISMATCH line", n_lines, "\n  scan:     ", f["moves"], "\n  reference:", want)
print("%d positions checked, %d mismatches" % (n_lines, mismatches))
sys.exit(1 if mismatches else 0)
