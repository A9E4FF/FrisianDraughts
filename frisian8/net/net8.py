"""8x8 summed-vector net: layout, features, transfer from the 10x10 net, Adam training.

Mirrors frisian8/engine8.cpp (nnet namespace). Square convention: dense square d
(0..31) is standard number d+1; view coordinates: (r, c) with c = 2*(d%4) + (r even).
For Black to move the board is turned 180 degrees."""
import struct, numpy as np

H, NW, CONF, KROWS, MEN_MAX, KING_CAP = 32, 4, 6561, 64, 20, 7
MATS = (MEN_MAX + 1) * (KING_CAP + 1) * (MEN_MAX + 1) * (KING_CAP + 1)
WOLFS, PROMOS = 16, 16
MAGIC8 = b"F8NET001"
POW3 = [3 ** k for k in range(8)]

def view_rc(d):
    r = d // 4
    return r, 2 * (d % 4) + (1 if r % 2 == 0 else 0)

WSQ = []
for w in range(NW):
    r0, c0 = (w // 2) * 4, (w % 2) * 4
    sq = [d for d in range(32) if r0 <= view_rc(d)[0] < r0 + 4 and c0 <= view_rc(d)[1] < c0 + 4]
    assert len(sq) == 8
    WSQ.append(sq)

# ---- 10x10 net file ----------------------------------------------------------
def load10(path):
    data = open(path, "rb").read()
    assert data[:8] == b"FNET0001"
    H10, W10, C10, M10 = struct.unpack("<4i", data[8:24])
    assert (H10, W10, C10, M10) == (32, 9, 6561, MATS)
    f = np.frombuffer(data, dtype="<f4", offset=24)
    o = 0
    def take(n, shape):
        nonlocal o
        a = f[o:o + n].reshape(shape).astype(np.float64)
        o += n
        return a
    n = {}
    n["table"] = take(9 * CONF * H, (9, CONF, H))
    n["king"] = take(100 * H, (100, H))
    n["bias"] = take(H, (H,))
    n["out"] = take(H, (H,))
    n["mat"] = take(MATS, (MATS,))
    n["wolf"] = take(16, (16,))
    n["promo"] = take(20, (20,))
    n["out_bias"] = take(1, ())
    assert o == len(f), (o, len(f))
    return n

# 10x10 window index for each 8x8 window: same dark pattern (even offsets)
WIN10 = [0, 2, 6, 8]

def transfer(n10):
    n8 = {}
    n8["table"] = np.stack([n10["table"][w] for w in WIN10])
    king = np.zeros((KROWS, H))
    promo = np.zeros(PROMOS)
    for d in range(32):
        r, c = view_rc(d)
        d10 = r * 5 + c // 2                   # same (row, column) on the 10x10 board
        king[d] = n10["king"][d10]
        king[32 + d] = n10["king"][50 + d10]
    for i in range(8):                         # own men one or two steps from promotion
        r, col = 1 + i // 4, i % 4
        promo[i] = n10["promo"][(r - 1) * 5 + col]
        r2, col2 = 5 + i // 4, i % 4           # opponent zone, measured from its own edge
        promo[8 + i] = n10["promo"][10 + (r2 - 5) * 5 + col2]
    n8["king"] = king
    n8["bias"] = n10["bias"].copy()
    n8["out"] = n10["out"].copy()
    n8["mat"] = n10["mat"].copy()
    n8["wolf"] = n10["wolf"].copy()
    n8["promo"] = promo
    n8["out_bias"] = float(n10["out_bias"])
    return n8

def save8(n, path):
    with open(path, "wb") as f:
        f.write(MAGIC8)
        f.write(struct.pack("<4i", H, NW, CONF, MATS))
        for key in ["table", "king", "bias", "out", "mat", "wolf", "promo"]:
            f.write(np.asarray(n[key], dtype="<f4").tobytes())
        f.write(np.asarray([n["out_bias"]], dtype="<f4").tobytes())

def load8(path):
    data = open(path, "rb").read()
    assert data[:8] == MAGIC8
    f = np.frombuffer(data, dtype="<f4", offset=24)
    o = 0
    def take(n, shape):
        nonlocal o
        a = f[o:o + n].reshape(shape).astype(np.float64)
        o += n
        return a
    n = {}
    n["table"] = take(NW * CONF * H, (NW, CONF, H))
    n["king"] = take(KROWS * H, (KROWS, H))
    n["bias"] = take(H, (H,))
    n["out"] = take(H, (H,))
    n["mat"] = take(MATS, (MATS,))
    n["wolf"] = take(WOLFS, (WOLFS,))
    n["promo"] = take(PROMOS, (PROMOS,))
    n["out_bias"] = float(f[o])
    return n

# ---- features -----------------------------------------------------------------
def parse_board(s):
    """s: 32 characters in standard order (w W b B .) -> dict dense d -> char"""
    return {d: ch for d, ch in enumerate(s) if ch != "."}

def features(board, side, wolf_w, wolf_b):
    """board: dict dense -> char. Returns (win[4], kings[<=24], promo[<=16], mat, wolf)."""
    vb = [None] * 32
    for d in range(32):
        r, c = view_rc(d)
        if side == 1:
            r, c = 7 - r, 7 - c
        dense = (r * 4 + c // 2)
        vb[d] = board.get(dense, ".")
    own = "wW" if side == 0 else "bB"
    opp = "bB" if side == 0 else "wW"
    win = []
    for w in range(NW):
        idx = 0
        for k, d in enumerate(WSQ[w]):
            ch = vb[d]
            if ch == own[0]:
                digit = 1
            elif ch == opp[0]:
                digit = 2
            else:
                digit = 0
            idx += digit * POW3[k]
        win.append(idx)
    kings, promo = [], []
    om = pm = ok = pk = 0
    for d in range(32):
        ch = vb[d]
        if ch == ".":
            continue
        r, c = view_rc(d)
        is_own = ch in own
        if ch in "WB":
            if is_own:
                kings.append(d); ok += 1
            else:
                kings.append(32 + d); pk += 1
        else:
            if is_own:
                om += 1
                if 1 <= r <= 2:
                    promo.append((r - 1) * 4 + c // 2)
            else:
                pm += 1
                if 5 <= r <= 6:
                    promo.append(8 + (r - 5) * 4 + c // 2)
    om, pm = min(om, MEN_MAX), min(pm, MEN_MAX)
    ok, pk = min(ok, KING_CAP), min(pk, KING_CAP)
    mat = ((om * (KING_CAP + 1) + ok) * (MEN_MAX + 1) + pm) * (KING_CAP + 1) + pk
    wolf = min(max(wolf_w if side == 0 else wolf_b, 0), 3) * 4 + min(max(wolf_b if side == 0 else wolf_w, 0), 3)
    return win, kings, promo, mat, wolf

def encode(samples):
    """samples: list of (board, side, wolf_w, wolf_b) -> arrays for training"""
    N = len(samples)
    win = np.zeros((N, NW), dtype=np.int64)
    kidx = np.full((N, 24), KROWS, dtype=np.int64)     # KROWS = zero row
    pidx = np.full((N, 16), PROMOS, dtype=np.int64)    # PROMOS = zero row
    mat = np.zeros(N, dtype=np.int64)
    wolf = np.zeros(N, dtype=np.int64)
    for i, (b, side, ww, wb) in enumerate(samples):
        w_, k_, p_, m_, wo_ = features(b, side, ww, wb)
        win[i] = w_
        kidx[i, :len(k_)] = k_
        pidx[i, :len(p_)] = p_
        mat[i] = m_
        wolf[i] = wo_
    return win, kidx, pidx, mat, wolf

# ---- forward and training -------------------------------------------------------
def forward(n, win, kidx, pidx, mat, wolf):
    T, K = n["table"], np.vstack([n["king"], np.zeros((1, H))])
    P = np.concatenate([n["promo"], [0.0]])
    s = np.tile(n["bias"], (len(win), 1))
    for w in range(NW):
        s += T[w][win[:, w]]
    s += K[kidx].sum(axis=1)
    a = np.clip(s, 0.0, 1.0)
    y = n["out_bias"] + n["mat"][mat] + n["wolf"][wolf] + P[pidx].sum(axis=1) + a @ n["out"]
    return y, s, a

def train(n, data, epochs=3, batch=4096, lr=1e-3, seed=0, log=print):
    win, kidx, pidx, mat, wolf, target = data
    rng = np.random.default_rng(seed)
    params = {k: np.array(v, dtype=np.float64) for k, v in n.items()}
    m1 = {k: np.zeros_like(v) for k, v in params.items()}
    m2 = {k: np.zeros_like(v) for k, v in params.items()}
    step = 0
    N = len(target)
    for ep in range(epochs):
        perm = rng.permutation(N)
        tot = 0.0
        for st in range(0, N, batch):
            ix = perm[st:st + batch]
            p = params
            y, s, a = forward(p, win[ix], kidx[ix], pidx[ix], mat[ix], wolf[ix])
            t = target[ix]
            err = y - t
            tot += float((err ** 2).sum())
            dy = 2.0 * err / len(ix)
            g = {k: np.zeros_like(v) for k, v in p.items()}
            g["out"] = a.T @ dy
            g["out_bias"] = np.array(dy.sum())
            np.add.at(g["mat"], mat[ix], dy)
            np.add.at(g["wolf"], wolf[ix], dy)
            gp = np.zeros(PROMOS + 1)
            np.add.at(gp, pidx[ix].ravel(), np.repeat(dy, pidx.shape[1]))
            g["promo"] = gp[:PROMOS]
            ds = dy[:, None] * p["out"][None, :] * ((s > 0.0) & (s < 1.0))
            g["bias"] = ds.sum(axis=0)
            for w in range(NW):
                np.add.at(g["table"][w], win[ix, w], ds)
            gk = np.zeros((KROWS + 1, H))
            np.add.at(gk, kidx[ix].ravel(), np.repeat(ds, kidx.shape[1], axis=0))
            g["king"] = gk[:KROWS]
            g["promo"] = g["promo"][:PROMOS]
            step += 1
            for k in params:
                m1[k] = 0.9 * m1[k] + 0.1 * g[k]
                m2[k] = 0.999 * m2[k] + 0.001 * g[k] ** 2
                mh = m1[k] / (1 - 0.9 ** step)
                vh = m2[k] / (1 - 0.999 ** step)
                params[k] = params[k] - lr * mh / (np.sqrt(vh) + 1e-8)
        log("epoch %d  mse %.4f" % (ep + 1, tot / N))
    return params
