// Exact solve of 1, 2 and 3 kings vs 1 king in Frisian draughts on an N x N board, N even, 10..26.
// Same rules as k2v1.cpp / k3v1.cpp, but memory-lean for big boards: 1 byte per position,
// white kings stored as a combination (colex rank), moves generated on the fly, no stored graph.
// The three tables are solved in order (1v1, 2v1, 3v1); a capture by the lone king leaves a table
// and is looked up in the smaller one.
//
// Value of a position, seen from the side to move: 0 draw, +d win in d plies, -d loss in d plies,
// -127 no legal move (lost).  Index: (rank(white kings) * S + black king) * 2 + side to move.
//
// Usage: kvs1 N OUTDIR [maxkings=3]
//   writes OUTDIR/kvs1_N_mK.bin (tables), OUTDIR/kvs1_N.txt (statistics), OUTDIR/kvs1_N_examples.txt;
//   a checkpoint of the 3v1 table (OUTDIR/kvs1_N_m3.ckpt) is written about every 10 minutes and
//   resumed from if present.
//   env KVS1_DUMP=file KVS1_SAMPLE=n : successor lists of n random 3v1 states, for check_k2v1.py
#include <cstdio>
#include <cstdlib>
#include <cstdint>
#include <cstring>
#include <vector>
#include <array>
#include <algorithm>
#include <string>
#include <random>
#include <chrono>
#include <omp.h>

static int N, S, MAXK;
static std::vector<int> sqr, sqc;
static std::vector<std::array<int, 8>> nb;
static std::vector<std::vector<int>> IDXRC;
static const int DR[8] = {-1, -1, 1, 1, -2, 2, 0, 0};
static const int DC[8] = {-1, 1, -1, 1, 0, 0, -2, 2};

static int64_t C2(int64_t n) { return n * (n - 1) / 2; }
static int64_t C3(int64_t n) { return n * (n - 1) * (n - 2) / 6; }
static int64_t rankw(const int *w, int m) { // w sorted ascending
   if (m == 1) return w[0];
   if (m == 2) return C2(w[1]) + w[0];
   return C3(w[2]) + C2(w[1]) + w[0];
}
static int64_t ncomb(int m) { return m == 1 ? S : m == 2 ? C2(S) : C3(S); }

static std::vector<int8_t> TB[4];                     // TB[m]: table for m white kings
static std::vector<std::array<uint16_t, 3>> COMB[4];   // COMB[m][rank] = squares, ascending

static const int LOSS_T = -100000; // terminal: side to move has lost (no piece / no move)
static inline int tv(int8_t v) { return v == -127 ? LOSS_T : v; }
static inline int dist(int v) { return v == LOSS_T ? 0 : std::abs(v); }
static inline int64_t sidx(int m, const int *w, int k, int stm) {
   int t[3] = {w[0], m > 1 ? w[1] : 0, m > 2 ? w[2] : 0};
   std::sort(t, t + m);
   return (rankw(t, m) * S + k) * 2 + stm;
}

struct Pos { int w[3]; int m; int k; };
static inline bool occ(const Pos &p, int s) { if (p.k == s) return true; for (int i = 0; i < p.m; i++) if (p.w[i] == s) return true; return false; }

static bool white_can_capture(const Pos &p) {
   for (int i = 0; i < p.m; i++) for (int d = 0; d < 8; d++) {
      int s = nb[p.w[i]][d];
      while (s >= 0 && !occ(p, s)) s = nb[s][d];
      if (s < 0 || s != p.k) continue;
      int l = nb[s][d];
      if (l >= 0 && !occ(p, l)) return true;
   }
   return false;
}

// lone king captures: maximum number; results as (mask of taken kings, landing)
static void bcap_rec(const Pos &p, int at, int mask, int cnt, int &best, int out[][2], int &nout) {
   bool ext = false;
   for (int d = 0; d < 8; d++) {
      int s = nb[at][d];
      while (s >= 0 && !(s != p.k && occ(p, s))) s = nb[s][d];
      if (s < 0) continue;
      int wi = -1;
      for (int i = 0; i < p.m; i++) if (p.w[i] == s) wi = i;
      if (wi < 0 || (mask >> wi & 1)) continue;
      int l = nb[s][d];
      while (l >= 0 && !(l != p.k && occ(p, l))) { ext = true; bcap_rec(p, l, mask | 1 << wi, cnt + 1, best, out, nout); l = nb[l][d]; }
   }
   if (!ext && cnt > 0) {
      if (cnt > best) { best = cnt; nout = 0; }
      if (cnt == best && nout < 4096) {
         for (int i = 0; i < nout; i++) if (out[i][0] == mask && out[i][1] == at) return;
         out[nout][0] = mask; out[nout][1] = at; nout++;
      }
   }
}
static bool black_can_capture(const Pos &p) {
   for (int d = 0; d < 8; d++) {
      int s = nb[p.k][d];
      while (s >= 0 && !occ(p, s)) s = nb[s][d];
      if (s < 0) continue;
      bool white = false; for (int i = 0; i < p.m; i++) if (p.w[i] == s) white = true;
      if (!white) continue;
      int l = nb[s][d];
      if (l >= 0 && !occ(p, l)) return true;
   }
   return false;
}

// call f(value of successor for its side to move, successor or nullptr) for every legal move
template <class F>
static int for_succ(const Pos &p, int stm, F f) {
   int n = 0;
   const int m = p.m;
   if (stm == 0) {
      if (white_can_capture(p)) { f(LOSS_T, nullptr); return 1; }
      for (int i = 0; i < m; i++) for (int d = 0; d < 4; d++) {
         int s = nb[p.w[i]][d];
         while (s >= 0 && !occ(p, s)) {
            Pos q = p; q.w[i] = s;
            f(tv(TB[m][sidx(m, q.w, p.k, 1)]), &q); n++;
            s = nb[s][d];
         }
      }
      return n;
   }
   if (black_can_capture(p)) {
      static thread_local int out[4096][2]; int nout = 0, best = 0;
      bcap_rec(p, p.k, 0, 0, best, out, nout);
      for (int c = 0; c < nout; c++) {
         Pos r; r.m = 0; r.k = out[c][1];
         for (int i = 0; i < m; i++) if (!(out[c][0] >> i & 1)) r.w[r.m++] = p.w[i];
         int v = r.m == 0 ? LOSS_T : tv(TB[r.m][sidx(r.m, r.w, r.k, 0)]);
         f(v, &r); n++;
      }
      return n;
   }
   for (int d = 0; d < 4; d++) {
      int s = nb[p.k][d];
      while (s >= 0 && !occ(p, s)) {
         Pos q = p; q.k = s;
         f(tv(TB[m][sidx(m, q.w, s, 0)]), &q); n++;
         s = nb[s][d];
      }
   }
   return n;
}

static int sym(int s, int g) {
   int r = sqr[s], c = sqc[s], rr = r, cc = c;
   switch (g) { case 1: rr = N - 1 - r; cc = N - 1 - c; break; case 2: rr = c; cc = r; break; case 3: rr = N - 1 - c; cc = N - 1 - r; break; }
   return IDXRC[rr][cc];
}

static double now() { return std::chrono::duration<double>(std::chrono::steady_clock::now().time_since_epoch()).count(); }

static void solve(int m, const std::string &ckpt) {
   int64_t NC = ncomb(m);
   auto &V = TB[m];
   int start = 1;
   if (!ckpt.empty()) {
      FILE *f = fopen(ckpt.c_str(), "rb");
      if (f) {
         int lvl = 0;
         if (fread(&lvl, sizeof lvl, 1, f) == 1 && fread(V.data(), 1, V.size(), f) == V.size()) { start = lvl + 1; fprintf(stderr, "resumed m=%d after level %d\n", m, lvl); }
         else { std::fill(V.begin(), V.end(), 0); start = 1; }
         fclose(f);
      }
   }
   if (start == 1) {
      #pragma omp parallel for schedule(dynamic, 256)
      for (int64_t r = 0; r < NC; r++) {
         Pos p; p.m = m; for (int i = 0; i < m; i++) p.w[i] = COMB[m][r][i];
         for (int k = 0; k < S; k++) {
            if (occ(p, k)) continue;
            p.k = k;
            for (int stm = 0; stm < 2; stm++)
               if (for_succ(p, stm, [](int, const Pos *) {}) == 0) V[(r * S + k) * 2 + stm] = -127;
         }
      }
   }
   double last = now();
   for (int d = start; d < 127; d++) {
      int64_t changed = 0;
      #pragma omp parallel for schedule(dynamic, 256) reduction(+:changed)
      for (int64_t r = 0; r < NC; r++) {
         Pos p; p.m = m; for (int i = 0; i < m; i++) p.w[i] = COMB[m][r][i];
         for (int k = 0; k < S; k++) {
            if (occ(p, k)) continue;
            p.k = k;
            for (int stm = 0; stm < 2; stm++) {
               int64_t s = (r * S + k) * 2 + stm;
               if (V[s] != 0) continue;
               bool win = false, allwin = true, hit = false;
               for_succ(p, stm, [&](int v, const Pos *) {
                  if (v < 0 && dist(v) == d - 1) win = true;
                  if (v <= 0 || v > d - 1) allwin = false;
                  else if (v == d - 1) hit = true;
               });
               if (win) { V[s] = d; changed++; }
               else if (allwin && hit) { V[s] = -d; changed++; }
            }
         }
      }
      fprintf(stderr, "m=%d level %d: %lld new\n", m, d, (long long)changed);
      if (!changed) break;
      if (!ckpt.empty() && now() - last > 600) {
         std::string tmp = ckpt + ".tmp";
         FILE *f = fopen(tmp.c_str(), "wb");
         fwrite(&d, sizeof d, 1, f); fwrite(V.data(), 1, V.size(), f); fclose(f);
         rename(tmp.c_str(), ckpt.c_str());
         last = now();
      }
   }
}

// consistency check: every value satisfies the minimax equations
static int64_t check(int m) {
   int64_t NC = ncomb(m), bad = 0;
   #pragma omp parallel for schedule(dynamic, 256) reduction(+:bad)
   for (int64_t r = 0; r < NC; r++) {
      Pos p; p.m = m; for (int i = 0; i < m; i++) p.w[i] = COMB[m][r][i];
      for (int k = 0; k < S; k++) {
         if (occ(p, k)) continue;
         p.k = k;
         for (int stm = 0; stm < 2; stm++) {
            int bestwin = 1 << 30, worst = -1; bool anyloss = false, anydraw = false;
            int n = for_succ(p, stm, [&](int v, const Pos *) {
               if (v < 0) { anyloss = true; bestwin = std::min(bestwin, dist(v) + 1); }
               else if (v == 0) anydraw = true;
               else worst = std::max(worst, v + 1);
            });
            int want = anyloss ? bestwin : anydraw ? 0 : n == 0 ? -127 : -worst;
            if (want != TB[m][(r * S + k) * 2 + stm]) bad++;
         }
      }
   }
   return bad;
}

int main(int argc, char **argv) {
   if (argc < 3) { fprintf(stderr, "usage: kvs1 N OUTDIR [maxkings]\n"); return 1; }
   N = atoi(argv[1]); S = N * N / 2; std::string out = argv[2]; MAXK = argc > 3 ? atoi(argv[3]) : 3;
   IDXRC.assign(N, std::vector<int>(N, -1));
   for (int r = 0; r < N; r++) for (int c = 0; c < N; c++) if ((r + c) % 2 == 1) { IDXRC[r][c] = sqr.size(); sqr.push_back(r); sqc.push_back(c); }
   nb.resize(S);
   for (int s = 0; s < S; s++) for (int d = 0; d < 8; d++) {
      int r = sqr[s] + DR[d], c = sqc[s] + DC[d];
      nb[s][d] = (r < 0 || r >= N || c < 0 || c >= N) ? -1 : IDXRC[r][c];
   }
   for (int m = 1; m <= MAXK; m++) {
      COMB[m].resize(ncomb(m));
      if (m == 1) for (int a = 0; a < S; a++) COMB[1][a] = {(uint16_t)a, 0, 0};
      if (m == 2) for (int b = 0; b < S; b++) for (int a = 0; a < b; a++) { int w[2] = {a, b}; COMB[2][rankw(w, 2)] = {(uint16_t)a, (uint16_t)b, 0}; }
      if (m == 3) for (int c = 0; c < S; c++) for (int b = 0; b < c; b++) for (int a = 0; a < b; a++) { int w[3] = {a, b, c}; COMB[3][rankw(w, 3)] = {(uint16_t)a, (uint16_t)b, (uint16_t)c}; }
      TB[m].assign(ncomb(m) * S * 2, 0);
   }
   FILE *st = fopen((out + "/kvs1_" + std::to_string(N) + ".txt").c_str(), "w");
   FILE *ex = fopen((out + "/kvs1_" + std::to_string(N) + "_examples.txt").c_str(), "w");
   double t0 = now();

   if (getenv("KVS1_DUMP") && MAXK == 3) { // successor lists need the tables only for the ids, not the values
      FILE *df = fopen(getenv("KVS1_DUMP"), "w");
      int ns = getenv("KVS1_SAMPLE") ? atoi(getenv("KVS1_SAMPLE")) : 20000;
      std::mt19937_64 rng(4242);
      for (int i = 0; i < ns; i++) {
         Pos p; p.m = 3; auto &c = COMB[3][rng() % ncomb(3)]; for (int j = 0; j < 3; j++) p.w[j] = c[j];
         do p.k = rng() % S; while (p.k == p.w[0] || p.k == p.w[1] || p.k == p.w[2]);
         int stm = rng() % 2;
         fprintf(df, "%d,%d,%d/%d/%c :", p.w[0] + 1, p.w[1] + 1, p.w[2] + 1, p.k + 1, stm ? 'b' : 'w');
         for_succ(p, stm, [&](int, const Pos *r) {
            if (!r || r->m == 0) { fprintf(df, " T"); return; }
            int t[3]; for (int j = 0; j < r->m; j++) t[j] = r->w[j]; std::sort(t, t + r->m);
            fprintf(df, " ");
            for (int j = 0; j < r->m; j++) fprintf(df, j ? ",%d" : "%d", t[j] + 1);
            fprintf(df, "/%d/%c", r->k + 1, stm ? 'w' : 'b');
         });
         fprintf(df, "\n");
      }
      fclose(df);
   }

   for (int m = 1; m <= MAXK; m++) {
      std::string bin = out + "/kvs1_" + std::to_string(N) + "_m" + std::to_string(m) + ".bin";
      FILE *f = fopen(bin.c_str(), "rb");
      bool loaded = false;
      if (f) { loaded = fread(TB[m].data(), 1, TB[m].size(), f) == TB[m].size(); fclose(f); }
      if (!loaded) {
         solve(m, m == 3 ? out + "/kvs1_" + std::to_string(N) + "_m3.ckpt" : "");
         f = fopen(bin.c_str(), "wb"); fwrite(TB[m].data(), 1, TB[m].size(), f); fclose(f);
         remove((out + "/kvs1_" + std::to_string(N) + "_m3.ckpt").c_str());
      }
      int64_t bad = check(m);
      fprintf(st, "N=%d %dv1 solved (%.0f s so far), consistency check: %lld bad states\n", N, m, now() - t0, (long long)bad);
      fflush(st);

      if (m == 1) continue;
      // statistics: strictly quiet positions (no capture for either side)
      int64_t NC = ncomb(m);
      for (int stm = 0; stm < 2; stm++) {
         int nt = omp_get_max_threads();
         std::vector<std::array<int64_t, 128>> hist(nt);
         std::vector<std::array<int64_t, 6>> acc(nt); // total, white wins, draws, black wins, draw classes, wins within 7 moves
         for (auto &h : hist) h.fill(0);
         for (auto &a : acc) a.fill(0);
         #pragma omp parallel for schedule(dynamic, 256)
         for (int64_t r = 0; r < NC; r++) {
            int th = omp_get_thread_num();
            Pos p; p.m = m; for (int i = 0; i < m; i++) p.w[i] = COMB[m][r][i];
            for (int k = 0; k < S; k++) {
               if (occ(p, k)) continue;
               p.k = k;
               if (white_can_capture(p) || black_can_capture(p)) continue;
               int v = tv(TB[m][(r * S + k) * 2 + stm]);
               acc[th][0]++;
               bool ww = (stm == 0 && v > 0) || (stm == 1 && v < 0);
               if (v == 0) {
                  acc[th][2]++;
                  // canonical representative of its symmetry class?
                  bool canon = true;
                  int64_t me = r * S + k;
                  for (int g = 1; g < 4 && canon; g++) {
                     int t[3]; for (int i = 0; i < m; i++) t[i] = sym(p.w[i], g);
                     std::sort(t, t + m);
                     int64_t other = rankw(t, m) * S + sym(k, g);
                     if (other < me) canon = false;
                  }
                  if (canon) acc[th][4]++;
               } else if (ww) { acc[th][1]++; hist[th][dist(v)]++; if (dist(v) <= (stm == 0 ? 13 : 14)) acc[th][5]++; }
               else acc[th][3]++;
            }
         }
         std::array<int64_t, 128> H{}; std::array<int64_t, 6> A{};
         for (int t = 0; t < nt; t++) { for (int i = 0; i < 128; i++) H[i] += hist[t][i]; for (int i = 0; i < 6; i++) A[i] += acc[t][i]; }
         int longest = 0; for (int i = 0; i < 128; i++) if (H[i]) longest = i;
         fprintf(st, "N=%d %dv1 %s to move, quiet (no capture for either side): %lld positions: white wins %lld, draws %lld, black wins %lld\n",
                 N, m, stm == 0 ? "white" : "black", (long long)A[0], (long long)A[1], (long long)A[2], (long long)A[3]);
         fprintf(st, "  white win length (plies): ");
         for (int i = 0; i < 128; i++) if (H[i]) fprintf(st, "%d:%lld ", i, (long long)H[i]);
         fprintf(st, "\n  longest win %d plies; drawn symmetry classes %lld; won within 7 white moves %lld\n", longest, (long long)A[4], (long long)A[5]);
         fflush(st);
         // examples: drawn classes when white is to move (few), longest wins
         fprintf(ex, "# %dv1 %s to move, quiet: %s\n", m, stm == 0 ? "White" : "Black", stm == 0 ? "all drawn positions, then longest wins" : "longest wins");
         for (int64_t r = 0; r < NC; r++) {
            Pos p; p.m = m; for (int i = 0; i < m; i++) p.w[i] = COMB[m][r][i];
            for (int k = 0; k < S; k++) {
               if (occ(p, k)) continue;
               p.k = k;
               int8_t v8 = TB[m][(r * S + k) * 2 + stm];
               bool isdraw = v8 == 0, islong = v8 != 0 && dist(tv(v8)) == longest && longest > 0;
               if (!(islong || (isdraw && stm == 0 && A[2] < 100000))) continue;
               if (white_can_capture(p) || black_can_capture(p)) continue;
               fprintf(ex, "%s W:", isdraw ? "draw" : "long");
               for (int i = 0; i < m; i++) fprintf(ex, i ? ",K%d" : "K%d", p.w[i] + 1);
               fprintf(ex, " B:K%d\n", k + 1);
            }
         }
         fflush(ex);
      }
   }
   fprintf(st, "N=%d done in %.0f s\n", N, now() - t0);
   fclose(st); fclose(ex);
   return 0;
}
