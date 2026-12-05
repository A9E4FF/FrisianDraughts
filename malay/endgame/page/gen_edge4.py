#!/usr/bin/env python3
"""Build edge4.pkl for build_data.py: for every drawn 4v1 position (attackers to move) and every
free square for a 5th attacker king, the shortest forced win in plies found by kings_dfs (depth 9),
or -1.  Output: dict {(tuple(A), d): [result for e in free squares in increasing order]}, 0-based.

Usage: python3 -I gen_edge4.py EGDIR [maxdepth] [jobs]
EGDIR must hold k4.bin (./kings_retro 4 k4.bin) and the kings_dfs binary."""
import sys, os, pickle, subprocess
from concurrent.futures import ThreadPoolExecutor
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
import numpy as np
from tables import Table

eg = sys.argv[1]; maxd = sys.argv[2] if len(sys.argv) > 2 else "9"; jobs = int(sys.argv[3]) if len(sys.argv) > 3 else os.cpu_count()
T4 = Table(4, os.path.join(eg, "k4.bin"))
b4 = T4.base[4]
idx = np.nonzero(T4.val[b4:] == 0)[0]
idx = idx[((idx & 1) == 0) & (((idx >> 1) % 51) != 50)]
draws = []
for k in idx:
    A, dd, s = T4.unindex(int(k) + b4)
    if dd in A: continue
    draws.append((tuple(A), dd))
print(len(draws), "drawn 4v1 positions, attackers to move", file=sys.stderr)
lines, keys = [], []
for A, dd in draws:
    for e in range(50):
        if e in A or e == dd: continue
        lines.append(" ".join(str(x + 1) for x in sorted(A + (e,))) + f" {dd + 1}")
        keys.append((A, dd))
chunks = [lines[i::jobs] for i in range(jobs)]
def run(ch):
    out = subprocess.run([os.path.join(eg, "kings_dfs"), os.path.join(eg, "k4.bin"), maxd],
                         input="\n".join(ch) + "\n", capture_output=True, text=True, check=True).stdout.split("\n")
    return [int(o.split()[0]) for o in out if o.strip()]
with ThreadPoolExecutor(jobs) as ex: res = list(ex.map(run, chunks))
flat = [None] * len(lines)
for j, r in enumerate(res):
    assert len(r) == len(chunks[j])
    flat[j::jobs] = r
per = {}
for key, w in zip(keys, flat): per.setdefault(key, []).append(w)
pickle.dump(per, open(os.path.join(eg, "edge4.pkl"), "wb"))
nw = sum(1 for v in per.values() if any(w > 0 for w in v))
print(f"{len(per)} positions, {nw} won with some 5th king; max of quickest win {max(min(w for w in v if w > 0) for v in per.values() if any(w > 0 for w in v))} plies", file=sys.stderr)
