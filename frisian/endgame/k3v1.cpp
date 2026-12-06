// Exact solve of 3 kings vs 1 king in Frisian draughts on an N x N board (N = 10..16), kings only.
// Same rules as k2v1.cpp. Moves are generated on the fly (no stored graph); positions where the
// lone king captures leave the table and are looked up in the 2v1 / 1v1 table written by
// `K2V1_EXPORT=v.bin k2v1 N`.
//
// Usage: k3v1 N v2v1.bin [examples.txt]
//   env K3V1_DUMP=file K3V1_SAMPLE=n : write successor lists of n random states for check_k2v1.py
//   env K3V1_PV="a,b,c,k,w|b"        : print a best line
#include <cstdio>
#include <cstdlib>
#include <cstdint>
#include <cstring>
#include <vector>
#include <algorithm>
#include <map>
#include <set>
#include <random>

static int N, S;
static int sqr[256], sqc[256], idx[16][16];
static const int DR[8] = {-1, -1, 1, 1, -2, 2, 0, 0};
static const int DC[8] = {-1, 1, -1, 1, 0, 0, -2, 2};
static int nb[256][8]; // neighbour in direction d or -1

static int64_t n21;                 // size of the 2v1 block in the export
static std::vector<int8_t> EXT;     // 2v1 + 1v1 values (side-to-move view), -127 = no moves
static int64_t id21(int a, int b, int k, int stm) { if (a > b) std::swap(a, b); return ((int64_t(a) * S + b) * S + k) * 2 + stm; }
static int64_t id11(int w, int k, int stm) { return n21 + (int64_t(w) * S + k) * 2 + stm; }

static std::vector<int16_t> V;      // 3v1 values
static const int16_t LOSS0 = -30000;
static int64_t id31(int a, int b, int c, int k, int stm) {
   int t[3] = {a, b, c}; std::sort(t, t + 3);
   return ((((int64_t(t[0]) * S + t[1]) * S + t[2]) * S + k) * 2) + stm;
}

// successor value from the mover's opponent view, encoded as int: 0 draw, +d win, -d loss, LOSS_T terminal loss
static const int LOSS_T = -100000;

struct Board { int w[3]; int nw; int k; };

static inline bool occ(const Board &b, int s) { if (b.k == s) return true; for (int i = 0; i < b.nw; i++) if (b.w[i] == s) return true; return false; }

// does the white side have a capture
static bool white_can_capture(const Board &b) {
   for (int i = 0; i < b.nw; i++) {
      int from = b.w[i];
      for (int d = 0; d < 8; d++) {
         int s = nb[from][d];
         while (s >= 0 && !occ(b, s)) s = nb[s][d];
         if (s != b.k || s < 0) continue;
         int l = nb[s][d];
         if (l >= 0 && !occ(b, l)) return true;
      }
   }
   return false;
}

// lone king capture sequences (maximum rule). Results: (remaining white mask, landing square)
static void bcap_rec(const Board &b, int at, int takenmask, int cnt, int &best, std::vector<std::pair<int, int>> &out) {
   bool ext = false;
   for (int d = 0; d < 8; d++) {
      int s = nb[at][d];
      auto blocked = [&](int x) { return x != b.k && occ(b, x); }; // start square is vacated
      while (s >= 0 && !blocked(s)) s = nb[s][d];
      if (s < 0) continue;
      int wi = -1;
      for (int i = 0; i < b.nw; i++) if (b.w[i] == s) wi = i;
      if (wi < 0 || (takenmask >> wi & 1)) continue;
      int l = nb[s][d];
      while (l >= 0 && !blocked(l)) { ext = true; bcap_rec(b, l, takenmask | 1 << wi, cnt + 1, best, out); l = nb[l][d]; }
   }
   if (!ext && cnt > 0) {
      if (cnt > best) { best = cnt; out.clear(); }
      if (cnt == best) out.push_back({takenmask, at});
   }
}

static inline int ext_val(int64_t i) { int8_t v = EXT[i]; return v == -127 ? LOSS_T : v; }
static inline int int_val(int64_t i) { int16_t v = V[i]; return v == LOSS0 ? LOSS_T : v; }
static inline int dist(int v) { return v == LOSS_T ? 0 : std::abs(v); }

// visit all successor values of a 3v1 state; returns number of moves. f(v) gets the value
// of the successor for the side to move there. Successors are also reported as ids for dumping.
template <class F>
static int for_succ(const Board &b, int stm, F f) {
   int n = 0;
   if (stm == 0) {
      if (white_can_capture(b)) { f(LOSS_T, -1, nullptr); return 1; }
      for (int i = 0; i < 3; i++) for (int d = 0; d < 4; d++) {
         int s = nb[b.w[i]][d];
         while (s >= 0 && !occ(b, s)) {
            int t[3] = {b.w[0], b.w[1], b.w[2]}; t[i] = s;
            Board nbd = b; nbd.w[i] = s;
            f(int_val(id31(t[0], t[1], t[2], b.k, 1)), 0, &nbd); n++;
            s = nb[s][d];
         }
      }
      return n;
   }
   std::vector<std::pair<int, int>> caps; int best = 0;
   bcap_rec(b, b.k, 0, 0, best, caps);
   if (!caps.empty()) {
      std::set<std::pair<int, int>> seen;
      for (auto &c : caps) {
         if (!seen.insert(c).second) continue;
         Board r; r.nw = 0; r.k = c.second;
         for (int i = 0; i < 3; i++) if (!(c.first >> i & 1)) r.w[r.nw++] = b.w[i];
         int v;
         if (r.nw == 0) v = LOSS_T;
         else if (r.nw == 1) v = ext_val(id11(r.w[0], r.k, 0));
         else v = ext_val(id21(r.w[0], r.w[1], r.k, 0));
         f(v, 1, &r); n++;
      }
      return n;
   }
   for (int d = 0; d < 4; d++) {
      int s = nb[b.k][d];
      while (s >= 0 && !occ(b, s)) {
         Board nbd = b; nbd.k = s;
         f(int_val(id31(b.w[0], b.w[1], b.w[2], s, 0)), 0, &nbd); n++;
         s = nb[s][d];
      }
   }
   return n;
}

static int sym(int s, int g) {
   int r = sqr[s], c = sqc[s], rr = r, cc = c;
   switch (g) { case 1: rr = N - 1 - r; cc = N - 1 - c; break; case 2: rr = c; cc = r; break; case 3: rr = N - 1 - c; cc = N - 1 - r; break; }
   return idx[rr][cc];
}

int main(int argc, char **argv) {
   if (argc < 3) { fprintf(stderr, "usage: k3v1 N v2v1.bin [examples]\n"); return 1; }
   N = atoi(argv[1]); S = N * N / 2;
   for (int r = 0; r < 16; r++) for (int c = 0; c < 16; c++) idx[r][c] = -1;
   int n = 0;
   for (int r = 0; r < N; r++) for (int c = 0; c < N; c++) if ((r + c) % 2 == 1) { sqr[n] = r; sqc[n] = c; idx[r][c] = n; n++; }
   for (int s = 0; s < S; s++) for (int d = 0; d < 8; d++) {
      int r = sqr[s] + DR[d], c = sqc[s] + DC[d];
      nb[s][d] = (r < 0 || r >= N || c < 0 || c >= N) ? -1 : idx[r][c];
   }
   n21 = int64_t(S) * S * S * 2;
   {
      FILE *f = fopen(argv[2], "rb");
      if (!f) { perror("ext"); return 1; }
      EXT.resize(n21 + int64_t(S) * S * 2);
      if (fread(EXT.data(), 1, EXT.size(), f) != EXT.size()) { fprintf(stderr, "short ext table\n"); return 1; }
      fclose(f);
   }
   int64_t T = int64_t(S) * S * S * S * 2;
   V.assign(T, 0);
   // valid states: a<b<c, k distinct
   std::vector<int> triples; // packed a,b,c
   for (int a = 0; a < S; a++) for (int b = a + 1; b < S; b++) for (int c = b + 1; c < S; c++) triples.push_back((a << 16) | (b << 8) | c);
   int64_t NT = triples.size();
   auto unpack = [&](int64_t t, Board &bd) { int x = triples[t]; bd.nw = 3; bd.w[0] = x >> 16; bd.w[1] = (x >> 8) & 255; bd.w[2] = x & 255; };

   // optional dump of successor lists for checking against the reference
   if (getenv("K3V1_DUMP")) {
      FILE *df = fopen(getenv("K3V1_DUMP"), "w");
      int ns = getenv("K3V1_SAMPLE") ? atoi(getenv("K3V1_SAMPLE")) : 20000;
      std::mt19937_64 rng(12345);
      for (int i = 0; i < ns; i++) {
         Board bd; unpack(rng() % NT, bd);
         int k; do k = rng() % S; while (k == bd.w[0] || k == bd.w[1] || k == bd.w[2]);
         bd.k = k; int stm = rng() % 2;
         fprintf(df, "%d,%d,%d/%d/%c :", bd.w[0] + 1, bd.w[1] + 1, bd.w[2] + 1, k + 1, stm ? 'b' : 'w');
         for_succ(bd, stm, [&](int, int kind, const Board *r) {
            if (!r || r->nw == 0) { fprintf(df, " T"); return; }
            int t[3]; for (int j = 0; j < r->nw; j++) t[j] = r->w[j]; std::sort(t, t + r->nw);
            char ns2 = stm ? 'w' : 'b';
            if (r->nw == 3) fprintf(df, " %d,%d,%d/%d/%c", t[0] + 1, t[1] + 1, t[2] + 1, r->k + 1, ns2);
            else if (r->nw == 2) fprintf(df, " %d,%d/%d/%c", t[0] + 1, t[1] + 1, r->k + 1, ns2);
            else fprintf(df, " %d/%d/%c", t[0] + 1, r->k + 1, ns2);
            (void)kind;
         });
         fprintf(df, "\n");
      }
      fclose(df);
   }

   // stalemates
   #pragma omp parallel for schedule(dynamic, 64)
   for (int64_t t = 0; t < NT; t++) {
      Board bd; unpack(t, bd);
      for (int k = 0; k < S; k++) {
         if (k == bd.w[0] || k == bd.w[1] || k == bd.w[2]) continue;
         bd.k = k;
         for (int stm = 0; stm < 2; stm++) {
            int m = for_succ(bd, stm, [](int, int, const Board *) {});
            if (m == 0) V[id31(bd.w[0], bd.w[1], bd.w[2], k, stm)] = LOSS0;
         }
      }
   }
   int maxd = 0;
   for (int d = 1; d < 30000; d++) {
      int64_t changed = 0;
      #pragma omp parallel for schedule(dynamic, 64) reduction(+:changed)
      for (int64_t t = 0; t < NT; t++) {
         Board bd; unpack(t, bd);
         for (int k = 0; k < S; k++) {
            if (k == bd.w[0] || k == bd.w[1] || k == bd.w[2]) continue;
            bd.k = k;
            for (int stm = 0; stm < 2; stm++) {
               int64_t s = id31(bd.w[0], bd.w[1], bd.w[2], k, stm);
               if (V[s] != 0) continue;
               bool win = false, allwin = true, hit = false;
               for_succ(bd, stm, [&](int v, int, const Board *) {
                  if (v < 0 && dist(v) == d - 1) win = true;
                  if (v <= 0 || v > d - 1) allwin = false;
                  else if (v == d - 1) hit = true;
               });
               if (win) { V[s] = d; changed++; }
               else if (allwin && hit) { V[s] = -d; changed++; }
            }
         }
      }
      if (!changed) break;
      maxd = d;
   }
   printf("N=%d 3v1 solved, deepest level %d\n", N, maxd);

   // consistency check
   {
      int64_t bad = 0;
      #pragma omp parallel for schedule(dynamic, 64) reduction(+:bad)
      for (int64_t t = 0; t < NT; t++) {
         Board bd; unpack(t, bd);
         for (int k = 0; k < S; k++) {
            if (k == bd.w[0] || k == bd.w[1] || k == bd.w[2]) continue;
            bd.k = k;
            for (int stm = 0; stm < 2; stm++) {
               int64_t s = id31(bd.w[0], bd.w[1], bd.w[2], k, stm);
               int bestwin = 1 << 30, worst = -1; bool anyloss = false, anydraw = false;
               int m = for_succ(bd, stm, [&](int v, int, const Board *) {
                  if (v < 0) { anyloss = true; bestwin = std::min(bestwin, dist(v) + 1); }
                  else if (v == 0) anydraw = true;
                  else worst = std::max(worst, v + 1);
               });
               int want = anyloss ? bestwin : anydraw ? 0 : m == 0 ? LOSS0 : -worst;
               if (want != V[s]) bad++;
            }
         }
      }
      printf("consistency check: %lld bad states\n", (long long)bad);
   }

   // value export for the HTML page: int8, white-king triples in colex order
   // (rank = C(c,3) + C(b,2) + a for a < b < c), then k, then side to move;
   // 0 draw or invalid, +d win in d plies, -d loss, -127 no moves
   if (getenv("K3V1_EXPORT")) {
      FILE *e = fopen(getenv("K3V1_EXPORT"), "wb");
      std::vector<int8_t> buf(size_t(S) * 2);
      for (int c = 0; c < S; c++) for (int b = 0; b < c; b++) for (int a = 0; a < b; a++) {
         std::fill(buf.begin(), buf.end(), 0);
         for (int k = 0; k < S; k++) {
            if (k == a || k == b || k == c) continue;
            for (int stm = 0; stm < 2; stm++) { int16_t v = V[id31(a, b, c, k, stm)]; buf[k * 2 + stm] = v == LOSS0 ? -127 : (int8_t)v; }
         }
         fwrite(buf.data(), 1, buf.size(), e);
      }
      fclose(e);
   }

   // statistics: all positions and strictly quiet positions (no capture for either side)
   FILE *ex = argc > 3 ? fopen(argv[3], "w") : nullptr;
   for (int stm = 0; stm < 2; stm++) for (int quiet = 0; quiet < 2; quiet++) {
      int64_t tot = 0, ww = 0, dr = 0, bw = 0;
      std::map<int, int64_t> hist;
      std::map<std::vector<int>, int> drawcls, longcls;
      int longest = 0;
      std::vector<std::vector<int>> longpos;
      for (int64_t t = 0; t < NT; t++) {
         Board bd; unpack(t, bd);
         for (int k = 0; k < S; k++) {
            if (k == bd.w[0] || k == bd.w[1] || k == bd.w[2]) continue;
            bd.k = k;
            if (quiet) {
               if (white_can_capture(bd)) continue;
               std::vector<std::pair<int, int>> caps; int best = 0;
               bcap_rec(bd, k, 0, 0, best, caps);
               if (!caps.empty()) continue;
            }
            int64_t s = id31(bd.w[0], bd.w[1], bd.w[2], k, stm);
            int v = V[s] == LOSS0 ? LOSS_T : V[s];
            tot++;
            bool whitewins = (stm == 0 && v > 0) || (stm == 1 && v < 0);
            if (v == 0) dr++;
            else if (whitewins) { ww++; int dd = dist(v); hist[dd]++;
               if (quiet) { if (dd > longest) { longest = dd; longpos.clear(); } if (dd == longest) longpos.push_back({bd.w[0], bd.w[1], bd.w[2], k}); } }
            else bw++;
            if (quiet && v == 0) {
               std::vector<int> key;
               for (int g = 0; g < 4; g++) { std::vector<int> kk = {sym(bd.w[0], g), sym(bd.w[1], g), sym(bd.w[2], g)}; std::sort(kk.begin(), kk.end()); kk.push_back(sym(k, g)); if (key.empty() || kk < key) key = kk; }
               drawcls[key]++;
            }
         }
      }
      printf("\nN=%d 3v1 %s to move, %s: %lld positions: white wins %lld, draws %lld, black wins %lld\n", N,
             stm == 0 ? "white(3 kings)" : "black(1 king)", quiet ? "quiet (no capture for either side)" : "all",
             (long long)tot, (long long)ww, (long long)dr, (long long)bw);
      printf("  white win length (plies): ");
      for (auto &h : hist) printf("%d:%lld ", h.first, (long long)h.second);
      printf("\n  longest win %d plies", hist.empty() ? 0 : hist.rbegin()->first);
      if (quiet) printf("; drawn symmetry classes %zu", drawcls.size());
      printf("\n");
      if (ex && quiet) {
         fprintf(ex, "# %s to move, quiet: drawn positions (one per symmetry class, with class size)\n", stm == 0 ? "White(3 kings)" : "Black(1 king)");
         for (auto &c : drawcls) fprintf(ex, "draw W:K%d,K%d,K%d B:K%d  (%d)\n", c.first[0] + 1, c.first[1] + 1, c.first[2] + 1, c.first[3] + 1, c.second);
         fprintf(ex, "# %s to move, quiet: longest wins (%d plies)\n", stm == 0 ? "White(3 kings)" : "Black(1 king)", longest);
         for (auto &p : longpos) fprintf(ex, "long W:K%d,K%d,K%d B:K%d\n", p[0] + 1, p[1] + 1, p[2] + 1, p[3] + 1);
      }
   }
   if (ex) fclose(ex);

   if (getenv("K3V1_PV")) {
      int a, b, c, k; char ch;
      if (sscanf(getenv("K3V1_PV"), "%d,%d,%d,%d,%c", &a, &b, &c, &k, &ch) == 5) {
         Board bd; bd.nw = 3; bd.w[0] = a - 1; bd.w[1] = b - 1; bd.w[2] = c - 1; bd.k = k - 1; int stm = ch == 'b';
         printf("PV from W:K%d,K%d,K%d B:K%d %c to move, value %d\n", a, b, c, k, ch, V[id31(a - 1, b - 1, c - 1, k - 1, stm)]);
         for (int ply = 1; ply < 200; ply++) {
            int v = V[id31(bd.w[0], bd.w[1], bd.w[2], bd.k, stm)];
            if (v == 0 || v == LOSS0) break;
            Board nxt; int bestv = 0; bool have = false; int score = 0;
            for_succ(bd, stm, [&](int sv, int, const Board *r) {
               int sc = v > 0 ? (sv < 0 ? 100000 - dist(sv) : -1000000) : sv; // winner: fastest; loser: longest
               if (!have || sc > score) { have = true; score = sc; bestv = sv; if (r) nxt = *r; else nxt.nw = -1; }
            });
            if (nxt.nw == -1) { printf("  %2d. capture of the lone king\n", ply); break; }
            if (nxt.nw < 3) { printf("  %2d. lone king captures, %d white king(s) left on", ply, nxt.nw); for (int i = 0; i < nxt.nw; i++) printf(" K%d", nxt.w[i] + 1); printf(", B:K%d (value for White to move %d)\n", nxt.k + 1, bestv); break; }
            bd = nxt; stm ^= 1;
            int t[3] = {bd.w[0], bd.w[1], bd.w[2]}; std::sort(t, t + 3);
            printf("  %2d. W:K%d,K%d,K%d B:K%d\n", ply, t[0] + 1, t[1] + 1, t[2] + 1, bd.k + 1);
         }
      }
   }
   return 0;
}
