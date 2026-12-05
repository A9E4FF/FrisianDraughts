#!/usr/bin/env python3
"""Replay the optimal lines written by `PVSAMPLES=file ./kings_ab A B` in malay_ref.py: every
move must be legal in the reference, the line must end in a finished game whose winner is the
side the table says wins, after exactly the claimed number of plies.  Also compares the
kings_ab move generator with the reference on random positions (3v2, 2v2, 2v3, 3v1, 4v1, 5v1).
Usage: python3 -I verify_ab.py PVFILE KINGS_AB_BINARY"""
import sys, os, random, subprocess
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
import malay_ref as R
SQ = [(r, c) for r in range(10) for c in range(10) if (r + c) % 2 == 1]
def parse(tok):
    side, rest = tok.split(":"); w, b = rest.split("/")
    board = {SQ[int(x) - 1]: "wk" for x in w.split(",") if x}; board.update({SQ[int(x) - 1]: "bk" for x in b.split(",") if x})
    return R.Position(10, board, "w" if side == "W" else "b")
def fmt(p):
    w = sorted(SQ.index(q) + 1 for q, v in p.board.items() if v == "wk"); b = sorted(SQ.index(q) + 1 for q, v in p.board.items() if v == "bk")
    return ("B:" if p.side == "b" else "W:") + "".join(f"{x}," for x in w) + "/" + "".join(f"{x}," for x in b)
pvfile, binary = sys.argv[1], sys.argv[2]
n = bad = 0
for line in open(pvfile):
    t = line.split(); dist = int(t[0]); poss = [parse(x) for x in t[1:]]; n += 1
    ok = len(poss) - 1 == dist and all(fmt(b) in {fmt(R.apply_move(a, m)) for m in R.legal_moves(a)} for a, b in zip(poss, poss[1:]))
    last = poss[-1]; res = R.result(last)
    winner_first = poss[0].side if dist % 2 == 1 else ("b" if poss[0].side == "w" else "w")
    if res != winner_first: ok = False
    if not ok: bad += 1; print("BAD", line[:150])
print(f"PV replay: {n} lines, {bad} bad")
random.seed(9); inp = []; cases = []
for _ in range(30000):
    a, b = random.choice([(3, 2), (2, 2), (5, 1), (4, 1), (2, 3), (3, 1)])
    s = random.sample(range(50), a + b); side = random.randint(0, 1)
    inp.append(f"{side} {a} " + " ".join(str(x + 1) for x in s[:a]) + f" {b} " + " ".join(str(x + 1) for x in s[a:])); cases.append((side, s[:a], s[a:]))
out = subprocess.run([binary, "moves"], input="\n".join(inp) + "\n", capture_output=True, text=True).stdout.strip().split("\n")
mism = caps = 0
for (side, W, B), line in zip(cases, out):
    pos = R.Position(10, {**{SQ[x]: "wk" for x in W}, **{SQ[x]: "bk" for x in B}}, "w" if side == 0 else "b")
    if R.legal_captures(pos): caps += 1
    if sorted({fmt(R.apply_move(pos, m)) for m in R.legal_moves(pos)}) != sorted(line.split()[1:]): mism += 1
print(f"movegen comparison: {len(cases)} positions ({caps} with a capture), {mism} mismatches")
