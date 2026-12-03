#!/usr/bin/env python3
"""Dameo reference implementation (8x8): rules, legal moves, perft, playouts.

Coordinates: square (c, r) with c = file 0..7 (a..h) and r = rank 0..7 (1..8).
White starts on ranks 1-3 and moves first; White's forward is +r, Black's is -r.
The rules follow dameo/SPEC.md. Anything the spec marks as open is a parameter.

Usage:
    python3 dameo_ref.py perft 3          # perft from the start position
    python3 dameo_ref.py playout 42       # one random game, seed 42
    python3 dameo_ref.py playouts 300     # 300 random games, prints summary
"""
import random
import sys

N = 8
WHITE, BLACK = 0, 1
MAN, KING = 1, 2

ORTH = ((1, 0), (-1, 0), (0, 1), (0, -1))
ALL8 = ORTH + ((1, 1), (1, -1), (-1, 1), (-1, -1))

# Draw parameters (spec section 5). Threefold repetition is open in the spec, so it is off.
NO_CAPTURE_KING_MOVES_DRAW = 50  # plies of king-only quiet moves (B, 3 Dec 2026); any man move or capture resets
THREEFOLD_REPETITION = True  # same position, same side to move, three times (B, 3 Dec 2026)


def inside(c, r):
    return 0 <= c < N and 0 <= r < N


def idx(c, r):
    return r * N + c


def sq_name(p):
    return "abcdefgh"[p[0]] + str(p[1] + 1)


def fwd_dirs(side):
    """Directions in which a side's men may move (and form linear lines)."""
    dr = 1 if side == WHITE else -1
    return ((0, dr), (1, dr), (-1, dr))


def promote_rank(side):
    return N - 1 if side == WHITE else 0


def initial_board():
    b = [None] * (N * N)
    for c in range(8):
        b[idx(c, 0)] = (WHITE, MAN)
        b[idx(c, 7)] = (BLACK, MAN)
    for c in range(1, 7):
        b[idx(c, 1)] = (WHITE, MAN)
        b[idx(c, 6)] = (BLACK, MAN)
    for c in range(2, 6):
        b[idx(c, 2)] = (WHITE, MAN)
        b[idx(c, 5)] = (BLACK, MAN)
    return b


def at(b, p):
    return b[idx(p[0], p[1])]


def is_own_man(b, p, side):
    pc = at(b, p)
    return pc is not None and pc[0] == side and pc[1] == MAN


def add(p, d, k=1):
    return (p[0] + d[0] * k, p[1] + d[1] * k)


# ---------------------------------------------------------------- quiet moves

def quiet_moves(b, side):
    moves = []
    # Men: maximal runs of own men along each forward axis; the whole run steps
    # one square forward if the square in front of its front man is empty.
    # A man with no own-man neighbour along an axis is a line of one.
    for d in fwd_dirs(side):
        for c in range(N):
            for r in range(N):
                p = (c, r)
                if not is_own_man(b, p, side):
                    continue
                back = add(p, d, -1)
                if inside(*back) and is_own_man(b, back, side):
                    continue  # not the back end of its run
                run = [p]
                q = p
                while inside(*add(q, d)) and is_own_man(b, add(q, d), side):
                    q = add(q, d)
                    run.append(q)
                tgt = add(q, d)
                if inside(*tgt) and at(b, tgt) is None:
                    steps = tuple((x, add(x, d)) for x in run)
                    promote = tgt[1] == promote_rank(side)
                    moves.append(("q", steps, (), promote))
    # Kings: queen-like moves over empty squares, any distance.
    for c in range(N):
        for r in range(N):
            p = (c, r)
            pc = at(b, p)
            if pc is None or pc[0] != side or pc[1] != KING:
                continue
            for d in ALL8:
                t = add(p, d)
                while inside(*t) and at(b, t) is None:
                    moves.append(("q", ((p, t),), (), False))
                    t = add(t, d)
    return moves


# ------------------------------------------------------------------ captures

def _capture_dfs(b, side, pos, kind, captured, steps, out):
    """Extend a capture sequence from pos. b has the moving piece lifted out.
    Captured pieces stay on b (they block) but may not be jumped twice."""
    ext = False
    if kind == MAN:
        for d in ORTH:  # short leap, all four orthogonal directions
            q = add(pos, d)
            land = add(pos, d, 2)
            if not (inside(*q) and inside(*land)):
                continue
            pq = at(b, q)
            if pq is None or pq[0] == side or q in captured:
                continue
            if at(b, land) is not None:
                continue
            ext = True
            captured.append(q)
            steps.append((pos, land))
            _capture_dfs(b, side, land, kind, captured, steps, out)
            steps.pop()
            captured.pop()
    else:  # flying king, rookwise
        for d in ORTH:
            x = add(pos, d)
            while inside(*x) and at(b, x) is None:
                x = add(x, d)
            if not inside(*x):
                continue
            px = at(b, x)
            if px[0] == side or x in captured:
                continue
            y = add(x, d)
            while inside(*y) and at(b, y) is None:  # any empty square beyond
                ext = True
                captured.append(x)
                steps.append((pos, y))
                _capture_dfs(b, side, y, kind, captured, steps, out)
                steps.pop()
                captured.pop()
                y = add(y, d)
    if not ext and steps:
        out.append((tuple(steps), tuple(captured)))


def capture_moves(b, side):
    """All complete capture sequences, reduced to the maximum-capture ones."""
    found = []
    for c in range(N):
        for r in range(N):
            p = (c, r)
            pc = at(b, p)
            if pc is None or pc[0] != side:
                continue
            bb = list(b)
            bb[idx(c, r)] = None  # the moving piece's origin counts as empty
            seqs = []
            _capture_dfs(bb, side, p, pc[1], [], [], seqs)
            for steps, captured in seqs:
                last = steps[-1][1]
                promote = pc[1] == MAN and last[1] == promote_rank(side)
                found.append(("c", steps, captured, promote))
    if not found:
        return []
    best = max(len(m[2]) for m in found)
    return [m for m in found if len(m[2]) == best]  # maximum capture is mandatory


def legal_moves(b, side):
    caps = capture_moves(b, side)
    if caps:
        return caps
    return quiet_moves(b, side)


# ---------------------------------------------------------------- applying

def apply_move(b, move):
    kind, steps, captured, promote = move
    nb = list(b)
    if kind == "q":
        pieces = [(t, at(b, f)) for f, t in steps]
        for f, _ in steps:
            nb[idx(*f)] = None
        for t, pc in pieces:
            nb[idx(*t)] = pc
        if promote:  # only the head man of a line is promoted
            head = steps[-1][1]
            pc = nb[idx(*head)]
            nb[idx(*head)] = (pc[0], KING)
    else:
        start = steps[0][0]
        pc = at(b, start)
        nb[idx(*start)] = None
        for x in captured:  # captured pieces are removed when the move ends
            nb[idx(*x)] = None
        last = steps[-1][1]
        nb[idx(*last)] = (pc[0], KING if promote else pc[1])
    return nb


def move_text(move):
    kind, steps, captured, promote = move
    if kind == "q":
        return " ".join(sq_name(f) + "-" + sq_name(t) for f, t in steps)
    path = [steps[0][0]] + [t for _, t in steps]
    return "x".join(sq_name(p) for p in path)


# ------------------------------------------------------------------ rules

def count_pieces(b):
    counts = {WHITE: [0, 0], BLACK: [0, 0]}  # [men, kings]
    for pc in b:
        if pc is not None:
            counts[pc[0]][pc[1] - 1] += 1
    return counts


def is_king_vs_king(b):
    cnt = count_pieces(b)
    return cnt[WHITE] == [0, 1] and cnt[BLACK] == [0, 1]


class Game:
    """Board, side to move, and the draw counter. Moves are checked as they are played."""

    def __init__(self, board=None, side=WHITE, king_quiet=0):
        self.board = board if board is not None else initial_board()
        self.side = side
        self.king_quiet = king_quiet  # consecutive king-only quiet moves, no capture
        self.result = None  # None while playing, else 'W', 'B' or 'draw'
        self.history = {}  # (board, side) -> count, for threefold repetition
        self._seen()

    def _seen(self):
        key = (tuple(self.board), self.side)
        self.history[key] = self.history.get(key, 0) + 1

    def moves(self):
        return legal_moves(self.board, self.side)

    def play(self, move):
        kind, steps, captured, promote = move
        if kind == "c":
            self.king_quiet = 0
        else:
            moved_kings = all(at(self.board, f)[1] == KING for f, _ in steps)
            self.king_quiet = self.king_quiet + 1 if moved_kings else 0
        self.board = apply_move(self.board, move)
        self.side = BLACK if self.side == WHITE else WHITE
        self._seen()
        self._update_result()

    def _update_result(self):
        if is_king_vs_king(self.board):
            self.result = "draw"
            return
        if self.king_quiet >= NO_CAPTURE_KING_MOVES_DRAW:  # counted in plies
            self.result = "draw"
            return
        if THREEFOLD_REPETITION and self.history[(tuple(self.board), self.side)] >= 3:
            self.result = "draw"
            return
        if not self.moves():
            # side to move has no legal move: it loses
            self.result = "W" if self.side == BLACK else "B"


# ------------------------------------------------------------------ perft

def perft(b, side, depth):
    if depth == 0:
        return 1
    moves = legal_moves(b, side)
    if depth == 1:
        return len(moves)
    nxt = BLACK if side == WHITE else WHITE
    return sum(perft(apply_move(b, m), nxt, depth - 1) for m in moves)


def random_playout(seed, max_plies=400):
    rng = random.Random(seed)
    g = Game()
    plies = 0
    while g.result is None and plies < max_plies:
        ms = g.moves()
        g.play(rng.choice(ms))
        plies += 1
    return g.result or "limit", plies


def _cli(argv):
    if len(argv) >= 2 and argv[0] == "perft":
        depth = int(argv[1])
        for d in range(1, depth + 1):
            print("depth", d, perft(initial_board(), WHITE, d))
    elif len(argv) >= 2 and argv[0] == "playout":
        print(random_playout(int(argv[1])))
    elif len(argv) >= 2 and argv[0] == "playouts":
        n = int(argv[1])
        results = {}
        for s in range(n):
            res, _ = random_playout(s)
            results[res] = results.get(res, 0) + 1
        print(results)
    else:
        print(__doc__)


if __name__ == "__main__":
    _cli(sys.argv[1:])
