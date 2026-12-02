// Frisian draughts on an 8 x 8 board (32 dark squares), material search, no neural net.
//
// The rules follow frisian8/frisian_ref.py (the Python reference) with N = 8:
// men capture in all eight directions, kings fly, captures are mandatory and must
// take the greatest value, a king capture of equal value is preferred, and a king
// may make at most three quiet moves in a row while its side still has men.
// Captures are the sequences the reference generates; the move notation is
// "a-b" for a quiet move and "a x b x c" for a capture (landing squares only).
//
// Worker API (same shape as the 10x10 and 12x12 builds, see scan/wasm/api.cpp):
//   geometry()                  -> {"geo":[[file,rank],...]} for squares 1..32
//   analyze(moves, ms)          -> JSON: board, turn, over, result, legal, engine ...
//   analyze_nobook(moves, ms)   -> same (there is no opening book on 8 x 8)
//   analyze_fen(fen, moves, ms) -> same, from a Lidraughts-style FEN "W:W21,...:B1,..."
//   set_depth(d)                -> search depth limit (0 = time only)
//
// Native test build:  g++ -O2 -std=c++14 engine8.cpp -o engine8
//   engine8 perft DEPTH         perft from the start position
//   engine8 check FILE          positions written by frisian_ref.py "playouts"

#include <algorithm>
#include <cmath>
#include <random>
#include <chrono>
#include <cstdint>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <fstream>
#include <string>
#include <vector>

#ifdef __EMSCRIPTEN__
#include <emscripten/emscripten.h>
#else
#define EMSCRIPTEN_KEEPALIVE
#endif

namespace {

const int N = 8;
const int MAN_VALUE = 1000;   // capture rule values, as in frisian_ref.py
const int KING_VALUE = 1999;
const int CP_MAN = 100;       // evaluation in centipawns (the page shows score / 100 men)
const int CP_KING = 200;
const int CP_ADVANCE = 3;     // per row a man has advanced
const int MATE = 30000;
const int INF = 1000000;

enum : signed char { EMPTY = 0, WM = 1, WK = 2, BM = 3, BK = 4 };

inline int owner(int p) { return p == EMPTY ? -1 : (p <= WK ? 0 : 1); }   // 0 white, 1 black
inline bool is_king(int p) { return p == WK || p == BK; }
inline int value_of(int p) { return is_king(p) ? KING_VALUE : MAN_VALUE; }
inline bool inside(int r, int c) { return r >= 0 && r < N && c >= 0 && c < N && ((r + c) & 1); }

// all eight neighbour vectors; the first four are diagonal
const int STEP[8][2] = {{-1, -1}, {-1, 1}, {1, -1}, {1, 1}, {-2, 0}, {2, 0}, {0, -2}, {0, 2}};

struct Pos {
   signed char b[64];           // index r * 8 + c; only dark squares are used
   int side;                    // 0 white, 1 black
   int streak_sq[2];            // board index of the king making quiet moves, or -1
   int streak_n[2];             // its quiet moves in a row
   int halfmove;                // plies since the last capture or man move
};

struct Move {
   int from, to;                // board indices
   uint64_t taken;              // captured pieces (board index bits)
   int value;                   // capture value (0 for quiet moves)
   bool capture;
   int plen;
   int path[16];                // landing squares of a capture, in order
};

// standard numbering 1..32: row by row from the top, left to right over dark squares
inline int num_of(int idx) { int r = idx >> 3, c = idx & 7; return r * (N / 2) + c / 2 + 1; }
inline int idx_of(int num) {
   int r = (num - 1) / (N / 2);
   int c = 2 * ((num - 1) % (N / 2)) + (r % 2 == 0 ? 1 : 0);
   return r * 8 + c;
}

bool has_men(const Pos & p, int side) {
   for (int i = 0; i < 64; i++) {
      if (!inside(i >> 3, i & 7)) continue;
      int q = p.b[i];
      if (q != EMPTY && owner(q) == side && !is_king(q)) return true;
   }
   return false;
}

Pos start_position() {
   Pos p;
   std::memset(p.b, 0, sizeof(p.b));
   const int rows = N / 2 - 1;
   for (int r = 0; r < N; r++)
      for (int c = 0; c < N; c++) {
         if (!inside(r, c)) continue;
         if (r < rows) p.b[r * 8 + c] = BM;
         else if (r >= N - rows) p.b[r * 8 + c] = WM;
      }
   p.side = 0;
   p.streak_sq[0] = p.streak_sq[1] = -1;
   p.streak_n[0] = p.streak_n[1] = 0;
   p.halfmove = 0;
   return p;
}

// ---- move generation ------------------------------------------------------

struct CapCtx {
   int side;
   signed char w[64];           // board with the moving piece lifted
   std::vector<Move> * out;
};

void record(CapCtx & cx, int start, int at, uint64_t taken, int value, const int * path, int plen) {
   for (const Move & m : *cx.out)
      if (m.from == start && m.to == at && m.taken == taken) return;   // same move, another order
   Move m;
   m.from = start;
   m.to = at;
   m.taken = taken;
   m.value = value;
   m.capture = true;
   m.plen = plen;
   for (int i = 0; i < plen; i++) m.path[i] = path[i];
   cx.out->push_back(m);
}

void cap_rec(CapCtx & cx, int start, bool king, int at, uint64_t taken, int value, int ncap,
             const int * path, int plen) {
   bool found = false;
   int r0 = at >> 3, c0 = at & 7;
   int np[16];
   if (king) {
      for (int k = 0; k < 8; k++) {
         int dr = STEP[k][0], dc = STEP[k][1];
         int r = r0 + dr, c = c0 + dc;
         while (inside(r, c) && cx.w[r * 8 + c] == EMPTY) { r += dr; c += dc; }
         if (!inside(r, c)) continue;
         int over = r * 8 + c;
         if (owner(cx.w[over]) == cx.side || ((taken >> over) & 1)) continue;
         int v = value + value_of(cx.w[over]);
         int lr = r + dr, lc = c + dc;
         while (inside(lr, lc) && cx.w[lr * 8 + lc] == EMPTY) {
            found = true;
            int land = lr * 8 + lc;
            for (int i = 0; i < plen; i++) np[i] = path[i];
            np[plen] = land;
            cap_rec(cx, start, true, land, taken | (uint64_t(1) << over), v, ncap + 1, np, plen + 1);
            lr += dr; lc += dc;
         }
      }
   } else {
      for (int k = 0; k < 8; k++) {
         int dr = STEP[k][0], dc = STEP[k][1];
         int orr = r0 + dr, oc = c0 + dc, lr = r0 + 2 * dr, lc = c0 + 2 * dc;
         if (!inside(orr, oc) || !inside(lr, lc)) continue;
         int over = orr * 8 + oc, land = lr * 8 + lc;
         if (cx.w[over] == EMPTY || owner(cx.w[over]) == cx.side || ((taken >> over) & 1)) continue;
         if (cx.w[land] != EMPTY) continue;
         found = true;
         for (int i = 0; i < plen; i++) np[i] = path[i];
         np[plen] = land;
         cap_rec(cx, start, false, land, taken | (uint64_t(1) << over),
                 value + value_of(cx.w[over]), ncap + 1, np, plen + 1);
      }
   }
   if (!found && ncap > 0) record(cx, start, at, taken, value, path, plen);
}

void quiet_moves(const Pos & p, std::vector<Move> & out) {
   int side = p.side;
   for (int i = 0; i < 64; i++) {
      if (!inside(i >> 3, i & 7)) continue;
      int piece = p.b[i];
      if (piece == EMPTY || owner(piece) != side) continue;
      int r = i >> 3, c = i & 7;
      Move m;
      m.taken = 0;
      m.value = 0;
      m.capture = false;
      m.plen = 0;
      m.from = i;
      if (!is_king(piece)) {
         int fwd = (side == 0) ? -1 : 1;
         for (int dc = -1; dc <= 1; dc += 2) {
            int qr = r + fwd, qc = c + dc;
            if (!inside(qr, qc) || p.b[qr * 8 + qc] != EMPTY) continue;
            m.to = qr * 8 + qc;
            out.push_back(m);
         }
      } else {
         if (p.streak_sq[side] == i && p.streak_n[side] >= 3 && has_men(p, side)) continue;
         for (int k = 0; k < 4; k++) {
            int qr = r + STEP[k][0], qc = c + STEP[k][1];
            while (inside(qr, qc) && p.b[qr * 8 + qc] == EMPTY) {
               m.to = qr * 8 + qc;
               out.push_back(m);
               qr += STEP[k][0];
               qc += STEP[k][1];
            }
         }
      }
   }
}

// legal moves of the side to move: the maximal-value captures if there are any, else quiet moves
void legal_moves(const Pos & p, std::vector<Move> & out) {
   out.clear();
   std::vector<Move> caps;
   for (int i = 0; i < 64; i++) {
      if (!inside(i >> 3, i & 7)) continue;
      int piece = p.b[i];
      if (piece == EMPTY || owner(piece) != p.side) continue;
      CapCtx cx;
      cx.side = p.side;
      std::memcpy(cx.w, p.b, sizeof(cx.w));
      cx.w[i] = EMPTY;
      cx.out = &caps;
      int none[1];
      cap_rec(cx, i, is_king(piece), i, 0, 0, 0, none, 0);
   }
   if (!caps.empty()) {
      int best = 0;
      for (const Move & m : caps) best = std::max(best, m.value);
      bool king_best = false;
      for (const Move & m : caps)
         if (m.value == best && is_king(p.b[m.from])) king_best = true;
      for (const Move & m : caps)
         if (m.value == best && (!king_best || is_king(p.b[m.from]))) out.push_back(m);
      return;
   }
   quiet_moves(p, out);
}

// ---- making a move --------------------------------------------------------

Pos apply(const Pos & p, const Move & m) {
   Pos q = p;
   int side = p.side, opp = 1 - side;
   int piece = q.b[m.from];
   bool was_king = is_king(piece);
   q.b[m.from] = EMPTY;
   for (int i = 0; i < 64; i++)
      if ((m.taken >> i) & 1) q.b[i] = EMPTY;
   int row = m.to >> 3;
   if (!was_king && ((side == 0 && row == 0) || (side == 1 && row == N - 1)))
      piece = (side == 0) ? WK : BK;
   q.b[m.to] = (signed char)piece;
   q.side = opp;

   bool quiet = (m.taken == 0) && was_king;
   if (quiet && has_men(q, side)) {
      int n = (p.streak_sq[side] == m.from) ? p.streak_n[side] + 1 : 1;
      q.streak_sq[side] = m.to;
      q.streak_n[side] = n;
   } else {
      q.streak_sq[side] = -1;
      q.streak_n[side] = 0;
   }
   // the opponent's count survives our move while its king stands and it has men
   int st = p.streak_sq[opp];
   bool keep = st >= 0 && has_men(q, opp) && q.b[st] == (opp == 0 ? WK : BK);
   if (!keep) { q.streak_sq[opp] = -1; q.streak_n[opp] = 0; }

   q.halfmove = (m.taken != 0 || !was_king) ? 0 : p.halfmove + 1;
   return q;
}

// ---- notation -------------------------------------------------------------

std::string notation(const Move & m) {
   std::string s = std::to_string(num_of(m.from));
   if (!m.capture) return s + "-" + std::to_string(num_of(m.to));
   for (int i = 0; i < m.plen; i++) s += "x" + std::to_string(num_of(m.path[i]));
   return s;
}

// ---- neural evaluation (summed vectors, the 10x10 layout on 8 x 8) -----------
//
// Same architecture as the 10x10 and 12x12 nets (scan/src/nnet.hpp): four
// windows of 4 x 4 squares (8 dark squares, 3^8 states: empty, own man,
// opponent man), kings, men near promotion, material and the king-restriction
// counters. The vectors are summed, clipped to [0,1] and combined linearly.
// The net sees the board from the side to move (the board is turned for Black),
// and its output is in men for the side to move. File: "F8NET001" + 4 int32
// dims (H, windows, configurations, material size) + the float arrays below.
namespace nnet {

const int H = 32, NW = 4, CONF = 6561, KROWS = 64, MEN_MAX = 20, KING_CAP = 7;
const int MATS = (MEN_MAX + 1) * (KING_CAP + 1) * (MEN_MAX + 1) * (KING_CAP + 1);
const int WOLFS = 16, PROMOS = 16;

struct Net {
   float table[NW][CONF][H];
   float king[KROWS][H];        // own king 0..31 (view), opponent king 32..63
   float bias[H];
   float out[H];
   float mat[MATS];             // in men
   float wolf[WOLFS];           // in men
   float promo[PROMOS];         // in men
   float out_bias;
};

Net * G_Net = nullptr;
int WSQ[NW][8];                 // view dense squares of each window, increasing
int POW3[8];
bool G_Geo = false;

// view dense square d (0..31) -> row, column in view coordinates
inline void view_rc(int d, int & r, int & c) { r = d / 4; c = 2 * (d % 4) + (r % 2 == 0 ? 1 : 0); }

void init_geometry() {
   if (G_Geo) return;
   POW3[0] = 1;
   for (int k = 1; k < 8; k++) POW3[k] = POW3[k - 1] * 3;
   for (int w = 0; w < NW; w++) {
      int r0 = (w / 2) * 4, c0 = (w % 2) * 4, n = 0;
      for (int d = 0; d < 32; d++) {
         int r, c;
         view_rc(d, r, c);
         if (r >= r0 && r < r0 + 4 && c >= c0 && c < c0 + 4) WSQ[w][n++] = d;
      }
   }
   G_Geo = true;
}

struct Feat {
   int win[NW];
   int kings[24];
   int nk;
   int promo[16];
   int np;
   int mat;
   int wolf;
};

void extract(const Pos & p, Feat & f) {
   init_geometry();
   int t = p.side;
   signed char vb[32];
   for (int d = 0; d < 32; d++) {
      int r, c;
      view_rc(d, r, c);
      if (t == 1) { r = 7 - r; c = 7 - c; }
      vb[d] = p.b[r * 8 + c];
   }
   for (int w = 0; w < NW; w++) {
      int idx = 0;
      for (int k = 0; k < 8; k++) {
         int q = vb[WSQ[w][k]];
         int digit = 0;
         if (q == EMPTY) digit = 0;
         else if (owner(q) == t) digit = is_king(q) ? 0 : 1;
         else digit = is_king(q) ? 0 : 2;
         idx += digit * POW3[k];
      }
      f.win[w] = idx;
   }
   f.nk = 0;
   f.np = 0;
   int om = 0, ok = 0, pm = 0, pk = 0;
   for (int d = 0; d < 32; d++) {
      int q = vb[d];
      if (q == EMPTY) continue;
      int r, c;
      view_rc(d, r, c);
      bool own = owner(q) == t;
      if (is_king(q)) {
         if (own) { f.kings[f.nk++] = d; ok++; } else { f.kings[f.nk++] = 32 + d; pk++; }
      } else {
         if (own) {
            om++;
            if (r >= 1 && r <= 2) f.promo[f.np++] = (r - 1) * 4 + c / 2;
         } else {
            pm++;
            if (r >= 5 && r <= 6) f.promo[f.np++] = 8 + (r - 5) * 4 + c / 2;
         }
      }
   }
   om = std::min(om, MEN_MAX); pm = std::min(pm, MEN_MAX);
   ok = std::min(ok, KING_CAP); pk = std::min(pk, KING_CAP);
   f.mat = ((om * (KING_CAP + 1) + ok) * (MEN_MAX + 1) + pm) * (KING_CAP + 1) + pk;
   int oc = std::min(std::max(p.streak_n[t], 0), 3);
   int pc = std::min(std::max(p.streak_n[1 - t], 0), 3);
   f.wolf = oc * 4 + pc;
}

float forward(const Feat & f) {
   float s[H];
   for (int j = 0; j < H; j++) s[j] = G_Net->bias[j];
   for (int w = 0; w < NW; w++) {
      const float * row = G_Net->table[w][f.win[w]];
      for (int j = 0; j < H; j++) s[j] += row[j];
   }
   for (int i = 0; i < f.nk; i++) {
      const float * row = G_Net->king[f.kings[i]];
      for (int j = 0; j < H; j++) s[j] += row[j];
   }
   float y = G_Net->out_bias + G_Net->mat[f.mat] + G_Net->wolf[f.wolf];
   for (int i = 0; i < f.np; i++) y += G_Net->promo[f.promo[i]];
   for (int j = 0; j < H; j++) {
      float a = s[j] < 0.0f ? 0.0f : (s[j] > 1.0f ? 1.0f : s[j]);
      y += G_Net->out[j] * a;
   }
   return y;
}

bool load(const char * path) {
   FILE * f = std::fopen(path, "rb");
   if (!f) return false;
   char magic[8];
   int32_t dims[4];
   bool ok = std::fread(magic, 1, 8, f) == 8 && std::memcmp(magic, "F8NET001", 8) == 0
          && std::fread(dims, sizeof(int32_t), 4, f) == 4
          && dims[0] == H && dims[1] == NW && dims[2] == CONF && dims[3] == MATS;
   if (ok) {
      G_Net = new Net;
      ok = std::fread(G_Net, sizeof(Net), 1, f) == 1;
      if (!ok) { delete G_Net; G_Net = nullptr; }
   }
   std::fclose(f);
   return ok;
}

} // namespace nnet

// ---- evaluation and search ------------------------------------------------

int G_EvalMode = 0;          // 1 = neural net (when loaded), 0 = material
int evaluate_material(const Pos & p);

int evaluate(const Pos & p) {   // from the side to move, centipawns
   if (G_EvalMode == 1 && nnet::G_Net) {
      nnet::Feat f;
      nnet::extract(p, f);
      return int(std::lround(100.0 * nnet::forward(f)));
   }
   return evaluate_material(p);
}

int evaluate_material(const Pos & p) {
   int s = 0;
   for (int i = 0; i < 64; i++) {
      if (!inside(i >> 3, i & 7)) continue;
      int q = p.b[i];
      if (q == EMPTY) continue;
      int r = i >> 3;
      int sign = owner(q) == p.side ? 1 : -1;
      if (is_king(q)) {
         s += sign * CP_KING;
      } else {
         int adv = (owner(q) == 0) ? (N - 1 - r) : r;
         s += sign * (CP_MAN + CP_ADVANCE * adv);
      }
   }
   return s;
}

struct Searcher {
   long long nodes = 0;
   bool abort = false;
   std::chrono::steady_clock::time_point t0;
   double limit = 0;          // seconds; 0 = no time limit
   Move best;
   bool have_best = false;
   int best_score = 0;

   double elapsed() const {
      return std::chrono::duration<double>(std::chrono::steady_clock::now() - t0).count();
   }

   int search(const Pos & p, int depth, int alpha, int beta, int ply, int ext) {
      nodes++;
      if (limit > 0 && (nodes & 1023) == 0 && elapsed() > limit) abort = true;
      if (abort) return 0;
      std::vector<Move> mv;
      legal_moves(p, mv);
      if (mv.empty()) return -MATE + ply;          // no legal move: the side to move loses
      if (p.halfmove >= 100) return 0;             // draw: 100 plies without a capture or man move
      if (depth <= 0) {
         // captures are forced, so a capturing position is searched one more ply (bounded)
         if (!mv[0].capture || ext >= 8) return evaluate(p);
         depth = 1;
         ext++;
      }
      // quiet moves: promotions and advancing men first
      std::stable_sort(mv.begin(), mv.end(), [&](const Move & a, const Move & b) {
         if (a.capture != b.capture) return a.capture;
         if (a.capture) return a.value > b.value;
         int ra = (p.side == 0) ? (a.to >> 3) : 7 - (a.to >> 3);
         int rb = (p.side == 0) ? (b.to >> 3) : 7 - (b.to >> 3);
         return ra < rb;
      });
      int best = -INF;
      for (const Move & m : mv) {
         Pos c = apply(p, m);
         int s = -search(c, depth - 1, -beta, -alpha, ply + 1, ext);
         if (abort) return 0;
         if (s > best) {
            best = s;
            if (ply == 0) { this->best = m; have_best = true; best_score = s; }
         }
         if (best > alpha) alpha = best;
         if (alpha >= beta) break;
      }
      return best;
   }

   // iterative deepening; returns the last completed iteration
   int run(const Pos & root, int max_depth) {
      t0 = std::chrono::steady_clock::now();
      std::vector<Move> mv;
      legal_moves(root, mv);
      if (mv.empty()) return 0;
      if (mv.size() == 1) { best = mv[0]; have_best = true; best_score = 0; return 1; }
      int done = 0;
      for (int d = 1; d <= max_depth; d++) {
         Move keep = best;
         bool keep_have = have_best;
         int keep_score = best_score;
         have_best = false;
         abort = false;
         int s = search(root, d, -INF, INF, 0, 0);
         if (abort) {
            best = keep; have_best = keep_have; best_score = keep_score;
            break;
         }
         if (have_best) { best_score = s; done = d; }
         if (s >= MATE - 100 || s <= -MATE + 100) break;   // forced result found
         if (limit > 0 && elapsed() > limit * 0.5) break;   // a deeper pass would not finish
      }
      return done;
   }
};

int G_Depth = 0;             // search depth limit; 0 = time only

// ---- text output ----------------------------------------------------------

std::string board_string(const Pos & p) {
   std::string s;
   for (int n = 1; n <= 32; n++) {
      int q = p.b[idx_of(n)];
      char c = '.';
      switch (q) {
      case WM: c = 'w'; break;
      case WK: c = 'W'; break;
      case BM: c = 'b'; break;
      case BK: c = 'B'; break;
      default: break;
      }
      s += c;
   }
   return s;
}

std::string esc(const std::string & s) {
   std::string r;
   for (char c : s) { if (c == '"' || c == '\\') r += '\\'; r += c; }
   return r;
}

std::string G_Out;

const char * result_json(const std::string & s) {
   G_Out = s;
   return G_Out.c_str();
}

// Game result from the side to move, as the 10x10 build reports it: +1 white wins, -1 black wins, 0 draw.
std::string state_json(const Pos & p, int ms, bool allow_engine) {
   std::vector<Move> mv;
   legal_moves(p, mv);
   bool lost = mv.empty();
   bool draw = !lost && p.halfmove >= 100;
   bool over = lost || draw;
   std::string s = "{";
   s += "\"board\":\"" + board_string(p) + "\",";
   s += std::string("\"turn\":\"") + (p.side == 0 ? "w" : "b") + "\",";
   s += std::string("\"over\":") + (over ? "true" : "false") + ",";
   int result = draw ? 0 : (lost ? (p.side == 0 ? -1 : 1) : 0);
   s += "\"result\":" + (over ? std::to_string(result) : std::string("null")) + ",";
   s += "\"legal\":[";
   if (!over) {
      for (size_t i = 0; i < mv.size(); i++) {
         const Move & m = mv[i];
         if (i) s += ",";
         s += "{\"n\":\"" + esc(notation(m)) + "\"";
         s += ",\"from\":" + std::to_string(num_of(m.from));
         s += ",\"to\":" + std::to_string(num_of(m.to));
         s += ",\"caps\":[";
         bool first = true;
         for (int q = 0; q < 64; q++) {
            if (!((m.taken >> q) & 1)) continue;
            if (!first) s += ",";
            first = false;
            s += std::to_string(num_of(q));
         }
         s += "]}";
      }
   }
   s += "],";
   s += "\"engine\":null";
   if (!over && allow_engine && ms > 0 && !mv.empty()) {
      Searcher se;
      se.limit = ms / 1000.0;
      int maxd = G_Depth > 0 ? G_Depth : 60;
      int done = se.run(p, maxd);
      if (se.have_best) {
         std::string e = "{";
         e += "\"board\":\"" + board_string(p) + "\",";
         e += std::string("\"turn\":\"") + (p.side == 0 ? "w" : "b") + "\",";
         e += "\"over\":false,\"legal\":[],";
         e += "\"engine\":\"" + esc(notation(se.best)) + "\",";
         e += "\"score\":" + std::to_string(se.best_score) + ",";
         e += "\"depth\":" + std::to_string(done) + ",";
         e += "\"nodes\":" + std::to_string(se.nodes);
         e += "}";
         return e;
      }
   }
   s += "}";
   return s;
}

// play the notation tokens from p; returns an error text or "" on success
std::string play_tokens(Pos & p, const std::string & text) {
   size_t i = 0;
   while (i < text.size()) {
      while (i < text.size() && (text[i] == ' ' || text[i] == '\n' || text[i] == '\t')) i++;
      size_t j = i;
      while (j < text.size() && !(text[j] == ' ' || text[j] == '\n' || text[j] == '\t')) j++;
      if (j == i) break;
      std::string tok = text.substr(i, j - i);
      i = j;
      std::vector<Move> mv;
      legal_moves(p, mv);
      bool found = false;
      for (const Move & m : mv)
         if (notation(m) == tok) { p = apply(p, m); found = true; break; }
      if (!found) return "illegal move: " + tok;
   }
   return "";
}

// Lidraughts-style FEN: "W:W21,22,K30:B1,2:H0:F1". The first field is the side to move;
// fields starting with W or B list the pieces of that colour (K marks a king).
bool pos_from_fen(const std::string & fen, Pos & p) {
   std::vector<std::string> parts;
   std::string cur;
   for (size_t i = 0; i <= fen.size(); i++) {
      if (i == fen.size() || fen[i] == ':') { parts.push_back(cur); cur.clear(); }
      else cur += fen[i];
   }
   if (parts.empty() || (parts[0] != "W" && parts[0] != "B")) return false;
   p = Pos();
   std::memset(p.b, 0, sizeof(p.b));
   p.side = parts[0] == "W" ? 0 : 1;
   p.streak_sq[0] = p.streak_sq[1] = -1;
   p.streak_n[0] = p.streak_n[1] = 0;
   p.halfmove = 0;
   for (size_t k = 1; k < parts.size(); k++) {
      const std::string & f = parts[k];
      if (f.size() < 2 || (f[0] != 'W' && f[0] != 'B')) continue;
      int col = f[0] == 'W' ? WM : BM;
      std::string rest = f.substr(1);
      std::string tok;
      for (size_t i = 0; i <= rest.size(); i++) {
         if (i == rest.size() || rest[i] == ',') {
            if (!tok.empty()) {
               bool king = tok[0] == 'K';
               int n = std::atoi(tok.c_str() + (king ? 1 : 0));
               if (n < 1 || n > 32) return false;
               int idx = idx_of(n);
               p.b[idx] = (signed char)(king ? (col == WM ? WK : BK) : col);
            }
            tok.clear();
         } else {
            tok += rest[i];
         }
      }
   }
   return true;
}

} // namespace

extern "C" {

// load the net once: the browser build preloads it as /data/eval8.net (optional)
void init_once() {
   static bool done = false;
   if (done) return;
   done = true;
   if (nnet::load("/data/eval8.net")) G_EvalMode = 1;
}

EMSCRIPTEN_KEEPALIVE
const char * geometry() {
   init_once();
   std::string s = "{\"geo\":[";
   for (int n = 1; n <= 32; n++) {
      int idx = idx_of(n);
      if (n > 1) s += ",";
      s += "[" + std::to_string(idx & 7) + "," + std::to_string(idx >> 3) + "]";
   }
   s += "]}";
   return result_json(s);
}

EMSCRIPTEN_KEEPALIVE
void set_depth(int depth) {
   G_Depth = (depth > 0 && depth <= 60) ? depth : 0;
}

EMSCRIPTEN_KEEPALIVE
const char * analyze_fen(const char * fen, const char * moves_text, int ms) {
   init_once();
   Pos p;
   if (!pos_from_fen(fen ? fen : "", p)) return result_json("{\"error\":\"bad FEN\"}");
   std::string err = play_tokens(p, moves_text ? moves_text : "");
   if (!err.empty()) return result_json("{\"error\":\"" + esc(err) + "\"}");
   return result_json(state_json(p, ms, true));
}

EMSCRIPTEN_KEEPALIVE
const char * analyze(const char * moves_text, int ms) {
   init_once();
   Pos p = start_position();
   std::string err = play_tokens(p, moves_text ? moves_text : "");
   if (!err.empty()) return result_json("{\"error\":\"" + esc(err) + "\"}");
   return result_json(state_json(p, ms, true));
}

EMSCRIPTEN_KEEPALIVE
const char * analyze_nobook(const char * moves_text, int ms) {
   return analyze(moves_text, ms);
}

} // extern "C"

#ifndef __EMSCRIPTEN__
// ---- native test driver ---------------------------------------------------

namespace {

uint64_t perft(const Pos & p, int depth) {
   if (depth == 0) return 1;
   std::vector<Move> mv;
   legal_moves(p, mv);
   if (depth == 1) return mv.size();
   uint64_t n = 0;
   for (const Move & m : mv) n += perft(apply(p, m), depth - 1);
   return n;
}

std::string canonical(const Move & m) {
   std::string s = std::to_string(num_of(m.from)) + ">" + std::to_string(num_of(m.to));
   if (m.taken) {
      std::vector<int> v;
      for (int q = 0; q < 64; q++)
         if ((m.taken >> q) & 1) v.push_back(num_of(q));
      std::sort(v.begin(), v.end());
      s += "(";
      for (size_t i = 0; i < v.size(); i++) s += (i ? "," : "") + std::to_string(v[i]);
      s += ")";
   }
   return s;
}

// one line of frisian_ref.py's position_line output
bool parse_line(const std::string & line, Pos & p, std::vector<std::string> & expect) {
   std::vector<std::string> f;
   std::string cur;
   for (char c : line) {
      if (c == '\t') { f.push_back(cur); cur.clear(); } else cur += c;
   }
   f.push_back(cur);
   std::memset(p.b, 0, sizeof(p.b));
   p.halfmove = 0;
   p.side = 0;
   p.streak_sq[0] = p.streak_sq[1] = -1;
   p.streak_n[0] = p.streak_n[1] = 0;
   expect.clear();
   std::string sidev, pieces, moves;
   for (const std::string & x : f) {
      if (x.rfind("side=", 0) == 0) sidev = x.substr(5);
      else if (x.rfind("streak_w=", 0) == 0 || x.rfind("streak_b=", 0) == 0) {
         int sd = x[7] == 'w' ? 0 : 1;
         std::string v = x.substr(9);
         if (v != "-") {
            size_t comma = v.find(',');
            int n = std::atoi(v.substr(0, comma).c_str());
            p.streak_sq[sd] = idx_of(n);
            p.streak_n[sd] = std::atoi(v.substr(comma + 1).c_str());
         }
      } else if (x.rfind("pieces=", 0) == 0) pieces = x.substr(7);
      else if (x.rfind("moves=", 0) == 0) moves = x.substr(6);
   }
   p.side = sidev == "b" ? 1 : 0;
   std::string tok;
   for (size_t i = 0; i <= pieces.size(); i++) {
      if (i == pieces.size() || pieces[i] == ',') {
         if (tok.size() >= 3) {
            int col = tok[0] == 'w' ? 0 : 1;
            bool king = tok[1] == 'k';
            int n = std::atoi(tok.c_str() + 2);
            p.b[idx_of(n)] = (signed char)(col == 0 ? (king ? WK : WM) : (king ? BK : BM));
         }
         tok.clear();
      } else tok += pieces[i];
   }
   tok.clear();
   for (size_t i = 0; i <= moves.size(); i++) {
      if (i == moves.size() || moves[i] == ';') { if (!tok.empty()) expect.push_back(tok); tok.clear(); }
      else tok += moves[i];
   }
   return true;
}

} // namespace

int main(int argc, char ** argv) {
   if (argc >= 3 && std::strcmp(argv[1], "perft") == 0) {
      int depth = std::atoi(argv[2]);
      Pos p = start_position();
      for (int d = 1; d <= depth; d++) std::printf("N=8 depth %d  nodes %llu\n", d, (unsigned long long)perft(p, d));
      return 0;
   }
   if (argc >= 3 && std::strcmp(argv[1], "check") == 0) {
      std::ifstream in(argv[2]);
      std::string line;
      long positions = 0, mismatches = 0;
      while (std::getline(in, line)) {
         if (line.empty()) continue;
         Pos p;
         std::vector<std::string> expect;
         parse_line(line, p, expect);
         std::vector<Move> mv;
         legal_moves(p, mv);
         std::vector<std::string> got;
         for (const Move & m : mv) got.push_back(canonical(m));
         std::sort(got.begin(), got.end());
         std::sort(expect.begin(), expect.end());
         positions++;
         std::vector<std::string> notes;
         for (const Move & m : mv) notes.push_back(notation(m));
         std::sort(notes.begin(), notes.end());
         bool unique = std::adjacent_find(notes.begin(), notes.end()) == notes.end();
         if (!unique) { if (mismatches < 5) std::printf("duplicate notation: %s\n", line.c_str()); mismatches++; }
         if (got != expect) {
            if (mismatches < 5) std::printf("mismatch: %s\n", line.c_str());
            mismatches++;
         }
      }
      std::printf("%ld positions, %ld mismatches\n", positions, mismatches);
      return mismatches ? 1 : 0;
   }
   if (argc >= 4 && std::strcmp(argv[1], "selfplay") == 0) {
      // engine against itself from the start position: games, ms per move
      int games = std::atoi(argv[2]), ms = std::atoi(argv[3]);
      int white = 0, black = 0, draws = 0, plies_total = 0;
      for (int g = 0; g < games; g++) {
         Pos p = start_position();
         int plies = 0;
         for (;;) {
            std::vector<Move> mv;
            legal_moves(p, mv);
            if (mv.empty()) { if (p.side == 0) black++; else white++; break; }
            if (p.halfmove >= 100) { draws++; break; }
            if (plies >= 400) { draws++; break; }
            Searcher se;
            se.limit = ms / 1000.0;
            se.run(p, G_Depth > 0 ? G_Depth : 60);
            if (!se.have_best) { std::printf("no move\n"); return 1; }
            bool legal = false;
            for (const Move & m : mv) if (m.from == se.best.from && m.to == se.best.to && m.taken == se.best.taken) legal = true;
            if (!legal) { std::printf("illegal engine move\n"); return 1; }
            p = apply(p, se.best);
            plies++;
         }
         plies_total += plies;
      }
      std::printf("games %d white %d black %d draws %d avg plies %.1f\n", games, white, black, draws, double(plies_total) / games);
      return 0;
   }
   if (argc >= 4 && std::strcmp(argv[1], "datagen") == 0) {
      // datagen GAMES DEPTH SEED OUT [NET]: self-play; one line per position:
      // board side wolf_w wolf_b score_cp result (result for the side to move)
      int games = std::atoi(argv[2]), depth = std::atoi(argv[3]);
      unsigned seed = argc > 4 ? unsigned(std::atoi(argv[4])) : 1u;
      const char * out_name = argc > 5 ? argv[5] : "data.txt";
      if (argc > 6 && !nnet::load(argv[6])) { std::printf("cannot load %s\n", argv[6]); return 1; }
      G_EvalMode = nnet::G_Net ? 1 : 0;
      std::mt19937 rng(seed);
      FILE * out = std::fopen(out_name, "w");
      long written = 0;
      for (int g = 0; g < games; g++) {
         Pos p = start_position();
         std::vector<std::string> lines;
         std::vector<int> sides;
         int plies = 0;
         int winner = -2;   // -1 white wins, 1 black wins, 0 draw
         for (;;) {
            std::vector<Move> mv;
            legal_moves(p, mv);
            if (mv.empty()) { winner = p.side == 0 ? 1 : -1; break; }
            if (p.halfmove >= 100 || plies >= 300) { winner = 0; break; }
            if (plies < 6) {
               // random opening for variety
               const Move & m = mv[rng() % mv.size()];
               p = apply(p, m);
               plies++;
               continue;
            }
            Searcher se;
            se.run(p, depth);
            if (!se.have_best) { winner = 0; break; }
            if (std::abs(se.best_score) < MATE - 1000) {
               std::string line;
               for (int i = 0; i < 64; i++) {
                  if (!inside(i >> 3, i & 7)) continue;
                  int q = p.b[i];
                  line += q == WM ? 'w' : q == WK ? 'W' : q == BM ? 'b' : q == BK ? 'B' : '.';
               }
               char buf[160];
               std::snprintf(buf, sizeof buf, " %d %d %d %d", p.side, p.streak_n[0], p.streak_n[1], se.best_score);
               lines.push_back(line + buf);
               sides.push_back(p.side);
            }
            p = apply(p, se.best);
            plies++;
         }
         for (size_t i = 0; i < lines.size(); i++) {
            int res = winner == 0 ? 0 : (winner == 1 ? (sides[i] == 1 ? 1 : -1) : (sides[i] == 0 ? 1 : -1));
            std::fprintf(out, "%s %d\n", lines[i].c_str(), res);
            written++;
         }
      }
      std::fclose(out);
      std::printf("wrote %ld positions from %d games\n", written, games);
      return 0;
   }
   if (argc >= 5 && std::strcmp(argv[1], "match") == 0) {
      // match GAMES DEPTH NET: the net against the material evaluation at equal depth,
      // colours swapped, random 6-ply openings. Prints the net's score.
      int games = std::atoi(argv[2]), depth = std::atoi(argv[3]);
      if (!nnet::load(argv[4])) { std::printf("cannot load %s\n", argv[4]); return 1; }
      int wins = 0, draws = 0, losses = 0;
      for (int g = 0; g < games; g++) {
         std::mt19937 rng(1000 + g);
         Pos p = start_position();
         for (int i = 0; i < 6; i++) {
            std::vector<Move> mv;
            legal_moves(p, mv);
            if (mv.empty()) break;
            p = apply(p, mv[rng() % mv.size()]);
         }
         int net_side = g % 2;   // net plays White in even games, Black in odd games
         int winner = -2;        // -1 white, 1 black, 0 draw
         int plies = 0;
         for (;;) {
            std::vector<Move> mv;
            legal_moves(p, mv);
            if (mv.empty()) { winner = p.side == 0 ? 1 : -1; break; }
            if (p.halfmove >= 100 || plies >= 300) { winner = 0; break; }
            G_EvalMode = (p.side == net_side) ? 1 : 0;
            Searcher se;
            se.run(p, depth);
            if (!se.have_best) { winner = 0; break; }
            p = apply(p, se.best);
            plies++;
         }
         int net_result = winner == 0 ? 0 : (winner == 1 ? (net_side == 1 ? 1 : -1) : (net_side == 0 ? 1 : -1));
         if (net_result > 0) wins++; else if (net_result < 0) losses++; else draws++;
      }
      std::printf("depth %d: net %d wins, %d draws, %d losses over %d games: %.1f%%\n",
                  depth, wins, draws, losses, games, 100.0 * (wins + 0.5 * draws) / games);
      return 0;
   }
   if (argc >= 4 && std::strcmp(argv[1], "netval") == 0) {
      // netval NET FILE: static net score in centipawns for each datagen line (cross-check)
      if (!nnet::load(argv[2])) { std::printf("cannot load %s\n", argv[2]); return 1; }
      std::ifstream in(argv[3]);
      std::string line;
      while (std::getline(in, line)) {
         std::vector<std::string> f;
         std::string cur;
         for (char ch : line) { if (ch == ' ') { f.push_back(cur); cur.clear(); } else cur += ch; }
         f.push_back(cur);
         if (f.size() < 5) continue;
         Pos p;
         std::memset(p.b, 0, sizeof(p.b));
         for (int n = 1; n <= 32; n++) {
            char ch = f[0][n - 1];
            int idx = idx_of(n);
            if (ch == 'w') p.b[idx] = WM; else if (ch == 'W') p.b[idx] = WK;
            else if (ch == 'b') p.b[idx] = BM; else if (ch == 'B') p.b[idx] = BK;
         }
         p.side = std::atoi(f[1].c_str());
         p.streak_sq[0] = p.streak_sq[1] = -1;
         p.streak_n[0] = std::atoi(f[2].c_str());
         p.streak_n[1] = std::atoi(f[3].c_str());
         p.halfmove = 0;
         nnet::Feat ft;
         nnet::extract(p, ft);
         std::printf("%d\n", int(std::lround(100.0 * nnet::forward(ft))));
      }
      return 0;
   }
   std::printf("usage: engine8 perft DEPTH | check FILE | selfplay GAMES MS\n");
   return 2;
}
#endif
