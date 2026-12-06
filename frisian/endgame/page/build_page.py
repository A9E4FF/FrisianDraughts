#!/usr/bin/env python3
"""Build the local page frisian_2v1_endgames.html: template.html + value tables.
usage: build_page.py OUT.html N=V.bin [N=V.bin ...] [t3=V3.bin.gz k3info=INFO.json]
(2v1 tables from K2V1_EXPORT=V.bin k2v1 N; the 14x14 3v1 table from K3V1_EXPORT, gzipped)"""
import base64, json, sys
out = sys.argv[1]
here = __file__.rsplit("/", 1)[0] if "/" in __file__ else "."
tpl = open(here + "/template.html", encoding="utf-8").read()
data, t3, info = {}, "null", "null"
for arg in sys.argv[2:]:
    key, path = arg.split("=", 1)
    if key == "t3":
        t3 = json.dumps(base64.b64encode(open(path, "rb").read()).decode())
    elif key == "k3info":
        info = open(path).read()
    else:
        data[int(key)] = base64.b64encode(open(path, "rb").read()).decode()
for ph, val in (("/*DATA*/null", json.dumps(data)), ("/*DATA3*/null", t3), ("/*K3INFO*/null", info)):
    assert tpl.count(ph) == 1, ph
    tpl = tpl.replace(ph, val)
open(out, "w", encoding="utf-8").write(tpl)
print("wrote", out)
