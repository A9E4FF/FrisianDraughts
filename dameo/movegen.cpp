// Dameo 8x8 move generator and perft, written from dameo/SPEC.md.
// Independent of dameo_ref.py: a cross-check, not a port of it.
//
//   g++ -O2 -std=c++17 -o dameo_perft movegen.cpp
//   ./dameo_perft perft 4        // perft depths 1..4 from the start position
//   ./dameo_perft check          // hand-checked positions (same as test_dameo.py)
//
// Squares: index = r*8 + c, c = file 0..7 (a..h), r = rank 0..7 (1..8).
// Piece codes: 0 empty, 1 white man, 2 white king, 3 black man, 4 black king.

#include <algorithm>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <string>
#include <vector>

enum { EMPTY = 0, WM = 1, WK = 2, BM = 3, BK = 4 };
enum Side { WHITE = 0, BLACK = 1 };

struct Move {
    std::vector<std::pair<int, int>> steps;  // (from, to) per moving piece
    std::vector<int> captured;               // captured squares (captures only)
    bool capture = false;
    bool promote = false;
};

using Board = std::vector<int>;  // 64 entries

static inline int sq(int c, int r) { return r * 8 + c; }
static std::string sq_name(int s) { return std::string(1, (char)('a' + s % 8)) + std::to_string(s / 8 + 1); }
static inline bool inside(int c, int r) { return c >= 0 && c < 8 && r >= 0 && r < 8; }
static inline int owner(int p) { return p == EMPTY ? -1 : ((p == WM || p == WK) ? WHITE : BLACK); }
static inline bool is_king(int p) { return p == WK || p == BK; }
static inline bool is_man(int p) { return p == WM || p == BM; }

static const int ORTH[4][2] = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};
static const int ALL8[8][2] = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}, {1, 1}, {1, -1}, {-1, 1}, {-1, -1}};

static int promote_rank(int side) { return side == WHITE ? 7 : 0; }

// ---------------------------------------------------------------- quiet moves

static void quiet_moves(const Board& b, int side, std::vector<Move>& out) {
    int dr = side == WHITE ? 1 : -1;
    const int axes[3][2] = {{0, dr}, {1, dr}, {-1, dr}};  // forward axes
    for (const auto& d : axes) {
        // Men: a maximal run of own men along the axis, moving as a whole.
        for (int r = 0; r < 8; r++)
            for (int c = 0; c < 8; c++) {
                int p = b[sq(c, r)];
                if (!(is_man(p) && owner(p) == side)) continue;
                int bc = c - d[0], br = r - d[1];  // back neighbour
                if (inside(bc, br)) {
                    int q = b[sq(bc, br)];
                    if (is_man(q) && owner(q) == side) continue;  // not the back end
                }
                std::vector<std::pair<int, int>> steps;
                int cc = c, rr = r;
                while (true) {
                    steps.push_back({sq(cc, rr), sq(cc + d[0], rr + d[1])});
                    int nc = cc + d[0], nr = rr + d[1];
                    if (inside(nc, nr) && is_man(b[sq(nc, nr)]) && owner(b[sq(nc, nr)]) == side) {
                        cc = nc; rr = nr;
                    } else break;
                }
                int tc = cc + d[0], tr = rr + d[1];
                if (inside(tc, tr) && b[sq(tc, tr)] == EMPTY) {
                    Move m;
                    m.steps = steps;
                    m.promote = (tr == promote_rank(side));
                    out.push_back(m);
                }
            }
    }
    // Kings: queen-like slides.
    for (int r = 0; r < 8; r++)
        for (int c = 0; c < 8; c++) {
            int p = b[sq(c, r)];
            if (!(is_king(p) && owner(p) == side)) continue;
            for (const auto& d : ALL8) {
                int tc = c + d[0], tr = r + d[1];
                while (inside(tc, tr) && b[sq(tc, tr)] == EMPTY) {
                    Move m;
                    m.steps.push_back({sq(c, r), sq(tc, tr)});
                    out.push_back(m);
                    tc += d[0];
                    tr += d[1];
                }
            }
        }
}

// ------------------------------------------------------------------ captures

struct Seq {
    std::vector<std::pair<int, int>> steps;
    std::vector<int> captured;
};

// b has the moving piece lifted out. Captured pieces stay on b and block.
static void capture_dfs(const Board& b, int side, int pos, int kind, Seq& cur, std::vector<Seq>& out) {
    bool ext = false;
    auto is_captured = [&](int s) {
        for (int x : cur.captured) if (x == s) return true;
        return false;
    };
    if (kind == WM || kind == BM) {
        for (const auto& d : ORTH) {
            int qc = pos % 8 + d[0], qr = pos / 8 + d[1];
            int lc = pos % 8 + 2 * d[0], lr = pos / 8 + 2 * d[1];
            if (!inside(qc, qr) || !inside(lc, lr)) continue;
            int q = sq(qc, qr), l = sq(lc, lr);
            if (b[q] == EMPTY || owner(b[q]) == side || is_captured(q)) continue;
            if (b[l] != EMPTY) continue;
            ext = true;
            cur.captured.push_back(q);
            cur.steps.push_back({pos, l});
            capture_dfs(b, side, l, kind, cur, out);
            cur.steps.pop_back();
            cur.captured.pop_back();
        }
    } else {
        for (const auto& d : ORTH) {
            int xc = pos % 8 + d[0], xr = pos / 8 + d[1];
            while (inside(xc, xr) && b[sq(xc, xr)] == EMPTY) { xc += d[0]; xr += d[1]; }
            if (!inside(xc, xr)) continue;
            int x = sq(xc, xr);
            if (owner(b[x]) == side || is_captured(x)) continue;
            int yc = xc + d[0], yr = xr + d[1];
            while (inside(yc, yr) && b[sq(yc, yr)] == EMPTY) {
                ext = true;
                cur.captured.push_back(x);
                cur.steps.push_back({pos, sq(yc, yr)});
                capture_dfs(b, side, sq(yc, yr), kind, cur, out);
                cur.steps.pop_back();
                cur.captured.pop_back();
                yc += d[0]; yr += d[1];
            }
        }
    }
    if (!ext && !cur.steps.empty()) out.push_back(cur);
}

static void legal(const Board& b, int side, std::vector<Move>& out) {
    std::vector<Move> caps;
    for (int r = 0; r < 8; r++)
        for (int c = 0; c < 8; c++) {
            int p = b[sq(c, r)];
            if (p == EMPTY || owner(p) != side) continue;
            Board lifted = b;
            lifted[sq(c, r)] = EMPTY;
            std::vector<Seq> seqs;
            Seq cur;
            capture_dfs(lifted, side, sq(c, r), p, cur, seqs);
            for (const Seq& s : seqs) {
                Move m;
                m.capture = true;
                m.steps = s.steps;
                m.captured = s.captured;
                int last = s.steps.back().second;
                m.promote = is_man(p) && (last / 8 == promote_rank(side));
                caps.push_back(m);
            }
        }
    if (!caps.empty()) {
        size_t best = 0;
        for (const Move& m : caps) if (m.captured.size() > best) best = m.captured.size();
        for (const Move& m : caps) if (m.captured.size() == best) out.push_back(m);
        return;
    }
    quiet_moves(b, side, out);
}

// -------------------------------------------------------------------- apply

static Board make_move(const Board& b, const Move& m) {
    Board nb = b;
    if (!m.capture) {
        std::vector<int> pieces;
        for (auto& st : m.steps) pieces.push_back(b[st.first]);
        for (auto& st : m.steps) nb[st.first] = EMPTY;
        for (size_t i = 0; i < m.steps.size(); i++) nb[m.steps[i].second] = pieces[i];
        if (m.promote) {
            int head = m.steps.back().second;
            int p = nb[head];
            nb[head] = owner(p) == WHITE ? WK : BK;
        }
    } else {
        int start = m.steps.front().first;
        int p = b[start];
        nb[start] = EMPTY;
        for (int x : m.captured) nb[x] = EMPTY;
        int last = m.steps.back().second;
        if (m.promote) p = owner(p) == WHITE ? WK : BK;
        nb[last] = p;
    }
    return nb;
}

static long long perft(const Board& b, int side, int depth) {
    std::vector<Move> ms;
    legal(b, side, ms);
    if (depth == 1) return (long long)ms.size();
    long long n = 0;
    for (const Move& m : ms) n += perft(make_move(b, m), 1 - side, depth - 1);
    return n;
}

static Board start_board() {
    Board b(64, EMPTY);
    for (int c = 0; c < 8; c++) { b[sq(c, 0)] = WM; b[sq(c, 7)] = BM; }
    for (int c = 1; c <= 6; c++) { b[sq(c, 1)] = WM; b[sq(c, 6)] = BM; }
    for (int c = 2; c <= 5; c++) { b[sq(c, 2)] = WM; b[sq(c, 5)] = BM; }
    return b;
}

static Board from_pieces(std::vector<std::pair<const char*, int>> pieces) {
    Board b(64, EMPTY);
    for (auto& pc : pieces) {
        int c = pc.first[0] - 'a', r = pc.first[1] - '1';
        b[sq(c, r)] = pc.second;
    }
    return b;
}

static int check_count = 0, check_fail = 0;
static void expect(bool ok, const char* msg) {
    check_count++;
    if (!ok) check_fail++;
    std::printf("%s  %s\n", ok ? "ok  " : "FAIL", msg);
}

static void run_checks() {
    std::vector<Move> ms;
    legal(start_board(), WHITE, ms);
    expect(ms.size() == 22, "start position: 22 White moves at depth 1");

    // man captures backwards: d5 over d4 to d3
    ms.clear();
    legal(from_pieces({{"d5", WM}, {"d4", BM}}), WHITE, ms);
    bool back = false;
    for (auto& m : ms) if (m.capture && m.captured.size() == 1 && m.captured[0] == sq(3, 3) && m.steps.back().second == sq(3, 2)) back = true;
    expect(back, "man captures backwards (d5 over d4 to d3)");

    // flying king, any empty landing beyond: d1 over d4 lands d5..d8
    ms.clear();
    legal(from_pieces({{"d1", WK}, {"d4", BM}}), WHITE, ms);
    expect(ms.size() == 4 && ms[0].capture, "king lands on any empty square beyond (4 landings)");

    // maximum capture: c3 takes two (c4->c5, d5->e5), g5 takes one (g6->g7)
    ms.clear();
    legal(from_pieces({{"c3", WM}, {"c4", BM}, {"d5", BM}, {"g5", WM}, {"g6", BM}}), WHITE, ms);
    bool all2 = !ms.empty();
    for (auto& m : ms) if (m.captured.size() != 2) all2 = false;
    expect(all2, "maximum capture: only the two-piece capture is legal");

    // promotion: d6 over d7 to d8, over e8 to f8, over f7 to f6 (ends off back row)
    ms.clear();
    legal(from_pieces({{"d6", WM}, {"d7", BM}, {"e8", BM}, {"f7", BM}}), WHITE, ms);
    bool midok = false;
    for (auto& m : ms) if (m.capture && m.steps.back().second == sq(5, 5)) midok = !m.promote;
    expect(midok, "man passing the back row mid-capture is not crowned");

    // man captures an enemy king: e4 over e5 to e6
    ms.clear();
    legal(from_pieces({{"e4", WM}, {"e5", BK}}), WHITE, ms);
    bool kingcap = !ms.empty() && ms[0].capture && ms[0].captured[0] == sq(4, 4);
    expect(kingcap, "man captures an enemy king");

    // king d1, black men d4 and d6: only d1xd5xd7 and d1xd5xd8
    ms.clear();
    legal(from_pieces({{"d1", WK}, {"d4", BM}, {"d6", BM}}), WHITE, ms);
    bool blocked = ms.size() == 2;
    for (auto& m : ms) if (m.steps.back().second != sq(3, 6) && m.steps.back().second != sq(3, 7)) blocked = false;
    expect(blocked, "king blocked by man on d6: only d1xd5xd7 and d1xd5xd8");

    std::printf("%d checks, %d failed\n", check_count, check_fail);
}

#ifndef DAMEO_NO_MAIN
int main(int argc, char** argv) {
    if (argc >= 3 && std::strcmp(argv[1], "perft") == 0) {
        int depth = std::atoi(argv[2]);
        for (int d = 1; d <= depth; d++)
            std::printf("depth %d %lld\n", d, perft(start_board(), WHITE, d));
        return 0;
    }
    if (argc >= 2 && std::strcmp(argv[1], "check") == 0) {
        run_checks();
        return check_fail ? 1 : 0;
    }
    if (argc >= 2 && std::strcmp(argv[1], "count") == 0) {
        // stdin lines: 64 chars (. empty, w/W white man/king, b/B black man/king), then side 0/1.
        // stdout: number of legal moves for that side.
        char line[256];
        while (std::fgets(line, sizeof line, stdin)) {
            Board b(64, EMPTY);
            for (int i = 0; i < 64; i++) {
                switch (line[i]) {
                    case 'w': b[i] = WM; break;
                    case 'W': b[i] = WK; break;
                    case 'b': b[i] = BM; break;
                    case 'B': b[i] = BK; break;
                    default: b[i] = EMPTY;
                }
            }
            int side = line[65] - '0';
            std::vector<Move> ms;
            legal(b, side, ms);
            std::printf("%zu\n", ms.size());
        }
        return 0;
    }
    if (argc >= 2 && std::strcmp(argv[1], "moves") == 0) {
        // stdin lines: 64 chars (as in count), space, side. stdout: one line per position,
        // the sorted legal moves in notation (linear moves front man first, captures
        // as squares joined by x), joined by single spaces.
        char line[256];
        while (std::fgets(line, sizeof line, stdin)) {
            Board b(64, EMPTY);
            for (int i = 0; i < 64; i++) {
                switch (line[i]) {
                    case 'w': b[i] = WM; break;
                    case 'W': b[i] = WK; break;
                    case 'b': b[i] = BM; break;
                    case 'B': b[i] = BK; break;
                    default: b[i] = EMPTY;
                }
            }
            int side = line[65] - '0';
            std::vector<Move> ms;
            legal(b, side, ms);
            std::vector<std::string> names;
            for (const Move& m : ms) {
                std::string s;
                if (m.capture) {
                    s += sq_name(m.steps.front().first);
                    for (auto& st : m.steps) s += "x" + sq_name(st.second);
                } else {
                    for (int i = (int)m.steps.size() - 1; i >= 0; i--) {
                        if (i != (int)m.steps.size() - 1) s += " ";
                        s += sq_name(m.steps[i].first) + "-" + sq_name(m.steps[i].second);
                    }
                }
                names.push_back(s);
            }
            std::sort(names.begin(), names.end());
            for (size_t i = 0; i < names.size(); i++) std::printf(i ? " | %s" : "%s", names[i].c_str());
            std::printf("\n");
        }
        return 0;
    }
    std::printf("usage: dameo_perft perft N | check | count | moves\n");
    return 2;
}
#endif  // DAMEO_NO_MAIN
