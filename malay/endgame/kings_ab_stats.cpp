// Statistics on the A kings vs 2 table (A = 3 or 4) written by `./kings_ab A 2 DIR`.
// Build: g++ -O2 -fopenmp -std=c++17 -o kings_ab_stats kings_ab_stats.cpp
// Run:   ./kings_ab_stats DIR [A]   (reads DIR/kavb.bin for all classes up to Av2; A defaults to 3)
// Prints: a symmetry check of the table, results for "quiet" positions (nobody can capture),
// the black king pairs that hold best, and example drawn quiet positions.
#define main ab_main
#include "kings_ab.cpp"
#undef main
static int symSq[4][NS];
static u64 symMask(u64 m, int k) { u64 r = 0; for (; m; m &= m - 1) r |= 1ULL << symSq[k][__builtin_ctzll(m)]; return r; }
static bool hasCapture(u64 own, u64 opp) {
    vector<array<u64,3>> caps; int bestN = 0; u64 occ = own | opp;
    for (u64 m = own; m; m &= m - 1) { int s = __builtin_ctzll(m); captureRec(occ & ~(1ULL << s), opp, s, 0, 0, s, caps, bestN); if (!caps.empty()) return true; }
    return false;
}
int main(int argc, char** argv) {
    initBoard();
    int AM = argc > 2 ? atoi(argv[2]) : 3;
    for (int k = 0; k <= AM; k++) { u64 total = binom[NS][k]; sets[k].resize(total);
        for (u64 r = 0; r < total; r++) { u64 rk = r, m = 0; for (int t = k; t > 0; t--) { int s = t - 1; while (binom[s + 1][t] <= rk) s++; m |= 1ULL << s; rk -= binom[s][t]; } sets[k][r] = m; } }
    for (int s = 0; s < NS; s++) { int r = sqr[s], c = sqc[s]; symSq[0][s] = s; symSq[1][s] = idxOf[9 - r][9 - c]; symSq[2][s] = idxOf[c][r]; symSq[3][s] = idxOf[9 - c][9 - r]; }
    string dir = argv[1];
    for (int a = 0; a <= AM; a++) for (int b = 0; b <= 2; b++) {
        Cls& c = cls[a][b]; c.a = a; c.b = b; c.nb = sets[b].size(); c.n = sets[a].size() * c.nb * 2;
        c.val.resize(c.n); c.dist.resize(c.n);
        FILE* f = fopen((dir + "/k" + to_string(a) + "v" + to_string(b) + ".bin").c_str(), "rb");
        if (!f || fread(c.val.data(), 1, c.n, f) != c.n || fread(c.dist.data(), 2, c.n, f) != c.n) { fprintf(stderr, "cannot read class %dv%d\n", a, b); return 1; }
        fclose(f);
    }
    const Cls& c = cls[AM][2];
    // 1. symmetry check
    u64 bad = 0, checked = 0;
    #pragma omp parallel for reduction(+:bad,checked)
    for (long long id = 0; id < (long long)c.n; id++) {
        if (c.val[id] == INVALID) continue; Pos p = unindex(c, id);
        for (int k = 1; k < 4; k++) { Pos q{symMask(p.W, k), symMask(p.B, k), p.side}; u64 qi = indexIn(c, q); checked++; if (c.val[qi] != c.val[id] || c.dist[qi] != c.dist[id]) bad++; }
    }
    printf("symmetry check: %llu comparisons, %llu differences\n", checked, bad);
    // 2. quiet positions: no capture for either side
    for (int side = 0; side < 2; side++) {
        u64 n = 0, w = 0, l = 0, dr = 0; int maxw = 0; map<int,u64> wd;
        vector<u64> pairHold(c.nb, 0), pairTot(c.nb, 0);
        #pragma omp parallel
        {
            u64 ln = 0, lw = 0, ll = 0, ld = 0; int lmax = 0; map<int,u64> lwd; vector<u64> ph(c.nb, 0), pt(c.nb, 0);
            #pragma omp for
            for (long long id = side; id < (long long)c.n; id += 2) {
                if (c.val[id] == INVALID) continue; Pos p = unindex(c, id);
                if (hasCapture(p.W, p.B) || hasCapture(p.B, p.W)) continue;
                ln++; u64 ib = (id >> 1) % c.nb; pt[ib]++;
                bool whiteWins = (c.val[id] == WIN) == (side == 0) && c.val[id] != DRAWN;
                if (!whiteWins) ph[ib]++;
                if (c.val[id] == WIN) { lw++; if (side == 0) { lmax = max(lmax, (int)c.dist[id]); lwd[c.dist[id]]++; } }
                else if (c.val[id] == LOSS) { ll++; if (side == 1) { lmax = max(lmax, (int)c.dist[id]); lwd[c.dist[id]]++; } }
                else ld++;
            }
            #pragma omp critical
            { n += ln; w += lw; l += ll; dr += ld; maxw = max(maxw, lmax); for (auto& kv : lwd) wd[kv.first] += kv.second; for (u64 i = 0; i < c.nb; i++) { pairHold[i] += ph[i]; pairTot[i] += pt[i]; } }
        }
        printf("quiet %dv2, %s to move: %llu positions, mover wins %llu, mover loses %llu, draw %llu; white wins by plies:", AM, side ? "black" : "white", n, w, l, dr);
        for (auto& kv : wd) printf(" %d:%llu", kv.first, kv.second); printf("\n");
        vector<pair<double,u64>> pr; for (u64 i = 0; i < c.nb; i++) if (pairTot[i]) pr.push_back({(double)pairHold[i] / pairTot[i], i});
        sort(pr.rbegin(), pr.rend());
        printf("  black king pairs that hold (draw or win) most often, %s to move:\n", side ? "black" : "white");
        for (int i = 0; i < 12; i++) { u64 m = sets[2][pr[i].second]; printf("    %d %d: %.1f%%\n", __builtin_ctzll(m) + 1, 63 - __builtin_clzll(m) + 1, 100 * pr[i].first); }
        printf("  black king pairs that hold least often:\n");
        for (int i = 0; i < 6; i++) { auto& x = pr[pr.size() - 1 - i]; u64 m = sets[2][x.second]; printf("    %d %d: %.1f%%\n", __builtin_ctzll(m) + 1, 63 - __builtin_clzll(m) + 1, 100 * x.first); }
    }
    return 0;
}
