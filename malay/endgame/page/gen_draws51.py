#!/usr/bin/env python3
"""List the drawn 5 kings vs 1 positions (White to move) for the explorer page, with for each one
the outcome of every White move: the lone king's forced capture and the result after it.
Needs EGDIR/ab/k5v1.bin (`./kings_ab 5 1 EGDIR/ab`) and EGDIR/k4.bin.  Writes EGDIR/draws51.json.
Also adds the proven 6v1, 7v1 and 8v1 draws of ../lonedraw_positions.txt (kings_lonedraw.cpp),
with field "k" = number of attacker kings.
Every claim is re-derived with the Python reference rules (malay_ref.py) and the 4v1 table of
kings_retro, independently of kings_ab.  Usage: python3 -I gen_draws51.py EGDIR"""
import sys, os, json, math, collections
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..")); sys.path.insert(0, os.path.join(HERE, "..", ".."))
import numpy as np
import malay_ref as R
from tables import Table, SQ
eg = sys.argv[1]
T4 = Table(4, os.path.join(eg, "k4.bin"))
def unrank(r, k):
    A = []
    for t in range(k, 0, -1):
        s = t - 1
        while math.comb(s + 1, t) <= r: s += 1
        A.append(s); r -= math.comb(s, t)
    return sorted(A)
n = math.comb(50, 5) * 50 * 2
val = np.memmap(os.path.join(eg, "ab", "k5v1.bin"), dtype=np.uint8, mode="r", shape=(n,))
ids = np.nonzero(val == 0)[0]; ids = ids[(ids & 1) == 0]
draws = []
for i in ids:
    ia, d = divmod(int(i) >> 1, 50); A = unrank(ia, 5)
    if d not in A: draws.append((A, d))
def key(p):
    A = sorted(SQ.index(q) for q, v in p.board.items() if v == "wk"); D = [SQ.index(q) for q, v in p.board.items() if v == "bk"]
    return A, (D[0] if D else None)
def tr(s, k):
    r, c = SQ[s]; return SQ.index([(r, c), (9 - r, 9 - c), (c, r), (9 - c, 9 - r)][k])
def orbit(A, d): return min((tuple(sorted(tr(a, k) for a in A)), tr(d, k)) for k in range(4))
orbs = {}
out = []
draws = [(A, d) for A, d in draws]
for line in open(os.path.join(HERE, "..", "lonedraw_positions.txt")):
    t = [int(x) - 1 for x in line.split()]
    if len(t) > 6: draws.append((sorted(t[1:]), t[0]))
for A, d in draws:
    K = len(A)
    p = R.Position(10, {**{SQ[a]: "wk" for a in A}, SQ[d]: "bk"}, "w")
    moves = []; nd = nl = 0
    for m in R.legal_moves(p):
        q = R.apply_move(p, m); Aq, dq = key(q)
        assert dq is not None
        best = None   # best reply for the lone king: (result for White 0 draw / 2 loss, kings taken)
        for b in R.legal_moves(q):
            r = R.apply_move(q, b); Ar, dr = key(r)
            assert len(Ar) < K and len(Ar) <= 4   # every reply is a capture into the 4v1 table
            v = T4.get(Ar, dr, 0)[0]
            if v == 1: continue
            cand = (v, K - len(Ar), dr)
            if best is None or cand[0] > best[0] or (cand[0] == best[0] and cand[1] > best[1]): best = cand
        assert best is not None, "a White move wins: not a draw"
        if best[0] == 0: nd += 1
        else: nl += 1
        moves.append(best[1])
    o = orbit(A, d); orbs.setdefault(o, len([x for x in orbs if len(x[0]) == K]))
    out.append({"k": K, "A": [a + 1 for a in A], "d": d + 1, "cls": orbs[o], "moves": len(moves), "drawMoves": nd, "lossMoves": nl,
                "taken": [min(moves), max(moves)]})
out.sort(key=lambda e: (e["k"], e["cls"], e["A"]))
json.dump(out, open(os.path.join(eg, "draws51.json"), "w"))
for K in range(5, 9):
    e = [x for x in out if x["k"] == K]
    print(f"{K}v1: {len(e)} drawn positions, {len(set(x['cls'] for x in e))} symmetry classes, lone king takes {min(x['taken'][0] for x in e)}-{max(x['taken'][1] for x in e)}; checked with malay_ref and the 4v1 table")
out = out
print("lone king squares:", sorted(collections.Counter(e["d"] for e in out).items()))
print("White moves per position that keep the draw:", sorted(collections.Counter(e["drawMoves"] for e in out).items()))
