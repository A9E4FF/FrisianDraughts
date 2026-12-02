import json
t = open("template.html").read()
d = open("data.json").read()
open("malay_kings_endgames.html", "w").write(t.replace('"__DATA__"', d))
