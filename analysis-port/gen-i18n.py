# Builds site/i18n.js: the English strings the analysis UI uses, from Lidraughts' translation/source/*.xml.
import re, glob, json, html
keys = set()
for d in ['analyse', 'ceval', 'tree', 'common', 'game', 'draughtsground', 'draughts']:
    for f in glob.glob(f'/tmp/lidraughts/ui/{d}/src/**/*.ts', recursive=True):
        s = open(f, encoding='utf-8', errors='ignore').read()
        for m in re.finditer(r"trans(?:\.(?:noarg|plural|vdom))?\(\s*['\"]([A-Za-z0-9_]+)['\"]", s):
            keys.add(m.group(1))
strings = {}
for f in glob.glob('/tmp/lidraughts/translation/source/*.xml'):
    x = open(f, encoding='utf-8').read()
    for m in re.finditer(r'<string name="([^"]+)"[^>]*>(.*?)</string>', x, re.S):
        strings.setdefault(m.group(1), m.group(2))
    for m in re.finditer(r'<plurals name="([^"]+)"[^>]*>(.*?)</plurals>', x, re.S):
        strings.setdefault(m.group(1), {q: t for q, t in re.findall(r'<item quantity="([^"]+)">(.*?)</item>', m.group(2), re.S)})
def clean(t):
    t = html.unescape(t).replace("\\'", "'").replace('\\"', '"').replace('\\n', '\n')
    return re.sub(r'%(\d)\$s', '%s', t)
out = {}
for k in sorted(keys):
    v = strings.get(k)
    if v is None: continue
    if isinstance(v, dict):
        for q, t in v.items(): out[k + ':' + q] = clean(t)
        out[k] = clean(v.get('other') or list(v.values())[0])
    else:
        out[k] = clean(v)
open('/tmp/port/site/i18n.js', 'w', encoding='utf-8').write('window.lidraughtsI18n=' + json.dumps(out, ensure_ascii=False) + ';')
