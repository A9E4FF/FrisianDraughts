#!/usr/bin/env python3
"""Replay the C++ solver's principal variations in malay_ref.py: every move must be legal in
the reference, the final position must be a win for the attackers by result(), and the
number of plies must equal the claimed distance.  Also compares the C++ move generator with
the reference on random kings-only positions.  Run from this folder."""
import sys, random, subprocess
sys.path.insert(0, "..")
import malay_ref as R
N = 10
SQ = [(r, c) for r in range(N) for c in range(N) if (r + c) % 2 == 1]
def parse(tok):
    side, rest = tok.split(":")
    parts = rest.split(",")
    att = [SQ[int(x) - 1] for x in parts if x and not x.startswith("d")]
    d = [x for x in parts if x.startswith("d")][0]
    board = {p: "wk" for p in att}
    if d != "d-":
        board[SQ[int(d[1:]) - 1]] = "bk"
    return R.Position(N, board, "w" if side == "W" else "b")
def key(pos):
    return (tuple(sorted(p for p, v in pos.board.items() if v == "wk")), next((p for p, v in pos.board.items() if v == "bk"), None), pos.side)
bad = 0; n = 0
for line in open("/tmp/pv3.txt"):
    t = line.split(); dist = int(t[0]); poss = [parse(x) for x in t[1:]]
    n += 1
    ok = len(poss) - 1 == dist
    for a, b in zip(poss, poss[1:]):
        succ = {key(R.apply_move(a, m)) for m in R.legal_moves(a)}
        if key(b) not in succ: ok = False
    last = poss[-1]
    if R.legal_moves(last): ok = False
    elif R.result(last) != "w": ok = False
    if not ok:
        bad += 1; print("BAD", line[:120])
print(f"PV replay: {n} variations, {bad} bad")
# move generator comparison
random.seed(5); mism = 0; tests = 0
inp = []; cases = []
for _ in range(20000):
    a = random.choice([2, 3, 4]); sqs = random.sample(range(50), a + 1)
    side = random.choice([0, 1])
    inp.append(f"{side} {sqs[0]+1} " + " ".join(str(x + 1) for x in sqs[1:])); cases.append((side, sqs))
out = subprocess.run(["/tmp/kings_retro", "moves"], input="\n".join(inp) + "\n", capture_output=True, text=True).stdout.strip().split("\n")
for (side, sqs), line in zip(cases, out):
    board = {SQ[sqs[0]]: "bk"}; board.update({SQ[x]: "wk" for x in sqs[1:]})
    pos = R.Position(N, board, "w" if side == 0 else "b")
    def fmt(p):
        att = sorted(SQ.index(q) + 1 for q, v in p.board.items() if v == "wk")
        d = [SQ.index(q) + 1 for q, v in p.board.items() if v == "bk"]
        return ("B:" if p.side == "b" else "W:") + "".join(f"{x}," for x in att) + (f"d{d[0]}" if d else "d-")
    ref = sorted({fmt(R.apply_move(pos, m)) for m in R.legal_moves(pos)})
    cpp = line.split()[1:]
    tests += 1
    if ref != sorted(cpp): mism += 1
print(f"movegen comparison: {tests} positions, {mism} mismatches (K = 2, 3, 4 attacker kings, both sides to move)")
