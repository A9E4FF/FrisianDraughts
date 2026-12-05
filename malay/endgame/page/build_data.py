#!/usr/bin/env python3
"""Export the solver tables as JSON for the local HTML page.
Needs, in the folder EGDIR (environment variable, default /tmp): the dumps k3.bin and k4.bin
(`./kings_retro 3 k3.bin`, `./kings_retro 4 k4.bin`), the kings_dfs binary and edge4.pkl
(`gen_edge4.py EGDIR`).  make_page.sh does all of it.  Run with python3 -I."""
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
d51 = os.path.join(EG, "draws51.json")
draws51 = json.load(open(d51)) if os.path.exists(d51) else []
data = {"t3": t3, "draws51": draws51, "heat": heat, "hist": sorted(hist.items()), "histDef": sorted(hist_def.items()),
        "draws": draws, "lines34": lines34, "lines45": lines45, "presets": presets,
        "counts": {"draw3": len(draws), "draw4": len(per)}}
json.dump(data, open("data.json", "w"))
print(len(json.dumps(data)) / 1e6, "MB json;", len(lines34), "lines34,", len(lines45), "lines45")
for l in lines34: print("3->4", l["orbit"], l["kind"], l["count"], "win", l["win"], "positions", len(l["pos"]))
for l in lines45: print("4->5", l["orbit"], l["count"], "win", l["win"], "positions", len(l["pos"]))
