#!/usr/bin/env python3
"""Export the solver tables as JSON for the local HTML page.
Needs, in the folder EGDIR (environment variable, default /tmp): the dumps k3.bin and k4.bin
(`./kings_retro 3 k3.bin`, `./kings_retro 4 k4.bin`), the kings_dfs binary and edge4.pkl
(`gen_edge4.py EGDIR`), and ab/k0v2.bin .. ab/k3v2.bin (`./kings_ab 3 2 EGDIR/ab`).  make_page.sh does all of it.  Run with python3 -I."""
import sys, os, zlib, base64, json, random, subprocess, collections, pickle
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
EG = os.environ.get("EGDIR", "/tmp")
import numpy as np
from tables import *

T3 = Table(3, os.path.join(EG, "k3.bin")); T4 = Table(4, os.path.join(EG, "k4.bin"))
b3 = T3.base[3]
v = T3.val[b3:]; d = T3.dist[b3:]
code = np.where(T4.val == 0, 0, np.where(T4.val == 1, 1 + T4.dist, 40 + T4.dist)).astype(np.uint8)   # whole 4-king table: blocks of 0..4 attackers
t3 = base64.b64encode(zlib.compress(code.tobytes(), 9)).decode()

# per defender square statistics (attackers to move, 3 kings)
i = np.arange(len(v)); side = i & 1; dsq = (i >> 1) % 51
heat = []
for q in range(50):
    m = (side == 0) & (dsq == q) & (v == 1)
    wins = int(m.sum())
    heat.append({"win": wins, "total": 18424, "max": int(d[m].max()) if wins else 0, "mean": round(float(d[m].mean()), 2) if wins else 0})
hist = collections.Counter(int(x) for x in d[(side == 0) & (v == 1) & (dsq != 50)])
hist_def = collections.Counter(int(x) for x in d[(side == 1) & (v == 2) & (dsq != 50)])

# drawn 3v1 positions (attackers to move) and the 4th kings that fix them
idx = np.nonzero(v == 0)[0]
idx = idx[((idx & 1) == 0) & (((idx >> 1) % 51) != 50)]
draws = []
for k in idx:
    A, dd, s = T3.unindex(int(k) + b3)
    if dd in A: continue
    mask = 0; best = None
    for e in range(50):
        if e in A or e == dd: continue
        val, dist = T4.get(A + [e], dd, 0)
        if val == 1:
            mask |= 1 << e
            if best is None or dist < best[0]: best = (dist, e)
    draws.append({"A": [a + 1 for a in A], "d": dd + 1, "fix": format(mask, "x"), "best": best[0], "bestSq": best[1] + 1})

# symmetry classes of squares
def tr(sq):
    r, c = SQ[sq]
    return [sq, SQ.index((9 - r, 9 - c)), SQ.index((c, r)), SQ.index((9 - c, 9 - r))]
def orbit(sq): return min(tr(sq))

def dfs(lines, maxd=9, pv=True):
    out = subprocess.run([os.path.join(EG, "kings_dfs"), os.path.join(EG, "k4.bin"), str(maxd), "pv"], input="\n".join(lines) + "\n", capture_output=True, text=True).stdout.strip().split("\n")
    return out
def parse(tok):
    side_, rest = tok.split(":"); parts = rest.split(",")
    return {"A": [int(x) for x in parts if x and not x.startswith("d")], "d": (lambda x: 0 if x == "d-" else int(x[1:]))([x for x in parts if x.startswith("d")][0]), "side": 0 if side_ == "W" else 1}

lines34 = []
byorb = collections.defaultdict(list)
for e in draws: byorb[orbit(e["d"] - 1)].append(e)
picks = []
for o, es in sorted(byorb.items()):
    es.sort(key=lambda e: (e["best"], e["A"]))
    picks.append((o, es[0], "quickest"))
    if len(es) > 40: picks.append((o, es[-1], "slowest"))
starts = [" ".join(str(x) for x in e["A"] + [e["bestSq"]]) + f' {e["d"]}' for o, e, kind in picks]
for (o, e, kind), out in zip(picks, dfs(starts, 21)):
    t = out.split()
    lines34.append({"orbit": o + 1, "kind": kind, "count": len(byorb[o]), "base": {"A": e["A"], "d": e["d"], "side": 0}, "add": e["bestSq"], "win": int(t[0]), "pos": [parse(x) for x in t[1:]]})

# 4 kings drawn -> 5th king
per = pickle.load(open(os.path.join(EG, "edge4.pkl"), "rb"))
by4 = collections.defaultdict(list)
for (A, dd), res in per.items():
    ws = sorted((w, e) for e, w in zip([x for x in range(50) if x not in A and x != dd], res) if w > 0)
    by4[orbit(dd)].append((list(A), dd, ws))
lines45 = []; picks = []
for o, es in sorted(by4.items()):
    es.sort(key=lambda t: (t[2][0][0], t[0]))
    picks.append((o, es[0], 0)); picks.append((o, es[-1], len(es[-1][2]) - 1))
cand = []
for o, (A, dd, ws), j in picks:
    # prefer the slowest winning 5th king of the representative for the second pick
    w, e = ws[j] if j else ws[0]
    cand.append((o, A, dd, w, e))
starts = [" ".join(str(x + 1) for x in A + [e]) + f" {dd + 1}" for o, A, dd, w, e in cand]
seen = set()
for (o, A, dd, w, e), out in zip(cand, dfs(starts, 9)):
    t = out.split()
    key = (o, tuple(A), dd)
    if key in seen: continue
    seen.add(key)
    lines45.append({"orbit": o + 1, "count": len(by4[o]), "base": {"A": [a + 1 for a in A], "d": dd + 1, "side": 0}, "add": e + 1, "win": int(t[0]), "pos": [parse(x) for x in t[1:]]})

# model starts for the 3v1 trainer
random.seed(11)
def pick(lo, hi, sidew=0, dfilter=lambda q: True):
    ids = np.nonzero((v == (1 if sidew == 0 else 2)) & (d >= lo) & (d <= hi) & ((i & 1) == sidew))[0]
    for _ in range(2000):
        k = int(random.choice(ids)); A, dd, s = T3.unindex(k + b3)
        if dd is not None and dd not in A and dfilter(dd): return {"A": [a + 1 for a in A], "d": dd + 1, "side": sidew, "dist": int(d[k])}
    return pick(lo, hi, sidew, lambda q: True) if dfilter(0) is not True and dfilter is not None and False else None
centre = lambda q: 2 <= SQ[q][0] <= 7 and 2 <= SQ[q][1] <= 7
edge = lambda q: SQ[q][0] in (0, 9) or SQ[q][1] in (0, 9)
def pick2(lo, hi, sidew, f):
    return pick(lo, hi, sidew, f) or pick(lo, hi, sidew)
presets = [
    dict(title="Longest win (19 plies), lone king in the centre", **pick2(19, 19, 0, centre)),
    dict(title="A long win with the lone king on the edge", **pick2(15, 17, 0, edge)),
    dict(title="A medium win (about 11 plies)", **pick2(11, 11, 0, centre)),
    dict(title="A short win (5 plies)", **pick2(5, 5, 0, centre)),
    dict(title="Lone king to move, lost in 18 plies", **pick2(18, 20, 1, centre)),
]
# 3 kings vs 2: classes 0v2 .. 3v2 from `./kings_ab 3 2 EGDIR/ab`, one code byte per slot as for t3
import math
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", ".."))
import malay_ref as R
codes32 = []; V32 = D32 = None
for a in range(4):
    n = math.comb(50, a) * 1225 * 2
    raw = np.fromfile(os.path.join(EG, "ab", f"k{a}v2.bin"), dtype=np.uint8)
    vv = raw[:n]; dd = np.frombuffer(raw[n:3 * n].tobytes(), dtype=np.uint16)
    codes32.append(np.where(vv == 1, 1 + dd, np.where(vv == 2, 40 + dd, 0)).astype(np.uint8))
    if a == 3: V32, D32 = vv, dd
# the page's table for 2 black kings: classes 0v2 .. 4v2 from `kings_ab_pack ab42 4 pack42.bin`
# (symmetry-folded code bytes), stored as two planes (White to move, then Black to move)
pk = np.fromfile(os.path.join(EG, "pack42.bin"), dtype=np.uint8)
t42 = base64.b64encode(zlib.compress(np.concatenate([pk[0::2], pk[1::2]]).tobytes(), 9)).decode()
del pk, codes32
def un32(k):
    side = k & 1; ia, ib = divmod(k >> 1, 1225)
    return unr(ia, 3), unr(ib, 2), side
def unr(r, k):
    A = []
    for t in range(k, 0, -1):
        s = t - 1
        while math.comb(s + 1, t) <= r: s += 1
        A.append(s); r -= math.comb(s, t)
    return sorted(A)
def quiet(W, B):
    for side in "wb":
        pos = R.Position(10, {**{SQ[x]: "wk" for x in W}, **{SQ[x]: "bk" for x in B}}, side)
        if R.legal_captures(pos): return False
    return True
rng32 = random.Random(5)
def pick32(cond, side, need_quiet=True, black=None):
    ids = np.nonzero(cond & ((np.arange(len(V32)) & 1) == side))[0]
    if black is not None:
        rb = math.comb(black[0], 1) + math.comb(black[1], 2)
        ids = ids[((ids >> 1) % 1225) == rb]
    for _ in range(3000):
        k = int(rng32.choice(ids)); W, B, s = un32(k)
        if set(W) & set(B): continue
        if need_quiet and not quiet(W, B): continue
        return {"A": [x + 1 for x in W], "d": [x + 1 for x in B], "side": s, "dist": int(D32[k])}
    return None
presets32 = []
def addp(title, note, play, *args, **kw):
    p = pick32(*args, **kw)
    if p: presets32.append(dict(title=title, note=note, play=play, **p))
addp("Longest win: White wins in 27 plies", "", True, (V32 == 1) & (D32 == 27), 0)
addp("Longest defence: Black to move, lost in 28 plies", "", True, (V32 == 2) & (D32 == 28), 1, need_quiet=False)
addp("A typical quiet win (17 plies)", "", True, (V32 == 1) & (D32 == 17), 0)
addp("Corner pair 46 + 50 holds", "<b>Drawn.</b> The black kings on 46 and 50 hold in practically every quiet position. Try to win as White.", False, V32 == 0, 0, black=(45, 49))
addp("Centre pair 17 + 22 is lost", "", True, (V32 == 1) & (D32 >= 11), 0, black=(16, 21))
addp("Black to move wins with two kings", "", True, (V32 == 1) & (D32 >= 3), 1)
addp("Club rule: every White move leaves Black stuck", "<b>White loses.</b> Every White move leaves Black without a move, and a stuck side wins (club rule).", False, (V32 == 2) & (D32 == 1), 0, need_quiet=False)
print("presets32:", [(p["title"], p["A"], p["d"], p["side"], p["dist"]) for p in presets32])
# 4 kings vs 2: example lines from the tables of `./kings_ab 4 2 EGDIR/ab42` (not embedded: too big)
lines42 = []
AB42 = os.path.join(EG, "ab42")
if os.path.exists(os.path.join(AB42, "k4v2.bin")):
    mm = {}
    def tab(a, b):
        if (a, b) not in mm:
            n = math.comb(50, a) * math.comb(50, b) * 2
            mm[(a, b)] = (np.memmap(os.path.join(AB42, f"k{a}v{b}.bin"), dtype=np.uint8, mode="r", shape=(n,)),
                          np.memmap(os.path.join(AB42, f"k{a}v{b}.bin"), dtype=np.uint16, mode="r", offset=n, shape=(n,)), math.comb(50, b))
        return mm[(a, b)]
    def rk(S): return sum(math.comb(x, i + 1) for i, x in enumerate(sorted(S)))
    def look(W, B, side):
        v, dd, nb = tab(len(W), len(B)); k = (rk(W) * nb + rk(B)) * 2 + side
        return int(v[k]), int(dd[k])
    def mkpos(W, B, side): return R.Position(10, {**{SQ[x]: "wk" for x in W}, **{SQ[x]: "bk" for x in B}}, "w" if side == 0 else "b")
    def wb(p): return (sorted(SQ.index(q) for q, x in p.board.items() if x == "wk"), sorted(SQ.index(q) for q, x in p.board.items() if x == "bk"), 0 if p.side == "w" else 1)
    def pvline(W, B, side):
        line = [(W, B, side)]
        while W and B:
            v, d = look(W, B, side)
            p = mkpos(W, B, side); kids = [wb(R.apply_move(p, m)) for m in R.legal_moves(p)]
            if not kids or v == 0: break
            best = None
            for c in kids:
                cv, cd = look(*c)
                if v == 1 and cv == 2 and (best is None or cd < best[0]): best = (cd, c)
                if v == 2 and cv == 1 and (best is None or cd > best[0]): best = (cd, c)
            W, B, side = best[1]; line.append(best[1])
        return line
    v42, d42, _ = tab(4, 2)
    rng42 = random.Random(3)
    def pick42(cond, side, need_quiet=True, tries=4000):
        ids = np.nonzero(cond)[0]; ids = ids[(ids & 1) == side]
        for _ in range(tries):
            k = int(rng42.choice(ids)); ia, ib = divmod(k >> 1, 1225); W, B = unr(ia, 4), unr(ib, 2)
            if set(W) & set(B): continue
            if need_quiet and not quiet(W, B): continue
            return W, B
        return None
    specs = [("Longest win: White to move wins in 63 plies", lambda: (v42 == 1) & (d42 == 63), 0, False),
             ("Longest defence: Black to move, lost in 64 plies", lambda: (v42 == 2) & (d42 == 64), 1, False),
             ("A typical quiet win (25 plies)", lambda: (v42 == 1) & (d42 == 25), 0, True),
             ("Black to move holds the draw", lambda: (v42 == 0), 1, True),
             ("A rare quiet draw with White to move", lambda: (v42 == 0), 0, True)]
    for title, cond, side, q in specs:
        r = pick42(cond(), side, q, tries=20000 if "rare" in title else 4000)
        if not r: print("no pick for", title); continue
        W, B = r; L = pvline(W, B, side)
        vals = [look(*x) for x in L]
        lines42.append({"title": title, "pos": [{"A": [x + 1 for x in w], "d": [x + 1 for x in b], "side": s, "v": v, "n": n} for (w, b, s), (v, n) in zip(L, vals)]})
        print("4v2 line:", title, len(L) - 1, "plies")
d51 = os.path.join(EG, "draws51.json")
draws51 = json.load(open(d51)) if os.path.exists(d51) else []
data = {"t3": t3, "t42": t42, "presets32": presets32, "lines42": lines42, "draws51": draws51, "heat": heat, "hist": sorted(hist.items()), "histDef": sorted(hist_def.items()),
        "draws": draws, "lines34": lines34, "lines45": lines45, "presets": presets,
        "counts": {"draw3": len(draws), "draw4": len(per)}}
json.dump(data, open("data.json", "w"))
print(len(json.dumps(data)) / 1e6, "MB json;", len(lines34), "lines34,", len(lines45), "lines45")
for l in lines34: print("3->4", l["orbit"], l["kind"], l["count"], "win", l["win"], "positions", len(l["pos"]))
for l in lines45: print("4->5", l["orbit"], l["count"], "win", l["win"], "positions", len(l["pos"]))
