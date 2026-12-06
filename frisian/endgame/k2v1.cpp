// Exact retrograde solve of 2 kings vs 1 king (and 1 king vs 1 king) in
// Frisian draughts on an N x N board (N = 10 or 12), kings only.
//
// Rules used (Official Rules for Frisian Draughts 2011, and frisian12/frisian_ref.py
// in A9E4FF/FrisianDraughts12):
//   * dark squares are (r + c) odd; numbered 1..N*N/2 row by row from the top
//   * a king moves any distance along the four diagonals (flying)
//   * a king captures in eight directions: the four diagonals (step (+-1,+-1)) and
//     the four orthogonals, whose "next square" is the next dark square in the same
//     row or column (step (+-2,0), (0,+-2)); it flies over empty squares, jumps one
//     enemy piece and lands on any empty square beyond it
//   * captured pieces stay on the board until the sequence ends (they block and
//     cannot be jumped twice); capturing is mandatory and must be maximal in value,
//     so the lone king must take both kings when it can
//   * the three-move king restriction does not apply (kings only)
//   * a side that cannot move loses
// The 7-move rule for 2 kings vs 1 (Art. 18) is NOT built into the search: the
// solver computes exact distances (plies) and the rule is applied afterwards.
//
// Usage: k2v1 N [dump_file]
#include <cstdio>
#include <cstdlib>
#include <cstdint>
#include <vector>
#include <algorithm>
#include <map>
#include <set>

static int N, S;               // board size, number of dark squares
static int sqr[200], sqc[200]; // square -> row, col
static int idx[16][16];        // (r,c) -> square or -1

static const int DR[8] = {-1, -1, 1, 1, -2, 2, 0, 0};
static const int DC[8] = {-1, 1, -1, 1, 0, 0, -2, 2};

static int step(int s, int d) {
   int r = sqr[s] + DR[d], c = sqc[s] + DC[d];
   if (r < 0 || r >= N || c < 0 || c >= N) return -1;
   return idx[r][c];
}

// state numbering
//   2v1: w1 < w2 white kings, b black king, stm
//   1v1: w white king, b black king, stm
// stm 0 = white (two kings), 1 = black (lone king)
static int64_t n21, n11;
static int64_t id21(int a, int b, int k, int stm) { if (a > b) std::swap(a, b); return ((int64_t(a) * S + b) * S + k) * 2 + stm; }
static int64_t id11(int w, int k, int stm) { return n21 + (int64_t(w) * S + k) * 2 + stm; }
static const int64_t TERM_LOSS = -1; // successor in which the side to move has lost (no pieces)

struct Node {
   bool valid = false;
   bool capture = false;          // side to move has a capture
   std::vector<int64_t> succ;     // successors (TERM_LOSS = opponent has no pieces left)
};
static std::vector<Node> G;

// occupancy helper
static bool occ(int s, const int *pc, int np) { for (int i = 0; i < np; i++) if (pc[i] == s) return true; return false; }

// all captures of one enemy piece by a king on `from`; `blk` = occupied squares (incl. own pieces),
// returns list of (captured square, landing square)
static void king_caps(int from, const int *blk, int nb, const int *enemy, int ne, std::vector<std::pair<int, int>> &out) {
   for (int d = 0; d < 8; d++) {
      int s = step(from, d);
      while (s >= 0 && !occ(s, blk, nb)) s = step(s, d);
      if (s < 0 || !occ(s, enemy, ne)) continue;
      int over = s;
      int l = step(over, d);
      while (l >= 0 && !occ(l, blk, nb)) { out.push_back({over, l}); l = step(l, d); }
   }
}

static void king_quiet(int from, const int *blk, int nb, std::vector<int> &out) {
   for (int d = 0; d < 4; d++) {
      int s = step(from, d);
      while (s >= 0 && !occ(s, blk, nb)) { out.push_back(s); s = step(s, d); }
   }
}

static void build() {
   n21 = int64_t(S) * S * S * 2;
   n11 = int64_t(S) * S * 2;
   G.assign(n21 + n11, Node());
   std::vector<std::pair<int, int>> caps;
   std::vector<int> q;
   // 1v1
   for (int w = 0; w < S; w++) for (int k = 0; k < S; k++) {
      if (w == k) continue;
      for (int stm = 0; stm < 2; stm++) {
         Node &n = G[id11(w, k, stm)];
         n.valid = true;
         int me = stm == 0 ? w : k, op = stm == 0 ? k : w;
         int blk[2] = {w, k};
         caps.clear();
         king_caps(me, blk, 2, &op, 1, caps);
         if (!caps.empty()) { n.capture = true; n.succ.push_back(TERM_LOSS); continue; }
         q.clear();
         king_quiet(me, blk, 2, q);
         for (int t : q) n.succ.push_back(stm == 0 ? id11(t, k, 1) : id11(w, t, 0));
      }
   }
   // 2v1
   for (int a = 0; a < S; a++) for (int b = a + 1; b < S; b++) for (int k = 0; k < S; k++) {
      if (k == a || k == b) continue;
      int blk[3] = {a, b, k};
      int wk[2] = {a, b};
      // white to move
      {
         Node &n = G[id21(a, b, k, 0)];
         n.valid = true;
         caps.clear();
         king_caps(a, blk, 3, &k, 1, caps);
         king_caps(b, blk, 3, &k, 1, caps);
         if (!caps.empty()) { n.capture = true; n.succ.push_back(TERM_LOSS); }
         else {
            q.clear(); king_quiet(a, blk, 3, q);
            for (int t : q) n.succ.push_back(id21(t, b, k, 1));
            q.clear(); king_quiet(b, blk, 3, q);
            for (int t : q) n.succ.push_back(id21(a, t, k, 1));
         }
      }
      // black to move
      {
         Node &n = G[id21(a, b, k, 1)];
         n.valid = true;
         caps.clear();
         king_caps(k, blk, 3, wk, 2, caps);
         if (!caps.empty()) {
            n.capture = true;
            // can any first capture be continued over the other king?
            bool dbl = false;
            std::vector<std::pair<int, int>> c2;
            for (auto &c : caps) {
               int other = c.first == a ? b : a;
               int blk2[3] = {c.first, other, c.second}; // captured piece still blocks; start square is now empty
               c2.clear();
               king_caps(c.second, blk2, 3, &other, 1, c2);
               if (!c2.empty()) { dbl = true; break; }
            }
            if (dbl) n.succ.push_back(TERM_LOSS);
            else {
               std::set<int64_t> seen;
               for (auto &c : caps) {
                  int other = c.first == a ? b : a;
                  int64_t s = id11(other, c.second, 0);
                  if (seen.insert(s).second) n.succ.push_back(s);
               }
            }
         } else {
            q.clear(); king_quiet(k, blk, 3, q);
            for (int t : q) n.succ.push_back(id21(a, b, t, 0));
         }
      }
   }
}

// value: 0 = draw/unknown, +d = side to move wins in d plies, -d = loses in d plies (d >= 1);
// a position with no moves is lost in 0 plies: stored as LOSS0
static std::vector<int16_t> V;
static const int16_t LOSS0 = -30000;

static int16_t val(int64_t s) { return s == TERM_LOSS ? LOSS0 : V[s]; }
static int dist(int16_t v) { return v == LOSS0 ? 0 : std::abs(v); }

static void solve() {
   int64_t T = G.size();
   V.assign(T, 0);
   for (int64_t s = 0; s < T; s++) if (G[s].valid && G[s].succ.empty()) V[s] = LOSS0;
   for (int d = 1;; d++) {
      std::vector<int64_t> setw, setl;
      for (int64_t s = 0; s < T; s++) {
         if (!G[s].valid || V[s] != 0) continue;
         bool win = false, all_lost_for_me = true, hit = false;
         for (int64_t t : G[s].succ) {
            int16_t v = val(t);
            if (v < 0 && dist(v) == d - 1) win = true;
            if (v <= 0) all_lost_for_me = false; // opponent not (yet) winning there
            else if (v == d - 1) hit = true;
         }
         if (win) setw.push_back(s);
         else if (all_lost_for_me && hit) setl.push_back(s);
      }
      if (setw.empty() && setl.empty()) {
         // stop only when two consecutive levels are empty-safe: a level can only be
         // empty if no position depends on it, so we are done
         break;
      }
      for (auto s : setw) V[s] = d;
      for (auto s : setl) V[s] = -d;
   }
}

// quiet = neither side has a capture (B's definition)
static bool strict_quiet(int a, int b, int k) { return !G[id21(a, b, k, 0)].capture && !G[id21(a, b, k, 1)].capture; }

static int sqnum(int s) { return s + 1; }

// the 4 symmetries of the board that keep dark squares dark: identity, 180 rotation,
// main-diagonal reflection, anti-diagonal reflection
static int sym(int s, int g) {
   int r = sqr[s], c = sqc[s], rr = r, cc = c;
   switch (g) {
      case 0: break;
      case 1: rr = N - 1 - r; cc = N - 1 - c; break;
      case 2: rr = c; cc = r; break;
      case 3: rr = N - 1 - c; cc = N - 1 - r; break;
   }
   return idx[rr][cc];
}

int main(int argc, char **argv) {
   N = argc > 1 ? atoi(argv[1]) : 12;
   S = N * N / 2;
   for (int r = 0; r < 16; r++) for (int c = 0; c < 16; c++) idx[r][c] = -1;
   int n = 0;
   for (int r = 0; r < N; r++) for (int c = 0; c < N; c++) if ((r + c) % 2 == 1) { sqr[n] = r; sqc[n] = c; idx[r][c] = n; n++; }
   // symmetry sanity
   for (int g = 0; g < 4; g++) for (int s = 0; s < S; s++) if (sym(s, g) < 0) { printf("bad sym\n"); return 1; }

   build();
   if (getenv("K2V1_DUMP")) { // successor dump for checking against frisian_ref.py
      FILE *d = fopen(getenv("K2V1_DUMP"), "w");
      auto dec = [&](int64_t t, char *buf) {
         if (t == TERM_LOSS) { sprintf(buf, "T"); return; }
         if (t < n21) { int stm = t % 2; t /= 2; int k = t % S; t /= S; int b = t % S; int a = t / S; sprintf(buf, "%d,%d/%d/%c", a + 1, b + 1, k + 1, stm ? 'b' : 'w'); }
         else { t -= n21; int stm = t % 2; t /= 2; int k = t % S; int w = t / S; sprintf(buf, "%d/%d/%c", w + 1, k + 1, stm ? 'b' : 'w'); }
      };
      char buf[64];
      for (int64_t s = 0; s < (int64_t)G.size(); s++) {
         if (!G[s].valid) continue;
         dec(s, buf); fprintf(d, "%s :", buf);
         for (auto t : G[s].succ) { dec(t, buf); fprintf(d, " %s", buf); }
         fprintf(d, "\n");
      }
      fclose(d);
   }
   solve();

   // independent check of the result: every value must satisfy the minimax equations
   {
      int64_t bad = 0;
      for (int64_t s = 0; s < (int64_t)G.size(); s++) {
         if (!G[s].valid) continue;
         int bestwin = 1 << 30, worst = -1; bool anydraw = false, anyloss = false;
         for (auto t : G[s].succ) {
            int16_t v = val(t);
            if (v < 0) { anyloss = true; bestwin = std::min(bestwin, dist(v) + 1); }
            else if (v == 0) anydraw = true;
            else worst = std::max(worst, (int)v + 1);
         }
         int16_t want = anyloss ? bestwin : anydraw ? 0 : G[s].succ.empty() ? LOSS0 : -worst;
         if (want != V[s]) bad++;
      }
      printf("consistency check: %lld bad states\n", (long long)bad);
   }

   // principal variation: K2V1_PV="a,b,k,w|b" (square numbers)
   if (getenv("K2V1_PV")) {
      int a, b, k; char c;
      if (sscanf(getenv("K2V1_PV"), "%d,%d,%d,%c", &a, &b, &k, &c) == 4) {
         int64_t s = id21(a - 1, b - 1, k - 1, c == 'b');
         printf("PV from W:K%d,K%d B:K%d %c to move, value %d\n", a, b, k, c, V[s]);
         for (int ply = 0; ply < 80 && s != TERM_LOSS; ply++) {
            int16_t v = V[s];
            if (v == 0 || G[s].succ.empty()) break;
            int64_t best = -2; int bd = v > 0 ? 1 << 30 : -1;
            for (auto t : G[s].succ) {
               int16_t w = val(t);
               if (v > 0 && w < 0 && dist(w) < bd) { bd = dist(w); best = t; }
               if (v < 0 && w > bd) { bd = w; best = t; }
            }
            s = best;
            if (s == TERM_LOSS) { printf("  capture, game over\n"); break; }
            if (s < n21) { int64_t t = s; int stm = t % 2; t /= 2; int kk = t % S; t /= S; int bb = t % S; int aa = t / S;
               printf("  %2d. W:K%d,K%d B:K%d  (%c to move)\n", ply + 1, aa + 1, bb + 1, kk + 1, stm ? 'b' : 'w'); }
            else { printf("  %2d. 1v1 state\n", ply + 1); break; }
         }
      }
   }

   // value export for the HTML page: int8 per state, same order as the state numbering
   // (2v1 block then 1v1 block); 0 draw or invalid, +d win in d plies, -d loss in d plies, -127 no moves
   if (getenv("K2V1_EXPORT")) {
      FILE *e = fopen(getenv("K2V1_EXPORT"), "wb");
      for (int64_t s = 0; s < (int64_t)G.size(); s++) {
         int8_t b = V[s] == LOSS0 ? -127 : (int8_t)V[s];
         fputc((unsigned char)b, e);
      }
      fclose(e);
   }

   // 1v1 summary
   {
      int64_t cnt[2][3] = {};
      int maxw = 0;
      for (int w = 0; w < S; w++) for (int k = 0; k < S; k++) for (int stm = 0; stm < 2; stm++) {
         int64_t s = id11(w, k, stm);
         if (!G[s].valid) continue;
         int16_t v = V[s];
         cnt[stm][v > 0 ? 0 : v == 0 ? 1 : 2]++;
         if (v > 0) maxw = std::max(maxw, (int)v);
      }
      printf("N=%d  1v1: stm wins/draws/losses  white-to-move %lld/%lld/%lld  black-to-move %lld/%lld/%lld  longest win %d plies\n", N,
             (long long)cnt[0][0], (long long)cnt[0][1], (long long)cnt[0][2], (long long)cnt[1][0], (long long)cnt[1][1], (long long)cnt[1][2], maxw);
   }

   // 2v1 summary, for all positions and for quiet ones (no capture for the side to move)
   for (int stm = 0; stm < 2; stm++) {
      for (int quiet = 0; quiet < 2; quiet++) {
         int64_t tot = 0, ww = 0, dr = 0, bw = 0;
         std::map<int, int64_t> hist; // distance (plies) of white wins
         for (int a = 0; a < S; a++) for (int b = a + 1; b < S; b++) for (int k = 0; k < S; k++) {
            int64_t s = id21(a, b, k, stm);
            if (!G[s].valid) continue;
            if (quiet && !strict_quiet(a, b, k)) continue;
            tot++;
            int16_t v = V[s];
            int whitev = stm == 0 ? v : (v == LOSS0 ? 1 : -v); // >0 white wins
            if (v == 0) dr++;
            else if ((stm == 0 && v > 0) || (stm == 1 && v < 0)) { ww++; hist[dist(v)]++; }
            else bw++;
            (void)whitev;
         }
         printf("\nN=%d 2v1 %s to move, %s: %lld positions: white wins %lld, draws %lld, black wins %lld\n", N,
                stm == 0 ? "white(2 kings)" : "black(1 king)", quiet ? "quiet (no capture for either side)" : "all", (long long)tot, (long long)ww, (long long)dr, (long long)bw);
         int64_t cum = 0;
         int lim = stm == 0 ? 13 : 14; // 7 moves of the two-king side
         int64_t within = 0;
         printf("  white win length (plies): ");
         for (auto &h : hist) { printf("%d:%lld ", h.first, (long long)h.second); cum += h.second; if (h.first <= lim) within = cum; }
         printf("\n  longest win %d plies; wins within 7 moves of the 2-king side (<= %d plies): %lld = %.4f%% of %s positions\n",
                hist.empty() ? 0 : hist.rbegin()->first, lim, (long long)within, 100.0 * within / tot, quiet ? "quiet" : "all");
      }
   }

   // examples: drawn quiet positions, longest wins, by symmetry class
   FILE *f = argc > 2 ? fopen(argv[2], "w") : nullptr;
   if (f) {
      for (int stm = 0; stm < 2; stm++) {
         std::set<std::vector<int>> seen;
         int maxd = 0;
         for (int a = 0; a < S; a++) for (int b = a + 1; b < S; b++) for (int k = 0; k < S; k++) {
            int64_t s = id21(a, b, k, stm);
            if (!G[s].valid || !strict_quiet(a, b, k)) continue;
            if (V[s] != 0) maxd = std::max(maxd, dist(V[s]));
         }
         fprintf(f, "# %s to move: quiet drawn positions (one per symmetry class), then longest wins (%d plies)\n", stm == 0 ? "White(2 kings)" : "Black(1 king)", maxd);
         for (int pass = 0; pass < 2; pass++) {
            for (int a = 0; a < S; a++) for (int b = a + 1; b < S; b++) for (int k = 0; k < S; k++) {
               int64_t s = id21(a, b, k, stm);
               if (!G[s].valid || !strict_quiet(a, b, k)) continue;
               bool want = pass == 0 ? V[s] == 0 : (V[s] != 0 && dist(V[s]) == maxd);
               if (!want) continue;
               std::vector<int> key;
               for (int g = 0; g < 4; g++) {
                  int x = sym(a, g), y = sym(b, g), z = sym(k, g);
                  std::vector<int> kk = {std::min(x, y), std::max(x, y), z};
                  if (key.empty() || kk < key) key = kk;
               }
               if (!seen.insert(key).second) continue;
               fprintf(f, "%s W:K%d,K%d B:K%d  %s\n", pass == 0 ? "draw" : "long", sqnum(a), sqnum(b), sqnum(k),
                       V[s] == 0 ? "draw" : (V[s] > 0 ? "win" : "loss"));
            }
         }
      }
      fclose(f);
   }
   return 0;
}
