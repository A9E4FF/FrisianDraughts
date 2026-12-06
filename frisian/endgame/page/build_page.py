#!/usr/bin/env python3
"""Build the local page frisian_2v1_endgames.html: template.html + value tables.
usage: build_page.py V12.bin V10.bin OUT.html   (tables from K2V1_EXPORT=... k2v1 12 / 10)"""
import base64, json, sys
v12, v10, out = sys.argv[1:4]
here = __file__.rsplit("/", 1)[0] if "/" in __file__ else "."
tpl = open(here + "/template.html", encoding="utf-8").read()
data = {12: base64.b64encode(open(v12, "rb").read()).decode(), 10: base64.b64encode(open(v10, "rb").read()).decode()}
assert tpl.count("/*DATA*/null") == 1
open(out, "w", encoding="utf-8").write(tpl.replace("/*DATA*/null", json.dumps(data)))
print("wrote", out)
