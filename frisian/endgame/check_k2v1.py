#!/usr/bin/env python3
"""Check k2v1.cpp's (or k3v1.cpp's sampled) move graph against the independent reference frisian_ref.py
(A9E4FF/FrisianDraughts12, frisian12/frisian_ref.py).

usage: check_k2v1.py PATH/TO/frisian_ref.py N DUMPFILE
DUMPFILE comes from `K2V1_DUMP=DUMPFILE k2v1 N`.  Every state (2v1 and 1v1, both
sides to move) is checked: the set of successor positions must be identical.  A
successor in which the opponent has no piece left is written T."""
import importlib.util, sys

spec = importlib.util.spec_from_file_location("frisian_ref", sys.argv[1])
ref = importlib.util.module_from_spec(spec); spec.loader.exec_module(ref)
n = int(sys.argv[2])
rc = lambda num: ref._num_to_rc(n, num)
num = lambda p: ref.Position.square_number(n, p)

def key(pos):
    w = sorted(num(p) for p, v in pos.board.items() if v == "wk")
    b = sorted(num(p) for p, v in pos.board.items() if v == "bk")
    if not w or not b:
        return "T"
    side = pos.side
    if len(w) >= 2:
        return "%s/%d/%s" % (",".join(map(str, w)), b[0], side)
    return "%d/%d/%s" % (w[0], b[0], side)

bad = checked = 0
for line in open(sys.argv[3]):
    st, succ = line.split(":")
    ws, k, side = st.strip().split("/")
    board = {rc(int(x)): "wk" for x in ws.split(",")}
    board[rc(int(k))] = "bk"
    pos = ref.Position(n, board, side)
    mine = set(succ.split())
    theirs = {key(ref.apply_move(pos, m)) for m in ref.legal_moves(pos)}
    checked += 1
    if mine != theirs:
        bad += 1
        if bad <= 10:
            print("MISMATCH", st.strip(), "mine-only", sorted(mine - theirs), "ref-only", sorted(theirs - mine))
print("N=%d checked %d states, %d mismatches" % (n, checked, bad))
