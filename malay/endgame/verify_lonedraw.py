"""Check certificates printed by ./kings_lonedraw N -1 1 ... < positions against malay_ref.py:
the attackers have no capture, their legal moves are exactly the listed ones, and after each the
claimed maximal capture is a legal reply. Run from this folder: python3 verify_lonedraw.py cert files."""
import sys, re
sys.path.insert(0, "..")
import malay_ref as R
N=10; SQ=[(r,c) for r in range(N) for c in range(N) if (r+c)%2]
def mk(W,D,side): b={SQ[w-1]:"wk" for w in W}; b[SQ[D-1]]="bk"; return R.Position(N,b,side)
def key(p): return (tuple(sorted(SQ.index(q)+1 for q,v in p.board.items() if v=="wk")), next((SQ.index(q)+1 for q,v in p.board.items() if v=="bk"),None))
bad=0;n=0;nm=0
for fn in sys.argv[1:]:
    blocks=open(fn).read().split("\n"); i=0
    while i<len(blocks):
        l=blocks[i]
        if "cert=" not in l: i+=1; continue
        v=list(map(int,l.split("cert")[0].split())); D,W=v[0],v[1:]; m=int(l.split("moves=")[1])
        claims=blocks[i+1:i+1+m]; i+=1+m; n+=1
        p=mk(W,D,"w"); mv=R.legal_moves(p)
        succ={key(R.apply_move(p,x)) for x in mv}
        if any(len(key(R.apply_move(p,x))[0])==len(W) and key(R.apply_move(p,x))[1] is None for x in mv): bad+=1;print("Wcap",l);continue
        cl={}
        for c in claims:
            mo=re.match(r"\s*(\d+)-(\d+): B (\d+)x(\d+) takes (\d+) ->([\d ]*)vs (\d+)",c)
            s,t=int(mo[1]),int(mo[2]); W2=tuple(sorted([w for w in W if w!=s]+[t]))
            cl[W2]=(tuple(sorted(map(int,mo[6].split()))),int(mo[7]))
        if set(k for k,_ in succ)!=set(cl) or len(succ)!=m: bad+=1;print("Wmoves",l,len(succ),m);continue
        for W2,res in cl.items():
            q=mk(W2,D,"b"); bs={key(R.apply_move(q,x)) for x in R.legal_moves(q)}; nm+=1
            if res not in bs: bad+=1;print("Bmove",l,W2,res);break
print(f"{n} positions, {nm} white moves checked, {bad} bad")
