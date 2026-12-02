#!/usr/bin/env python3
"""Fit the Malay blockade table from the CSV files written by scan_malay_data.

usage: fit_block.py TRAIN.csv [TRAIN2.csv ...] --test TEST.csv [--lam 5] [--out ../scan/src/block_table.cpp]

Model (logistic, soft labels win 1, draw 0.5, loss 0):
    P(win for the side to move) = sigmoid(a * net + T[idx])
where net is the net score in men and idx the blockade table index.  The table is written in men
(T / a), centred so that its average over the training data is 0, for the side to move.
Without the table the model is sigmoid(a * net + b): the net-only baseline.
"""
import sys
import numpy as np

SIZE = 720


def load(paths):
    rows = [np.loadtxt(p, dtype=np.float64, ndmin=2) for p in paths]
    d = np.vstack(rows)
    return d[:, 0], d[:, 1].astype(int), (d[:, 11] + 1.0) / 2.0, d


def sigmoid(x):
    return 1.0 / (1.0 + np.exp(-np.clip(x, -30, 30)))


def logloss(p, y):
    p = np.clip(p, 1e-9, 1 - 1e-9)
    return float(-np.mean(y * np.log(p) + (1 - y) * np.log(1 - p)))


def newton(X_net, idx, y, lam, with_table, iters=30):
    """Parameters: [a, b, T[0..SIZE-1]] (b only used without the table)."""
    n = len(y)
    npar = 2 + (SIZE if with_table else 0)
    w = np.zeros(npar)
    w[0] = 0.3
    reg = np.zeros(npar)
    if with_table:
        reg[2:] = lam
    for _ in range(iters):
        z = w[0] * X_net + w[1]
        if with_table:
            z = z + w[2:][idx]
        p = sigmoid(z)
        g = np.zeros(npar)
        r = p - y
        g[0] = np.dot(r, X_net)
        g[1] = r.sum()
        H = np.zeros((npar, npar))
        s = p * (1 - p)
        H[0, 0] = np.dot(s, X_net * X_net)
        H[0, 1] = H[1, 0] = np.dot(s, X_net)
        H[1, 1] = s.sum()
        if with_table:
            cnt = np.bincount(idx, weights=s, minlength=SIZE)
            H[2 + np.arange(SIZE), 2 + np.arange(SIZE)] = cnt
            sx = np.bincount(idx, weights=s * X_net, minlength=SIZE)
            H[0, 2:] = H[2:, 0] = sx
            ss = np.bincount(idx, weights=s, minlength=SIZE)
            H[1, 2:] = H[2:, 1] = ss
            g[2:] = np.bincount(idx, weights=r, minlength=SIZE)
            # the table absorbs the bias b, so pin b at 0 with a strong penalty
            reg[1] = 1e6
        g += reg * w
        H += np.diag(reg) + 1e-9 * np.eye(npar)
        step = np.linalg.solve(H, g)
        w -= step
        if np.max(np.abs(step)) < 1e-6:
            break
    return w


def predict(w, net, idx, with_table):
    z = w[0] * net + w[1]
    if with_table:
        z = z + w[2:][idx]
    return sigmoid(z)


def main(argv):
    lam = 5.0
    out = None
    test = None
    train = []
    i = 1
    while i < len(argv):
        if argv[i] == "--lam": lam = float(argv[i + 1]); i += 2
        elif argv[i] == "--test": test = argv[i + 1]; i += 2
        elif argv[i] == "--out": out = argv[i + 1]; i += 2
        else: train.append(argv[i]); i += 1
    net, idx, y, d = load(train)
    tnet, tidx, ty, td = load([test]) if test else (net, idx, y, d)
    print("train positions %d, test positions %d, mean result %.3f" % (len(y), len(ty), y.mean()))

    w0 = newton(net, idx, y, lam, False)
    base_tr = logloss(predict(w0, net, idx, False), y)
    base_te = logloss(predict(w0, tnet, tidx, False), ty)
    w1 = newton(net, idx, y, lam, True)
    tab_tr = logloss(predict(w1, net, idx, True), y)
    tab_te = logloss(predict(w1, tnet, tidx, True), ty)
    print("net only      : a=%.3f b=%.3f   log loss train %.4f  test %.4f" % (w0[0], w0[1], base_tr, base_te))
    print("net + blockade: a=%.3f (lambda %.1f)  log loss train %.4f  test %.4f" % (w1[0], lam, tab_tr, tab_te))
    print("test gain in log loss: %.4f (%.1f%%)" % (base_te - tab_te, 100 * (base_te - tab_te) / base_te))

    a = w1[0]
    T = w1[2:] / a                    # men
    counts = np.bincount(idx, minlength=SIZE)
    T = T - np.average(T, weights=np.maximum(counts, 1e-12) * (counts > 0))
    # unseen cells carry no information: shrink them to 0
    T[counts == 0] = 0.0

    # readable summary: average table value (men) by own and opponent mobility bucket
    names = ["0", "1", "2", "3-4", "5-8", "9+"]
    print("\naverage blockade term in men, rows = own mobility, columns = opponent mobility (positions in brackets)")
    print("own\\opp " + " ".join("%12s" % n for n in names))
    mo = (np.arange(SIZE) // 120)        # own mobility bucket
    mp = (np.arange(SIZE) // 20) % 6     # opponent mobility bucket
    for r in range(6):
        cells = []
        for c in range(6):
            sel = (mo == r) & (mp == c)
            n = counts[sel].sum()
            v = np.average(T[sel], weights=counts[sel]) if n > 0 else float("nan")
            cells.append("%+6.2f(%4d)" % (v, n) if n > 0 else "      -     ")
        print("%7s " % names[r] + " ".join("%12s" % c for c in cells))

    if out:
        with open(out, "w") as f:
            f.write('#include "block_table.hpp"\n\nnamespace block {\n')
            f.write("// Fitted by malay/fit_block.py on %d positions (net-only test log loss %.4f -> %.4f), in men.\n" % (len(y), base_te, tab_te))
            f.write("const float Table[Size] = {\n")
            for k in range(0, SIZE, 8):
                f.write("   " + ", ".join("%.4ff" % v for v in T[k:k + 8]) + ",\n")
            f.write("};\n}\n")
        print("\nwrote", out)


main(sys.argv)
