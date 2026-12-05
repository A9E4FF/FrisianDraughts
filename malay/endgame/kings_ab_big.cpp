// Low-memory retrograde solver for ONE large material class (A white kings vs B black kings),
// e.g. 5 v 2 (5.2 billion index slots).  All smaller classes are read from kings_ab dumps.
// Same rules, index order and distances as kings_ab.cpp, but one byte per position:
//   0 unresolved (draw at the end), 1 + d mover wins in d plies, 128 + d mover loses, 255 invalid,
//   254 (during the run only) a drawn position with a capture: its quiet moves do not exist
// and one candidate bit.  No counters: a predecessor of a position won by the opponent becomes a
// candidate, and is declared lost when all its moves lead to positions won by the opponent within
// the current level (forward check).  Levels are processed in order, so distances are exact.
//
// Build: g++ -O3 -march=native -fopenmp -std=c++17 -o kings_ab_big kings_ab_big.cpp
// Run:   ./kings_ab_big A B OUT.code DIR1 [DIR2 ...]
//        DIRs hold kavb.bin dumps of kings_ab for all smaller classes (first file found wins).
//        Writes OUT.code (one code byte per slot, as above) and prints the statistics.
#define main ab_main
#include "kings_ab.cpp"
#undef main
#include <atomic>

struct Small { u64 nb = 0; vector<unsigned char> code; bool ok = false; };
Small small[8][8];
static int A_, B_;
static u64 NB, NSLOT;
static unsigned char* T;            // big class codes
static std::atomic<u64>* cand;      // candidate bits

static inline unsigned char codeOf(const Pos& q) {      // code of a position in any class
    int a = __builtin_popcountll(q.W), b = __builtin_popcountll(q.B);
    if (a == A_ && b == B_) return T[(rankSet(q.W) * NB + rankSet(q.B)) * 2 + q.side];
    const Small& s = small[a][b];
    return s.code[(rankSet(q.W) * s.nb + rankSet(q.B)) * 2 + q.side];
}
static inline bool isWin(unsigned char c) { return c >= 1 && c < 128; }
static inline bool isLoss(unsigned char c) { return c >= 128 && c < 254; }

#ifndef KINGS_AB_BIG_LIB
int main(int argc, char** argv) {
    initBoard();
    A_ = atoi(argv[1]); B_ = atoi(argv[2]); string out = argv[3];
    for (int k = 0; k <= max(A_, B_); k++) {
        u64 total = binom[NS][k]; sets[k].resize(total);
        for (u64 r = 0; r < total; r++) { u64 rk = r, m = 0; for (int t = k; t > 0; t--) { int s = t - 1; while (binom[s + 1][t] <= rk) s++; m |= 1ULL << s; rk -= binom[s][t]; } sets[k][r] = m; }
    }
    // smaller classes: every (a, b) with a <= A, b <= B, other than (A, B)
    for (int a = 0; a <= A_; a++) for (int b = 0; b <= B_; b++) {
        if (a == A_ && b == B_) continue;
        Small& s = small[a][b]; s.nb = binom[NS][b]; u64 n = binom[NS][a] * s.nb * 2;
        for (int i = 4; i < argc && !s.ok; i++) {
            FILE* f = fopen((string(argv[i]) + "/k" + to_string(a) + "v" + to_string(b) + ".bin").c_str(), "rb");
            if (!f) continue;
            vector<unsigned char> v(n); vector<unsigned short> d(n);
            if (fread(v.data(), 1, n, f) == n && fread(d.data(), 2, n, f) == n) {
                s.code.assign(n, 0);
                for (u64 j = 0; j < n; j++) s.code[j] = v[j] == WIN ? 1 + d[j] : v[j] == LOSS ? 128 + d[j] : v[j] == INVALID ? 255 : 0;
                s.ok = true;
            }
            fclose(f);
        }
        if (!s.ok) { fprintf(stderr, "missing dump for class %dv%d\n", a, b); return 1; }
    }
    NB = binom[NS][B_]; NSLOT = binom[NS][A_] * NB * 2;
    fprintf(stderr, "class %dv%d: %llu slots (%.1f GB codes + %.1f GB candidate bits)\n", A_, B_, NSLOT, NSLOT / 1e9, NSLOT / 8e9);
    T = (unsigned char*)malloc(NSLOT);
    u64 nw = (NSLOT + 63) / 64; cand = new std::atomic<u64>[nw];
    for (u64 i = 0; i < nw; i++) cand[i].store(0, std::memory_order_relaxed);
    auto t0 = chrono::steady_clock::now();
    auto el = [&]() { return chrono::duration<double>(chrono::steady_clock::now() - t0).count(); };
    // 1. forward pass
    int maxCapLevel = 0;
    #pragma omp parallel reduction(max:maxCapLevel)
    {
        vector<Pos> mv;
        #pragma omp for schedule(dynamic, 16)
        for (long long ia = 0; ia < (long long)sets[A_].size(); ia++)
            for (u64 ib = 0; ib < NB; ib++) for (int side = 0; side < 2; side++) {
                u64 id = ((u64)ia * NB + ib) * 2 + side;
                Pos p{sets[A_][ia], sets[B_][ib], side};
                if (p.W & p.B) { T[id] = 255; continue; }
                bool cap = genMoves(p, mv);
                if (mv.empty()) { T[id] = 1; continue; }            // club rule: stuck with pieces wins
                if (!cap) { T[id] = 0; continue; }
                int bestW = INT_MAX, worstL = -1; bool open = false;
                for (auto& q : mv) {
                    unsigned char c = codeOf(q);
                    if (isLoss(c)) bestW = min(bestW, c - 128); else if (isWin(c)) worstL = max(worstL, c - 1); else open = true;
                }
                if (bestW != INT_MAX) { T[id] = 1 + bestW + 1; maxCapLevel = max(maxCapLevel, bestW + 1); }
                else if (!open) { T[id] = 128 + worstL + 1; maxCapLevel = max(maxCapLevel, worstL + 1); }
                else T[id] = 254;
            }
    }
    fprintf(stderr, "forward pass done, %.0f s, captures resolve up to level %d\n", el(), maxCapLevel);
    // 2. levels
    for (int d = 0; d < 126; d++) {
        u64 found = 0;
        #pragma omp parallel reduction(+:found)
        {
            vector<Pos> mv;
            #pragma omp for schedule(dynamic, 1 << 16)
            for (long long id = 0; id < (long long)NSLOT; id++) {
                unsigned char c = T[id];
                if (c != 1 + d && c != 128 + d) continue;
                found++;
                Pos ch; ch.side = id & 1; u64 r = (u64)id >> 1; ch.W = sets[A_][r / NB]; ch.B = sets[B_][r % NB];
                int ps = 1 - ch.side; u64 mover = ps == 0 ? ch.W : ch.B, occ = ch.W | ch.B;
                for (u64 m = mover; m; m &= m - 1) {
                    int t0q = __builtin_ctzll(m);
                    for (int dd = 0; dd < 8; dd++) for (int k = 0; ray[t0q][dd][k] >= 0 && !((occ >> ray[t0q][dd][k]) & 1); k++) {
                        int f = ray[t0q][dd][k];
                        Pos pr = ch; pr.side = ps; u64 nm = (mover & ~(1ULL << t0q)) | (1ULL << f);
                        if (ps == 0) pr.W = nm; else pr.B = nm;
                        u64 pi = (rankSet(pr.W) * NB + rankSet(pr.B)) * 2 + pr.side;
                        if (T[pi]) continue;
                        if (c >= 128) T[pi] = 1 + d + 1;                // opponent lost: predecessor wins
                        else cand[pi >> 6].fetch_or(1ULL << (pi & 63), std::memory_order_relaxed);
                    }
                }
            }
        }
        // candidates: lost at d + 1 if every move leads to a win of the opponent within d plies
        u64 newLoss = 0;
        #pragma omp parallel reduction(+:newLoss)
        {
            vector<Pos> mv;
            #pragma omp for schedule(dynamic, 1 << 10)
            for (long long w = 0; w < (long long)nw; w++) {
                u64 bits = cand[w].exchange(0, std::memory_order_relaxed);
                for (; bits; bits &= bits - 1) {
                    u64 id = (u64)w * 64 + __builtin_ctzll(bits);
                    if (T[id]) continue;
                    Pos p; p.side = id & 1; u64 r = id >> 1; p.W = sets[A_][r / NB]; p.B = sets[B_][r % NB];
                    genMoves(p, mv);
                    bool all = true;
                    for (auto& q : mv) { unsigned char c = codeOf(q); if (!(isWin(c) && c - 1 <= d)) { all = false; break; } }
                    if (all) { T[id] = 128 + d + 1; newLoss++; }
                }
            }
        }
        fprintf(stderr, "level %d: %llu positions, %llu new losses at %d, %.0f s\n", d, found, newLoss, d + 1, el());
        if (found == 0 && d > maxCapLevel) break;
    }
    #pragma omp parallel for
    for (long long id = 0; id < (long long)NSLOT; id++) if (T[id] == 254) T[id] = 0;
    FILE* f = fopen(out.c_str(), "wb"); fwrite(T, 1, NSLOT, f); fclose(f);
    // statistics
    for (int side = 0; side < 2; side++) {
        u64 tot = 0, w = 0, l = 0, dr = 0; vector<u64> wd(128, 0), ld(128, 0);
        #pragma omp parallel
        {
            u64 a1 = 0, a2 = 0, a3 = 0, a4 = 0; vector<u64> lw(128, 0), ll(128, 0);
            #pragma omp for
            for (long long id = side; id < (long long)NSLOT; id += 2) {
                unsigned char c = T[id]; if (c == 255) continue; a1++;
                if (isWin(c)) { a2++; lw[c - 1]++; } else if (isLoss(c)) { a3++; ll[c - 128]++; } else a4++;
            }
            #pragma omp critical
            { tot += a1; w += a2; l += a3; dr += a4; for (int i = 0; i < 128; i++) { wd[i] += lw[i]; ld[i] += ll[i]; } }
        }
        printf("%dv%d %s to move: positions %llu, mover wins %llu, mover loses %llu, draw %llu\n", A_, B_, side ? "black" : "white", tot, w, l, dr);
        printf("  mover wins by plies:"); for (int i = 0; i < 128; i++) if (wd[i]) printf(" %d:%llu", i, wd[i]); printf("\n");
        printf("  mover loses by plies:"); for (int i = 0; i < 128; i++) if (ld[i]) printf(" %d:%llu", i, ld[i]); printf("\n");
    }
    fprintf(stderr, "done, %.0f s\n", el());
    return 0;
}
#endif
