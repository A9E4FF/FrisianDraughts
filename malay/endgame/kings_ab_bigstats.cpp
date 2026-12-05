// Checks and statistics for a class solved by kings_ab_big (e.g. 5v2).
// Build: g++ -O3 -march=native -fopenmp -std=c++17 -o kings_ab_bigstats kings_ab_bigstats.cpp
// Run:   ./kings_ab_bigstats A B CODEFILE PVOUT DIR1 [DIR2 ...]
// Prints: symmetry check over all positions, results of quiet positions (no capture for either
// side), black king pairs that hold best/worst; writes 400 optimal lines to PVOUT (format of
// kings_ab PVSAMPLES, for verify_ab.py).
#define KINGS_AB_BIG_LIB
#include "kings_ab_big.cpp"
#include <sys/mman.h>
#include <fcntl.h>
static int symSq[4][NS];
static u64 symMask(u64 m, int k) { u64 r = 0; for (; m; m &= m - 1) r |= 1ULL << symSq[k][__builtin_ctzll(m)]; return r; }
static bool hasCapture(u64 own, u64 opp) {
    vector<array<u64,3>> caps; int bestN = 0; u64 occ = own | opp;
    for (u64 m = own; m; m &= m - 1) { int s = __builtin_ctzll(m); captureRec(occ & ~(1ULL << s), opp, s, 0, 0, s, caps, bestN); if (!caps.empty()) return true; }
    return false;
}
int main(int argc, char** argv) {
    initBoard();
    A_ = atoi(argv[1]); B_ = atoi(argv[2]);
    for (int k = 0; k <= max(A_, B_); k++) {
        u64 total = binom[NS][k]; sets[k].resize(total);
        for (u64 r = 0; r < total; r++) { u64 rk = r, m = 0; for (int t = k; t > 0; t--) { int s = t - 1; while (binom[s + 1][t] <= rk) s++; m |= 1ULL << s; rk -= binom[s][t]; } sets[k][r] = m; }
    }
    for (int s = 0; s < NS; s++) { int r = sqr[s], c = sqc[s]; symSq[0][s] = s; symSq[1][s] = idxOf[9 - r][9 - c]; symSq[2][s] = idxOf[c][r]; symSq[3][s] = idxOf[9 - c][9 - r]; }
    for (int a = 0; a <= A_; a++) for (int b = 0; b <= B_; b++) {
        if (a == A_ && b == B_) continue;
        Small& s = small[a][b]; s.nb = binom[NS][b]; u64 n = binom[NS][a] * s.nb * 2;
        for (int i = 5; i < argc && !s.ok; i++) {
            FILE* f = fopen((string(argv[i]) + "/k" + to_string(a) + "v" + to_string(b) + ".bin").c_str(), "rb"); if (!f) continue;
            vector<unsigned char> v(n); vector<unsigned short> d(n);
            if (fread(v.data(), 1, n, f) == n && fread(d.data(), 2, n, f) == n) { s.code.assign(n, 0); for (u64 j = 0; j < n; j++) s.code[j] = v[j] == WIN ? 1 + d[j] : v[j] == LOSS ? 128 + d[j] : v[j] == INVALID ? 255 : 0; s.ok = true; }
            fclose(f);
        }
        if (!s.ok) { fprintf(stderr, "missing %dv%d\n", a, b); return 1; }
    }
    NB = binom[NS][B_]; NSLOT = binom[NS][A_] * NB * 2;
    int fd = open(argv[3], O_RDONLY); T = (unsigned char*)mmap(nullptr, NSLOT, PROT_READ, MAP_SHARED, fd, 0);
    if (T == MAP_FAILED) { fprintf(stderr, "mmap failed\n"); return 1; }
    // symmetry
    u64 bad = 0, cmpd = 0;
    #pragma omp parallel for reduction(+:bad,cmpd) schedule(dynamic, 1 << 16)
    for (long long id = 0; id < (long long)NSLOT; id++) {
        if (T[id] == 255) continue; Pos p; p.side = id & 1; u64 r = (u64)id >> 1; p.W = sets[A_][r / NB]; p.B = sets[B_][r % NB];
        for (int k = 1; k < 4; k++) { Pos q{symMask(p.W, k), symMask(p.B, k), p.side}; cmpd++; if (codeOf(q) != T[id]) bad++; }
    }
    printf("symmetry check: %llu comparisons, %llu differences\n", cmpd, bad); fflush(stdout);
    // quiet positions
    for (int side = 0; side < 2; side++) {
        u64 n = 0, w = 0, l = 0, dr = 0; vector<u64> wd(128, 0), hold(NB, 0), tot(NB, 0);
        #pragma omp parallel
        {
            u64 ln = 0, lw = 0, ll = 0, ld = 0; vector<u64> lwd(128, 0), lh(NB, 0), lt(NB, 0);
            #pragma omp for schedule(dynamic, 1 << 16)
            for (long long id = side; id < (long long)NSLOT; id += 2) {
                unsigned char c = T[id]; if (c == 255) continue;
                Pos p; p.side = id & 1; u64 r = (u64)id >> 1; p.W = sets[A_][r / NB]; p.B = sets[B_][r % NB];
                if (hasCapture(p.W, p.B) || hasCapture(p.B, p.W)) continue;
                ln++; u64 ib = r % NB; lt[ib]++;
                bool whiteWins = side == 0 ? isWin(c) : isLoss(c);
                if (!whiteWins) lh[ib]++;
                if (isWin(c)) { lw++; if (side == 0) lwd[c - 1]++; } else if (isLoss(c)) { ll++; if (side == 1) lwd[c - 128]++; } else ld++;
            }
            #pragma omp critical
            { n += ln; w += lw; l += ll; dr += ld; for (int i = 0; i < 128; i++) wd[i] += lwd[i]; for (u64 i = 0; i < NB; i++) { hold[i] += lh[i]; tot[i] += lt[i]; } }
        }
        printf("quiet %dv%d, %s to move: %llu positions, mover wins %llu, mover loses %llu, draw %llu; white wins by plies:", A_, B_, side ? "black" : "white", n, w, l, dr);
        for (int i = 0; i < 128; i++) if (wd[i]) printf(" %d:%llu", i, wd[i]); printf("\n");
        if (B_ == 2) {
            vector<pair<double,u64>> pr; for (u64 i = 0; i < NB; i++) if (tot[i]) pr.push_back({(double)hold[i] / tot[i], i});
            sort(pr.rbegin(), pr.rend());
            printf("  black pairs that hold most often:"); for (int i = 0; i < 10; i++) { u64 m = sets[2][pr[i].second]; printf(" %d+%d:%.2f%%", __builtin_ctzll(m) + 1, 64 - __builtin_clzll(m), 100 * pr[i].first); } printf("\n");
            printf("  least often:"); for (int i = 0; i < 6; i++) { auto& x = pr[pr.size() - 1 - i]; u64 m = sets[2][x.second]; printf(" %d+%d:%.2f%%", __builtin_ctzll(m) + 1, 64 - __builtin_clzll(m), 100 * x.first); } printf("\n");
        }
        fflush(stdout);
    }
    // optimal lines
    FILE* f = fopen(argv[4], "w"); mt19937_64 rng(7); vector<Pos> mv;
    for (int i = 0, tries = 0; i < 400 && tries < 1000000; tries++) {
        u64 id = rng() % NSLOT; unsigned char c0 = T[id]; if (!(isWin(c0) || isLoss(c0))) continue;
        int d0 = isWin(c0) ? c0 - 1 : c0 - 128; if (d0 < 3) continue;
        i++; Pos p; p.side = id & 1; u64 r = id >> 1; p.W = sets[A_][r / NB]; p.B = sets[B_][r % NB];
        fprintf(f, "%d %s", d0, show(p).c_str());
        while (p.W && p.B) {
            genMoves(p, mv); if (mv.empty()) break;
            unsigned char c = codeOf(p); bool mw = isWin(c); Pos best = mv[0]; int bd = mw ? INT_MAX : -1;
            for (auto& q : mv) { unsigned char cq = codeOf(q);
                if (mw ? !isLoss(cq) : !isWin(cq)) continue; int dq = mw ? cq - 128 : cq - 1; if (mw ? dq < bd : dq > bd) { bd = dq; best = q; } }
            p = best; fprintf(f, " %s", show(p).c_str());
        }
        fprintf(f, "\n");
    }
    fclose(f);
    return 0;
}
