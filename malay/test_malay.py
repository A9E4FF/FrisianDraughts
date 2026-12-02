#!/usr/bin/env python3
"""Hand-checked Malay positions (10x10) for malay_ref.py. Run: python3 test_malay.py
Square numbers are the 1..50 numbers used by the reference (row by row from the top)."""
import malay_ref as m

def pos(n, pieces, side="w"):
    return m.Position(n, m.parse_pieces(pieces, n), side)

def moves(p):
    return m.canonical_moves(p)

fails = 0
def check(name, got, want):
    global fails
    ok = got == want
    fails += not ok
    print(("ok   " if ok else "FAIL ") + name + ("" if ok else "  got %s want %s" % (got, want)))

# --- anchor: Frisian switches off reproduces Scan's perft ---------------
saved = dict(m.RULES)
for k in m.RULES: m.RULES[k] = False
check("frisian anchor perft 10x10 d1..4", [m.perft(m.start_position(10), d) for d in (1, 2, 3, 4)], [9, 81, 658, 3874])
m.RULES.update(saved)
m.RULES.update({"gap_capture": True, "king_ortho_moves": True, "club_rule": True})

# squares: row r, col c -> r*5 + c//2 + 1.  (r+c) odd are dark.
# Man at 28 (r5,c2), enemy adjacent at 23 (r4,c1), empty behind at 18 (r3,c0): adjacent, no capture with gap.
p = pos(10, "wm28,bm23")
check("adjacent man not capturable", [x for x in moves(p) if "(" in x], [])
# Man at 33 (r6,c1)... use a vertical gap: man at 38 (r7,c2?) -> build with coordinates instead
def sq(r, c): return r * 5 + c // 2 + 1
w = sq(6, 1); mid = (5, 2); enemy = sq(4, 3); land = sq(3, 4)
p = pos(10, "wm%d,bm%d" % (w, enemy))
check("man captures with one empty square between", [x for x in moves(p) if "(" in x], ["%d>%d(%d)" % (w, land, enemy)])
# a blocked middle square stops the capture
p = pos(10, "wm%d,bm%d,bm%d" % (w, enemy, sq(5, 2)))
check("occupied middle square: no gap capture", [x for x in moves(p) if "(" in x and x.startswith("%d>" % w)], [])
# king: adjacent piece not capturable, piece with a gap is (lands on any empty square beyond)
k = sq(9, 0); near = sq(8, 1); far = sq(6, 3)
p = pos(10, "wk%d,bm%d" % (k, near))
check("king adjacent enemy not capturable", [x for x in moves(p) if "(" in x], [])
p = pos(10, "wk%d,bm%d" % (k, far))
caps = [x for x in moves(p) if "(" in x]
check("king captures with gap, lands beyond", caps, sorted("%d>%d(%d)" % (k, sq(r, c), far) for r, c in [(5, 4), (4, 5), (3, 6), (2, 7), (1, 8), (0, 9)]))
# king moves orthogonally along the dark lattice (two cells in a row)
p = pos(10, "wk%d,bm%d" % (sq(5, 4), sq(0, 1)))
q = moves(p)
check("king moves along a row", "%d>%d" % (sq(5, 4), sq(5, 8)) in q and "%d>%d" % (sq(5, 4), sq(5, 0) if (5 + 0) % 2 else sq(5, 2)) in q, True)
check("king moves along a column", "%d>%d" % (sq(5, 4), sq(7, 4)) in q or "%d>%d" % (sq(5, 4), sq(3, 4)) in q, True)
# club rule: a side with pieces and no legal move wins, a side with no pieces loses
p = pos(10, "wm%d,bm%d,bm%d" % (sq(9, 0), sq(8, 1), sq(7, 2)), "w")
check("stuck position has no moves", m.legal_moves(p), [])
check("club rule: stuck side with pieces wins", m.result(p), "w")
m.RULES["club_rule"] = False
check("Frisian rule: stuck side loses", m.result(p), "b")
m.RULES["club_rule"] = True
p = pos(10, "bm%d" % sq(2, 1), "w")
check("club rule: side with no pieces loses", m.result(p), "b")
# a mandatory capture unblocks the stuck side: white man in the corner is blocked, black offers a piece
p = pos(10, "wm%d,bm%d,bm%d,bm%d" % (sq(9, 2), sq(8, 1), sq(8, 3), sq(9, 6)), "w")
check("blocked man but a capture exists: not stuck, game goes on", m.result(p), None)
check("the capture is forced", all("(" in x for x in moves(p)) and len(moves(p)) > 0, True)
print("failures:", fails)
raise SystemExit(1 if fails else 0)
