#!/usr/bin/env python3
"""Split a self-contained endgame explorer page into a GitHub Pages friendly set
of files: index.html plus data/*.js, each well under GitHub's 100 MB file limit.

Every top-level `const NAME = {...};` object literal in the page whose JSON form
is large is moved out: each big value goes to data/NAME_KEY.js, loaded with a
plain <script src> before the page script (so it runs in order, exactly as the
inline data did). Small values stay inline.

usage: split_for_pages.py PAGE.html OUTDIR [NAME ...]
"""
import json, os, re, sys

BIG = 200_000  # characters of JSON above which a value is moved out

def main():
    page, out = sys.argv[1], sys.argv[2]
    names = sys.argv[3:] or None
    s = open(page, encoding='utf-8').read()
    os.makedirs(os.path.join(out, 'data'), exist_ok=True)
    dec = json.JSONDecoder()
    pieces, pos, files, moved = [], 0, [], {}
    for m in re.finditer(r'\bconst ([A-Za-z_$][\w$]*) = (?=\{)', s):
        name = m.group(1)
        if names and name not in names:
            continue
        try:
            obj, end = dec.raw_decode(s, m.end())
        except ValueError:
            continue
        if not isinstance(obj, dict):
            continue
        big = {k: v for k, v in obj.items() if len(json.dumps(v)) > BIG}
        if not big:
            continue
        small = {k: v for k, v in obj.items() if k not in big}
        for k, v in big.items():
            fn = 'data/%s_%s.js' % (name, re.sub(r'\W', '_', k))
            with open(os.path.join(out, fn), 'w', encoding='utf-8') as f:
                f.write('__D[%s][%s]=%s;\n' % (json.dumps(name), json.dumps(k),
                        json.dumps(v, separators=(',', ':'))))
            files.append(fn)
        moved[name] = list(obj.keys())
        # keep the original key order: rebuild the object from both sources
        expr = 'Object.fromEntries(%s.map(k=>[k,k in __D[%s]?__D[%s][k]:%s[k]]))' % (
            json.dumps(list(obj.keys())), json.dumps(name), json.dumps(name),
            json.dumps(small, separators=(',', ':')))
        pieces.append(s[pos:m.end()])
        pieces.append(expr)
        pos = end
    pieces.append(s[pos:])
    s = ''.join(pieces)
    if not files:
        sys.exit('nothing to split')
    # load the data scripts just before the first inline <script> that uses them
    first = min(s.find('const %s = ' % n) for n in moved)
    tag = s.rfind('<script>', 0, first)
    init = '<script>var __D={%s};</script>\n' % ','.join('%s:{}' % json.dumps(n) for n in moved)
    loads = ''.join('<script src="%s"></script>\n' % fn for fn in files)
    s = s[:tag] + init + loads + s[tag:]
    with open(os.path.join(out, 'index.html'), 'w', encoding='utf-8') as f:
        f.write(s)
    for fn in ['index.html'] + files:
        print('%10d  %s' % (os.path.getsize(os.path.join(out, fn)), fn))

if __name__ == '__main__':
    main()
