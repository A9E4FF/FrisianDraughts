#!/usr/bin/env python3
"""Retrograde analysis of kings-only Malay endgames: K attacker kings (side W) vs one
defender king (side B), using malay_ref.py's rules (club rule on, gap capture on,
king orthogonal moves on).  Reports the game-theoretic result and the number of
plies to a forced win (distance to win) for every position.

Usage: python3 kings_retro.py K    (run from the malay/ folder)
"""
import sys, itertools, collections, time
sys.path.insert(0, "..")
import malay_ref as R

N = 10
SQ = [(r, c) for r in range(N) for c in range(N) if (r + c) % 2 == 1]  # 50 dark squares
K = int(sys.argv[1]) if len(sys.argv) > 1 else 2
W, B = "w", "b"

def make(att, dsq, side):
    board = {p: "wk" for p in att}
    if dsq is not None:
        board[dsq] = "bk"
    return R.Position(N, board, side)

def key(att, dsq, side):
    return (att, dsq, side)

# state space: attacker sets of size 0..K, defender on one square or absent
states = []
for a in range(0, K + 1):
    for att in itertools.combinations(SQ, a):
        for dsq in [None] + SQ:
            if dsq is not None and dsq in att:
                continue
            if a == 0 and dsq is None:
                continue
            for side in (W, B):
                states.append(key(frozenset(att), dsq, side))
print(f"K={K}: {len(states)} states", flush=True)

t0 = time.time()
succ = {}
value = {}   # state -> ('W' or 'B' winner, dist)
for s in states:
    att, dsq, side = s
    pos = make(att, dsq, side)
    moves = R.legal_moves(pos)
    if not moves:
        winner = R.result(pos)
        value[s] = (winner, 0)
        succ[s] = []
        continue
    nxt = []
    for m in moves:
        np_ = R.apply_move(pos, m)
        # convert back to the state key
        natt = frozenset(p for p, v in np_.board.items() if v[0] == W)
        ndsq = next((p for p, v in np_.board.items() if v[0] == B), None)
        nxt.append(key(natt, ndsq, np_.side))
    succ[s] = nxt
print(f"move generation done in {time.time()-t0:.1f}s", flush=True)

# predecessor lists and retrograde (standard win/loss propagation)
pred = collections.defaultdict(list)
remaining = {}
for s, nx in succ.items():
    if s in value:
        continue
    remaining[s] = len(set(nx))
    for t in set(nx):
        pred[t].append(s)

queue = collections.deque(value.keys())
# terminal states are already in value; process them
while queue:
    t = queue.popleft()
    wt, dt = value[t]
    for s in pred[t]:
        if s in value:
            continue
        mover = s[2]
        if wt == mover:
            # mover can move into a position it wins: mover wins, dist = dt+1
            value[s] = (mover, dt + 1)
            queue.append(s)
        else:
            remaining[s] -= 1
            if remaining[s] == 0:
                # every move loses for mover: mover loses; dist = 1 + max over successors
                mx = max(value[u][1] for u in set(succ[s]))
                value[s] = (other := (W if mover == B else B), mx + 1)
                queue.append(s)
print(f"retrograde done in {time.time()-t0:.1f}s", flush=True)

# summary
def stats(filter_fn, label):
    wins = collections.Counter()
    tot = 0
    maxd = 0
    for s in states:
        if not filter_fn(s):
            continue
        tot += 1
        if s in value:
            w, d = value[s]
            if w == W:
                wins[d] += 1
    return tot, wins

att_is_mover = lambda s: s[2] == W
for label, flt in [("attackers to move", lambda s: s[2] == W and s[1] is not None and len(s[0]) == K),
                   ("defender to move", lambda s: s[2] == B and s[1] is not None and len(s[0]) == K)]:
    tot = 0
    wins = collections.Counter()
    draws = 0
    for s in states:
        if not flt(s):
            continue
        tot += 1
        if s in value:
            w, d = value[s]
            if w == s[2]:
                # the mover wins
                wins[d] += 1
            elif w is not None and w != s[2]:
                pass
        else:
            draws += 1
    print(f"K={K} {label}: positions {tot}, forced win for the side to move: {sum(wins.values())}, unresolved (draw): {draws}")
    if wins:
        print("   plies to win (mover's wins, count by distance):", sorted(wins.items())[:12], "... max", max(wins))

# defender-side outcome: positions where the lone king wins, with the defender to move (no move to lose)
loss_def = sum(1 for s in states if len(s[0]) == K and s[1] is not None and s in value and value[s][0] == W and s[2] == B)
print(f"K={K}: positions with defender to move that are lost for the defender: {loss_def}")
import pickle
with open(f"kings_K{K}.pkl", "wb") as f:
    pickle.dump(value, f)
