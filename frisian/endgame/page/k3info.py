#!/usr/bin/env python3
"""Summary data of the 3v1 solve for the page.
usage: k3info.py EXAMPLES.txt RESULTS.txt OUT.json   (both written by k3v1 N ... EXAMPLES.txt > RESULTS.txt)"""
import json, re, sys
ex, res, out = sys.argv[1:4]
draws, long_ = [[], []], [[], []]
side = 0
for line in open(ex):
    if line.startswith("#"):
        side = 0 if "White" in line else 1
        continue
    nums = [int(x) for x in re.findall(r"\d+", line)]
    if line.startswith("draw"):
        draws[side].append(nums[:5])
    elif line.startswith("long"):
        long_[side].append(nums[:4])
hist, summ = [], []
lines = open(res).read().splitlines()
for i, l in enumerate(lines):
    if "quiet" in l and "3v1" in l:
        h = [[int(a), int(b)] for a, b in re.findall(r"(\d+):(\d+)", lines[i + 1])]
        hist.append(h)
        m = re.search(r"(\d+) positions: white wins (\d+), draws (\d+), black wins (\d+)", l)
        lg = re.search(r"longest win (\d+) plies; drawn symmetry classes (\d+)", lines[i + 2])
        summ.append([int(x) for x in m.groups()] + [int(lg.group(1)), int(lg.group(2))])
json.dump({"draws": draws, "long": long_, "hist": hist, "sum": summ}, open(out, "w"), separators=(",", ":"))
print("wrote", out, [len(d) for d in draws], [len(h) for h in hist])
