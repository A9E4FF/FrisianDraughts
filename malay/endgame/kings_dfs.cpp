// Depth-limited search for 5 attacker kings against one king, using the exact 4-king table
// (kings_retro 4 dump.bin) for every position with 4 or fewer attackers.
// Build: g++ -O2 -std=c++17 -o kings_dfs kings_dfs.cpp
// stdin: lines "A1 A2 A3 A4 A5 D" (1-based squares, attackers to move); stdout: shortest forced win in plies (odd) up to MAXD, or -1.
#define main retro_main
#include "kings_retro.cpp"
#undef main
vector<unsigned char> V; vector<unsigned short> Dd;
unordered_map<u64, pair<int,int>> memo;   // key -> (smallest depth known won, largest depth known not won)
long long nodes = 0;
static bool attWins(const Pos& p, int depth);
static u64 keyOf(const Pos& p) { return (p.A * 51 + (p.D < 0 ? 50 : p.D)) * 2 + p.side; }
static bool attWins(const Pos& p, int depth) {
    int a = __builtin_popcountll(p.A);
    if (a <= 4) {
        u64 id = index(p);
        int v = V[id], d = Dd[id];
        if (v == 0) return false;
        bool moverWins = v == 1;
        return (p.side == 0) == moverWins ? d <= depth : false;
    }
    u64 k = keyOf(p); auto it = memo.find(k);
    if (it != memo.end()) { if (depth >= it->second.first) return true; if (depth <= it->second.second) return false; }
    nodes++;
    vector<Pos> mv; genMoves(p, mv);
    bool res;
    if (!mv.empty() && depth <= 0) return false;
    if (mv.empty()) {
        u64 own = p.side == 0 ? p.A : (p.D >= 0 ? 1ULL << p.D : 0);
        res = (p.side == 0) == (own != 0);      // mover with pieces wins; without pieces loses
    } else if (p.side == 0) {
        res = false;
        for (auto& q : mv) if (attWins(q, depth - 1)) { res = true; break; }
    } else {
        res = true;
        for (auto& q : mv) if (!attWins(q, depth - 1)) { res = false; break; }
    }
    auto& e = memo.try_emplace(k, make_pair(1000, -1)).first->second;
    if (res) e.first = min(e.first, depth); else e.second = max(e.second, depth);
    return res;
}
static int winDepth(const Pos& p, int maxd) { for (int d = 0; d <= maxd; d++) if (attWins(p, d)) return d; return -1; }
int main(int argc, char** argv) {
    int maxd = argc > 2 ? atoi(argv[2]) : 9;
    initBoard(); K = 4;
    for (int n = 0; n < 64; n++) { binom[n][0] = 1; for (int k = 1; k < 8; k++) binom[n][k] = n == 0 ? 0 : binom[n - 1][k - 1] + binom[n - 1][k]; }
    base[0] = 0; for (int a = 0; a <= K; a++) base[a + 1] = base[a] + binom[NS][a] * 51 * 2;
    total = base[K + 1];
    V.resize(total); Dd.resize(total);
    FILE* f = fopen(argv[1], "rb"); if (fread(V.data(), 1, total, f) != total || fread(Dd.data(), 2, total, f) != total) return 1; fclose(f);
    string line;
    while (getline(cin, line)) {
        istringstream is(line); int x; vector<int> v; while (is >> x) v.push_back(x);
        Pos p; p.side = 0; p.A = 0; for (size_t i = 0; i + 1 < v.size(); i++) p.A |= 1ULL << (v[i] - 1); p.D = v.back() - 1;
        if (argc > 3 && string(argv[3]) == "pv") {      // print the line: attackers pick the quickest win, the lone king the slowest defence
            memo.clear(); vector<Pos> mv; Pos q = p; printf("%d", winDepth(p, maxd));
            for (int ply = 0; ply < 60; ply++) {
                printf(" %s", show(q).c_str()); genMoves(q, mv); if (mv.empty()) break;
                int bestv = q.side == 0 ? 1000 : -2; Pos nb = mv[0];
                for (auto& c : mv) { int w = winDepth(c, maxd); if (w < 0) continue; if (q.side == 0 ? w < bestv : w > bestv) { bestv = w; nb = c; } }
                q = nb;
            }
            printf("\n"); fflush(stdout); continue;
        }
        int found = -1; memo.clear(); nodes = 0;
        for (int d = 1; d <= maxd && found < 0; d += 2) if (attWins(p, d)) found = d;
        printf("%d %lld\n", found, nodes); fflush(stdout);
    }
}
