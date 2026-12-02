"""Helpers to read the solver dump (val bytes then dist uint16) written by ./kings_retro K dump.bin"""
import math, numpy as np
NS = 50
SQ = [(r, c) for r in range(10) for c in range(10) if (r + c) % 2 == 1]
def binom(n, k): return math.comb(n, k) if n >= k else 0
class Table:
    def __init__(self, K, path):
        self.K = K
        self.base = [0]
        for a in range(K + 1): self.base.append(self.base[-1] + binom(NS, a) * 51 * 2)
        self.total = self.base[-1]
        raw = np.fromfile(path, dtype=np.uint8)
        self.val = raw[:self.total]
        self.dist = np.frombuffer(raw[self.total:self.total + 2 * self.total].tobytes(), dtype=np.uint16)
    def unindex(self, i):
        a = 0
        while a < self.K and i >= self.base[a + 1]: a += 1
        r = i - self.base[a]; side = r & 1; r >>= 1; d = r % 51; rk = r // 51; A = []
        for t in range(a, 0, -1):
            s = t - 1
            while binom(s + 1, t) <= rk: s += 1
            A.append(s); rk -= binom(s, t)
        return sorted(A), (None if d == 50 else d), side
    def index(self, A, d, side):
        A = sorted(A); a = len(A)
        rk = sum(binom(s, i + 1) for i, s in enumerate(A))
        return self.base[a] + (rk * 51 + (50 if d is None else d)) * 2 + side
    def get(self, A, d, side):
        i = self.index(A, d, side)
        return int(self.val[i]), int(self.dist[i])   # val: 0 draw, 1 mover wins, 2 mover loses
