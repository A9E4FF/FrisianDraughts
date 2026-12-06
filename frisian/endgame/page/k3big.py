#!/usr/bin/env python3
"""Collect the 3v1 statistics of kvs1 runs into JSON for the page.
usage: k3big.py OUT.json kvs1_N.txt [...]"""
import json, re, sys
out = {}
for path in sys.argv[2:]:
    t = open(path).read()
    if "done in" not in t:
        continue
    n = int(re.search(r"N=(\d+)", t).group(1))
    r = {}
    for side, key in (("white", "w"), ("black", "b")):
        m = re.search(r"3v1 %s to move, quiet .*?: (\d+) positions: white wins (\d+), draws (\d+).*?\n.*\n  longest win (\d+) plies; drawn symmetry classes (\d+)" % side, t)
        pos, wins, draws, longest, cls = map(int, m.groups())
        r["pos"] = pos; r["w" + key] = wins; r["d" + key] = draws; r["l" + key] = longest; r["c" + key] = cls
    out[n] = r
json.dump(out, open(sys.argv[1], "w"))
print(out)
