#!/usr/bin/env python3
"""Build the local page frisian_2v1_endgames.html: template.html + value tables.
usage: build_page.py OUT.html N=V.bin [N=V.bin ...]   (tables from K2V1_EXPORT=V.bin k2v1 N)"""
import base64, json, sys
out = sys.argv[1]
here = __file__.rsplit("/", 1)[0] if "/" in __file__ else "."
tpl = open(here + "/template.html", encoding="utf-8").read()
data = {}
for arg in sys.argv[2:]:
    n, path = arg.split("=", 1)
    data[int(n)] = base64.b64encode(open(path, "rb").read()).decode()
assert tpl.count("/*DATA*/null") == 1
open(out, "w", encoding="utf-8").write(tpl.replace("/*DATA*/null", json.dumps(data)))
print("wrote", out)
