// Dameo 8x8 engine: material search (alpha-beta, iterative deepening), no net.
// Uses the move generator in movegen.cpp, so rules are defined in one place.
//
//   g++ -O2 -std=c++17 -o dameo_engine dameo/engine.cpp
//   ./dameo_engine best <64-char board> <side 0|1> <ms> [maxdepth]
//   ./dameo_engine selfplay <games> <ms per move>
//
// Board string: 64 chars, index = rank*8 + file (a1 first), '.' empty, w/W, b/B men/kings.
// Evaluation (centipawns, from the side to move): man 100 + 3 per rank advanced, king 200.
// These values are assumptions for the first version; see SPEC.md.

#define DAMEO_NO_MAIN
#include "movegen.cpp"

#include <algorithm>
#include <chrono>
#include <cstring>
#include <cstdint>
#include <cstdio>
#include <string>
#include <unordered_map>

namespace eng {

// Notation as in SPEC section 7: quiet linear moves front man first, captures as squares joined by x.
static std::string move_text(const Move& m) {
    std::string s;
    if (m.capture) {
        s += sq_name(m.steps.front().first);
        for (auto& st : m.steps) s += "x" + sq_name(st.second);
        return s;
    }
    for (int i = (int)m.steps.size() - 1; i >= 0; i--) {
        if (i != (int)m.steps.size() - 1) s += " ";
        s += sq_name(m.steps[i].first) + "-" + sq_name(m.steps[i].second);
    }
    return s;
}

const int MAN_VALUE = 100, ADV_BONUS = 3, KING_VALUE = 200;
const int MATE = 100000;

struct Pos {
    Board b;
    int side = WHITE;
    int kq = 0;                    // plies of king-only quiet moves (draw at 50)
    std::vector<uint64_t> hist;    // hashes of earlier positions in the game
};

static uint64_t zob[64][5];
static uint64_t zob_side;
static bool zob_ready = false;

static void init_zobrist() {
    if (zob_ready) return;
    uint64_t s = 0x9E3779B97F4A7C15ULL;
    auto next = [&]() {
        s ^= s << 13; s ^= s >> 7; s ^= s << 17;
        return s;
    };
    for (int i = 0; i < 64; i++) for (int k = 0; k < 5; k++) zob[i][k] = next();
    zob_side = next();
    zob_ready = true;
}

static uint64_t hash_pos(const Board& b, int side) {
    uint64_t h = side == BLACK ? zob_side : 0;
    for (int i = 0; i < 64; i++) h ^= zob[i][b[i]];
    return h;
}

static bool king_vs_king(const Board& b) {
    int wm = 0, wk = 0, bm = 0, bk = 0;
    for (int p : b) {
        if (p == WM) wm++; else if (p == WK) wk++; else if (p == BM) bm++; else if (p == BK) bk++;
    }
    return wm == 0 && bm == 0 && wk == 1 && bk == 1;
}

// Same draw rules as dameo_ref.py: king vs king, 50 plies of king-only quiet moves,
// threefold repetition.
static bool is_draw(const Pos& p) {
    if (king_vs_king(p.b)) return true;
    if (p.kq >= 50) return true;
    uint64_t h = hash_pos(p.b, p.side);
    int seen = 0;
    for (uint64_t x : p.hist) if (x == h && ++seen >= 2) return true;  // this is the third time
    return false;
}

static Pos child(const Pos& p, const Move& m) {
    Pos q;
    q.b = make_move(p.b, m);
    q.side = 1 - p.side;
    bool all_kings = true;
    if (m.capture) all_kings = false;
    else for (auto& st : m.steps) if (!is_king(p.b[st.first])) all_kings = false;
    q.kq = m.capture ? 0 : (all_kings ? p.kq + 1 : 0);
    q.hist = p.hist;
    q.hist.push_back(hash_pos(p.b, p.side));
    return q;
}

static int evaluate(const Board& b, int side) {
    int score = 0;  // from White's point of view
    for (int r = 0; r < 8; r++)
        for (int c = 0; c < 8; c++) {
            int p = b[sq(c, r)];
            if (p == EMPTY) continue;
            if (p == WM) score += MAN_VALUE + ADV_BONUS * r;
            else if (p == BM) score -= MAN_VALUE + ADV_BONUS * (7 - r);
            else if (p == WK) score += KING_VALUE;
            else if (p == BK) score -= KING_VALUE;
        }
    return side == WHITE ? score : -score;
}

struct Searcher {
    using clock = std::chrono::steady_clock;
    clock::time_point deadline;
    bool stop = false;
    long long nodes = 0;

    bool time_up() {
        if ((nodes & 1023) == 0 && clock::now() >= deadline) stop = true;
        return stop;
    }

    // Negamax with alpha-beta. Score is from the side to move.
    int search(const Pos& p, int depth, int alpha, int beta, int ply) {
        nodes++;
        if (time_up()) return 0;
        if (ply > 0 && is_draw(p)) return 0;
        std::vector<Move> ms;
        legal(p.b, p.side, ms);
        if (ms.empty()) return -MATE + ply;  // no legal move: the side to move loses
        if (depth <= 0) return evaluate(p.b, p.side);
        // captures first, the largest captures first
        std::stable_sort(ms.begin(), ms.end(), [](const Move& a, const Move& b) {
            if (a.captured.size() != b.captured.size()) return a.captured.size() > b.captured.size();
            return a.promote > b.promote;
        });
        int best = -MATE * 2;
        for (const Move& m : ms) {
            Pos q = child(p, m);
            // a forced capture does not use up depth: search it one ply deeper
            int d = depth - 1;
            if (m.capture && ms.size() == 1) d = depth;
            int v = -search(q, d, -beta, -alpha, ply + 1);
            if (stop) return 0;
            if (v > best) best = v;
            if (v > alpha) alpha = v;
            if (alpha >= beta) break;
        }
        return best;
    }
};

struct Result {
    std::string move;      // notation, empty if no legal move
    int score = 0;         // centipawns, from the side to move
    int depth = 0;         // last completed depth
    long long nodes = 0;
};

// Iterative deepening under a time limit (ms) and a depth cap.
static Result best_move(const Pos& root, int ms, int max_depth) {
    init_zobrist();
    Result res;
    std::vector<Move> ms_root;
    legal(root.b, root.side, ms_root);
    if (ms_root.empty()) return res;
    Searcher s;
    s.deadline = Searcher::clock::now() + std::chrono::milliseconds(ms);
    Move best = ms_root[0];
    res.move = move_text(best);
    for (int depth = 1; depth <= max_depth; depth++) {
        int alpha = -MATE * 2, beta = MATE * 2;
        Move cur_best = ms_root[0];
        int cur_score = -MATE * 2;
        bool done = true;
        for (const Move& m : ms_root) {
            Pos q = child(root, m);
            int v = -s.search(q, depth - 1, -beta, -alpha, 1);
            if (s.stop) { done = false; break; }
            if (v > cur_score) { cur_score = v; cur_best = m; }
            if (v > alpha) alpha = v;
        }
        if (!done) break;
        best = cur_best;
        res.move = move_text(best);
        res.score = cur_score;
        res.depth = depth;
        res.nodes = s.nodes;
        if (cur_score >= MATE / 2 || cur_score <= -MATE / 2) break;  // forced result found
    }
    res.nodes = s.nodes;
    return res;
}

static Board parse_board(const char* text) {
    Board b(64, EMPTY);
    for (int i = 0; i < 64; i++) {
        switch (text[i]) {
            case 'w': b[i] = WM; break;
            case 'W': b[i] = WK; break;
            case 'b': b[i] = BM; break;
            case 'B': b[i] = BK; break;
            default: b[i] = EMPTY;
        }
    }
    return b;
}

static std::string board_text(const Board& b) {
    std::string s;
    for (int p : b) s += p == EMPTY ? '.' : p == WM ? 'w' : p == WK ? 'W' : p == BM ? 'b' : 'B';
    return s;
}

// Plays engine against itself from the start position; every move must be legal.
static int selfplay(int games, int ms) {
    int wins[2] = {0, 0}, draws = 0, illegal = 0, limit = 0;
    for (int g = 0; g < games; g++) {
        Pos p;
        p.b = start_board();
        p.side = g % 2 == 0 ? WHITE : BLACK;  // alternate colours
        int plies = 0;
        bool ended = false;
        while (plies < 400) {
            if (is_draw(p)) { draws++; ended = true; break; }
            std::vector<Move> ms_all;
            legal(p.b, p.side, ms_all);
            if (ms_all.empty()) {
                wins[1 - p.side]++;
                ended = true;
                break;
            }
            Result r = best_move(p, ms, 6);
            bool found = false;
            Move chosen;
            for (const Move& m : ms_all) if (move_text(m) == r.move) { found = true; chosen = m; break; }
            if (!found) { illegal++; break; }
            p = child(p, chosen);
            plies++;
        }
        if (!ended) limit++;
    }
    std::printf("games %d: white %d, black %d, draws %d, unfinished %d, illegal %d\n",
                games, wins[0], wins[1], draws, limit, illegal);
    return illegal ? 1 : 0;
}

}  // namespace eng

#ifdef __EMSCRIPTEN__
#include <emscripten/emscripten.h>
extern "C" {
// Browser entry point. board: 64 chars as above, side 0/1, ms: time per move, maxdepth cap.
// Returns JSON: {"best":"..","score":..,"depth":..,"nodes":..,"legal":["..",..]}
EMSCRIPTEN_KEEPALIVE
const char* analyze(const char* board, int side, int ms, int maxdepth) {
    static std::string out;
    eng::init_zobrist();
    eng::Pos p;
    p.b = eng::parse_board(board);
    p.side = side;
    eng::Result r = eng::best_move(p, ms, maxdepth);
    std::vector<Move> all;
    legal(p.b, p.side, all);
    std::string legal_list;
    for (size_t i = 0; i < all.size(); i++) {
        if (i) legal_list += ",";
        legal_list += "\"" + eng::move_text(all[i]) + "\"";
    }
    out = "{\"best\":\"" + r.move + "\",\"score\":" + std::to_string(r.score) +
          ",\"depth\":" + std::to_string(r.depth) + ",\"nodes\":" + std::to_string(r.nodes) +
          ",\"legal\":[" + legal_list + "]}";
    return out.c_str();
}

// Applies a legal move given in notation. Returns the new board string, or "" if the move is not legal.
EMSCRIPTEN_KEEPALIVE
const char* apply_move(const char* board, int side, const char* notation) {
    static std::string out;
    out.clear();
    Board b = eng::parse_board(board);
    std::vector<Move> all;
    legal(b, side, all);
    for (const Move& m : all) {
        if (eng::move_text(m) == notation) {
            out = eng::board_text(make_move(b, m));
            break;
        }
    }
    return out.c_str();
}
}
#endif

#ifndef DAMEO_NO_MAIN_ENGINE
int main(int argc, char** argv) {
    if (argc >= 5 && std::strcmp(argv[1], "best") == 0) {
        eng::Pos p;
        p.b = eng::parse_board(argv[2]);
        p.side = std::atoi(argv[3]);
        int ms = std::atoi(argv[4]);
        int maxd = argc >= 6 ? std::atoi(argv[5]) : 64;
        eng::init_zobrist();
        eng::Result r = eng::best_move(p, ms, maxd);
        std::printf("best=%s score=%d depth=%d nodes=%lld\n", r.move.c_str(), r.score, r.depth, r.nodes);
        return 0;
    }
    if (argc >= 4 && std::strcmp(argv[1], "selfplay") == 0) {
        eng::init_zobrist();
        return eng::selfplay(std::atoi(argv[2]), std::atoi(argv[3]));
    }
    std::printf("usage: dameo_engine best BOARD SIDE MS [MAXDEPTH] | selfplay GAMES MS\n");
    return 2;
}
#endif
