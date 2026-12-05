// Pack the tables of up to AMAX white kings against 2 black kings for the explorer page:
// one code byte per index slot (0 draw or unused, 1 + d mover wins in d plies, 128 + d mover loses),
// classes 0v2 .. AMAXv2 concatenated in the kings_ab index order.  Only one position of each
// symmetry class keeps its code (the one with the smallest index among its 4 images); the others
// are 0, which compresses away.  The page maps a position to that representative before lookup.
// Build: g++ -O2 -fopenmp -std=c++17 -o kings_ab_pack kings_ab_pack.cpp
// Run:   ./kings_ab_pack DIR AMAX OUT   (reads DIR/kav2.bin)
#define main ab_main
#include "kings_ab.cpp"
#undef main
static int symSq[4][NS];
static u64 symMask(u64 m, int k) { u64 r = 0; for (; m; m &= m - 1) r |= 1ULL << symSq[k][__builtin_ctzll(m)]; return r; }
int main(int argc, char** argv) {
    initBoard();
    int AM = atoi(argv[2]);
    for (int k = 0; k <= AM; k++) { u64 total = binom[NS][k]; sets[k].resize(total);
        for (u64 r = 0; r < total; r++) { u64 rk = r, m = 0; for (int t = k; t > 0; t--) { int s = t - 1; while (binom[s + 1][t] <= rk) s++; m |= 1ULL << s; rk -= binom[s][t]; } sets[k][r] = m; } }
    for (int s = 0; s < NS; s++) { int r = sqr[s], c = sqc[s]; symSq[0][s] = s; symSq[1][s] = idxOf[9 - r][9 - c]; symSq[2][s] = idxOf[c][r]; symSq[3][s] = idxOf[9 - c][9 - r]; }
    FILE* out = fopen(argv[3], "wb"); u64 kept = 0, total = 0;
    for (int a = 0; a <= AM; a++) {
        Cls c; c.a = a; c.b = 2; c.nb = sets[2].size(); c.n = sets[a].size() * c.nb * 2;
        vector<unsigned char> val(c.n); vector<unsigned short> dist(c.n);
        FILE* f = fopen((string(argv[1]) + "/k" + to_string(a) + "v2.bin").c_str(), "rb");
        if (!f || fread(val.data(), 1, c.n, f) != c.n || fread(dist.data(), 2, c.n, f) != c.n) { fprintf(stderr, "cannot read %dv2\n", a); return 1; }
        fclose(f);
        vector<unsigned char> code(c.n, 0);
        #pragma omp parallel for reduction(+:kept)
        for (long long id = 0; id < (long long)c.n; id++) {
            unsigned char v = val[id]; if (v != WIN && v != LOSS && v != DRAWN) continue;
            Pos p = unindex(c, id); if (p.W & p.B) continue;
            bool canon = true;
            for (int k = 1; k < 4 && canon; k++) { Pos q{symMask(p.W, k), symMask(p.B, k), p.side}; if (indexIn(c, q) < (u64)id) canon = false; }
            if (!canon) continue;
            kept++;
            if (v == WIN) code[id] = 1 + dist[id]; else if (v == LOSS) code[id] = 128 + dist[id];
        }
        fwrite(code.data(), 1, c.n, out); total += c.n;
    }
    fclose(out);
    fprintf(stderr, "%llu slots written, %llu canonical positions kept\n", total, kept);
}
