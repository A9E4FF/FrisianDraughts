// Retrograde analysis of kings-only Malay endgames: K attacker kings (side W) against
// one defender king (side B) on the 10x10 board.  Rules as in malay_ref.py: gap capture
// (a king needs an empty square between itself and the target, lands anywhere beyond),
// kings move along diagonals and rows/columns, capture is mandatory and maximal (all
// kings, so the most captured pieces), club rule (stuck side with pieces wins, a side
// without pieces loses).  No men, so the three-quiet-move limit does not apply.
//
// Build: g++ -O2 -std=c++17 -o kings_retro kings_retro.cpp
// Run:   ./kings_retro K [dump.bin]
#include <bits/stdc++.h>
using namespace std;
typedef unsigned long long u64;
typedef unsigned int u32;
static const int N = 10, NS = 50;
int sqr[NS], sqc[NS];
int idxOf[N][N];
int dirs[8][2] = {{-1,-1},{-1,1},{1,-1},{1,1},{-2,0},{2,0},{0,-2},{0,2}};
int ray[NS][8][12];   // squares along each ray, -1 terminated
int K;

void initBoard() {
    int n = 0;
    memset(idxOf, -1, sizeof idxOf);
    for (int r = 0; r < N; r++) for (int c = 0; c < N; c++) if ((r + c) % 2 == 1) { sqr[n] = r; sqc[n] = c; idxOf[r][c] = n++; }
    for (int s = 0; s < NS; s++) for (int d = 0; d < 8; d++) {
        int k = 0, r = sqr[s] + dirs[d][0], c = sqc[s] + dirs[d][1];
        while (r >= 0 && r < N && c >= 0 && c < N && (r + c) % 2 == 1) { ray[s][d][k++] = idxOf[r][c]; r += dirs[d][0]; c += dirs[d][1]; }
        ray[s][d][k] = -1;
    }
}

struct Pos { u64 A; int D; int side; };   // A: attacker bitmask, D: defender square or -1; side 0 = W (attackers), 1 = B
typedef pair<u64,int> MoveRes;           // (new own mask, ...) unused

// generate successors of a position; returns number of legal moves, fills out[] with (A', D', side')
struct Succ { u64 A; int D; };

static void captureRec(u64 occ, u64 ownOther, u64 enemyAll, int at, u64 taken, int ncap, int start,
                       vector<array<u64,3>>& out, int& bestN, u64 ownMask) {
    // occ: all occupied squares with the start lifted (captured pieces stay)
    bool found = false;
    for (int d = 0; d < 8; d++) {
        int k = 0;
        while (ray[at][d][k] >= 0 && !((occ >> ray[at][d][k]) & 1)) k++;
        if (ray[at][d][k] < 0) continue;
        if (k == 0) continue;                       // adjacent piece: no gap
        int over = ray[at][d][k];
        if (!((enemyAll >> over) & 1)) continue;    // own piece
        if ((taken >> over) & 1) continue;          // already captured
        for (int j = k + 1; ray[at][d][j] >= 0 && !((occ >> ray[at][d][j]) & 1); j++) {
            found = true;
            captureRec(occ, ownOther, enemyAll, ray[at][d][j], taken | (1ULL << over), ncap + 1, start, out, bestN, ownMask);
        }
    }
    if (!found && ncap > 0) {
        if (ncap > bestN) { bestN = ncap; out.clear(); }
        if (ncap == bestN) out.push_back({(u64)start, (u64)at, taken});
    }
}

// all legal moves for the side to move, as resulting positions
static void genMoves(const Pos& p, vector<Pos>& res) {
    res.clear();
    u64 own = p.side == 0 ? p.A : (p.D >= 0 ? 1ULL << p.D : 0);
    u64 opp = p.side == 0 ? (p.D >= 0 ? 1ULL << p.D : 0) : p.A;
    u64 occ = own | opp;
    vector<array<u64,3>> caps; int bestN = 0;
    for (u64 m = own; m; m &= m - 1) {
        int s = __builtin_ctzll(m);
        u64 work = occ & ~(1ULL << s);
        captureRec(work, own & ~(1ULL << s), opp, s, 0, 0, s, caps, bestN, own);
    }
    set<array<u64,3>> seen;
    if (!caps.empty()) {
        for (auto& c : caps) {
            if (!seen.insert(c).second) continue;
            u64 newOwn = (own & ~(1ULL << c[0])) | (1ULL << c[1]);
            u64 newOpp = opp & ~c[2];
            Pos q; q.side = 1 - p.side;
            if (p.side == 0) { q.A = newOwn; q.D = newOpp ? __builtin_ctzll(newOpp) : -1; }
            else { q.A = newOpp; q.D = newOwn ? __builtin_ctzll(newOwn) : -1; }
            res.push_back(q);
        }
        return;
    }
    for (u64 m = own; m; m &= m - 1) {
        int s = __builtin_ctzll(m);
        for (int d = 0; d < 8; d++) for (int k = 0; ray[s][d][k] >= 0 && !((occ >> ray[s][d][k]) & 1); k++) {
            int t = ray[s][d][k];
            u64 newOwn = (own & ~(1ULL << s)) | (1ULL << t);
            Pos q; q.side = 1 - p.side;
            if (p.side == 0) { q.A = newOwn; q.D = p.D; } else { q.A = p.A; q.D = t; }
            res.push_back(q);
        }
    }
}

// ranking
u64 binom[64][8];
u64 base[8];      // base[a] = start of block for attacker count a
u64 total;
static inline u64 rankA(u64 A) {
    u64 r = 0; int i = 1;
    for (u64 m = A; m; m &= m - 1, i++) r += binom[__builtin_ctzll(m)][i];
    return r;
}
static inline u64 index(const Pos& p) {
    int a = __builtin_popcountll(p.A);
    return base[a] + (rankA(p.A) * 51 + (p.D < 0 ? 50 : p.D)) * 2 + p.side;
}
static Pos unindex(u64 id) {
    int a = 0; while (a < K && id >= base[a + 1]) a++;
    u64 r = id - base[a]; Pos p; p.side = r & 1; r >>= 1;
    int d = r % 51; p.D = d == 50 ? -1 : d; u64 rk = r / 51;
    u64 A = 0;
    for (int i = a; i >= 1; i--) { int s = i - 1; while (binom[s + 1][i] <= rk) s++; A |= 1ULL << s; rk -= binom[s][i]; }
    p.A = A; return p;
}

static string show(const Pos& p) {
    string r = p.side ? "B:" : "W:";
    for (u64 m = p.A; m; m &= m - 1) r += to_string(__builtin_ctzll(m) + 1) + ",";
    r += p.D >= 0 ? "d" + to_string(p.D + 1) : "d-";
    return r;
}

int main(int argc, char** argv) {
    initBoard();
    if (argc > 1 && string(argv[1]) == "moves") {   // stdin: "side D a1 a2 ..." with 1-based squares, D=0 none
        int side, d; string line;
        while (getline(cin, line)) {
            istringstream is(line); if (!(is >> side >> d)) continue;
            Pos p; p.side = side; p.D = d - 1; p.A = 0; int x; while (is >> x) p.A |= 1ULL << (x - 1);
            vector<Pos> mv; genMoves(p, mv);
            vector<string> outs; for (auto& q : mv) outs.push_back(show(q));
            sort(outs.begin(), outs.end()); outs.erase(unique(outs.begin(), outs.end()), outs.end());
            printf("%zu", outs.size()); for (auto& o : outs) printf(" %s", o.c_str()); printf("\n");
        }
        return 0;
    }
    K = argc > 1 ? atoi(argv[1]) : 2;
    for (int n = 0; n < 64; n++) { binom[n][0] = 1; for (int k = 1; k < 8; k++) binom[n][k] = n == 0 ? 0 : binom[n - 1][k - 1] + binom[n - 1][k]; }
    base[0] = 0; for (int a = 0; a <= K; a++) base[a + 1] = base[a] + binom[NS][a] * 51 * 2;
    total = base[K + 1];
    fprintf(stderr, "K=%d: %llu index slots\n", K, total);
    vector<u32> off(total + 1, 0);
    vector<u32> succ;
    vector<char> valid(total, 0);
    succ.reserve(total * 8);
    vector<Pos> mv;
    u64 nstates = 0;
    for (u64 id = 0; id < total; id++) {
        off[id] = succ.size();
        Pos p = unindex(id);
        if (p.D >= 0 && ((p.A >> p.D) & 1)) continue;
        int a = __builtin_popcountll(p.A);
        if (a == 0 && p.D < 0) continue;
        valid[id] = 1; nstates++;
        genMoves(p, mv);
        for (auto& q : mv) succ.push_back((u32)index(q));
    }
    off[total] = succ.size();
    fprintf(stderr, "states %llu, edges %zu\n", nstates, succ.size());
    // dedupe not needed for correctness of win propagation if counts are on distinct edges; use edge count
    vector<u32> pc(total + 1, 0);
    for (size_t i = 0; i < succ.size(); i++) pc[succ[i] + 1]++;
    for (u64 i = 0; i < total; i++) pc[i + 1] += pc[i];
    vector<u32> pred(succ.size());
    { vector<u32> fill(pc.begin(), pc.end() - 1);
      for (u64 id = 0; id < total; id++) for (u32 e = off[id]; e < off[id + 1]; e++) pred[fill[succ[e]]++] = (u32)id; }
    // value: 0 unresolved, 1 mover wins, 2 mover loses ; dist in plies
    vector<unsigned char> val(total, 0); vector<unsigned short> dist(total, 0);
    vector<u32> cnt(total, 0), q; q.reserve(total);
    for (u64 id = 0; id < total; id++) if (valid[id]) {
        cnt[id] = off[id + 1] - off[id];
        if (cnt[id] == 0) {
            Pos p = unindex(id);
            u64 own = p.side == 0 ? p.A : (p.D >= 0 ? 1ULL << p.D : 0);
            val[id] = own ? 1 : 2; dist[id] = 0; q.push_back((u32)id);
        }
    }
    for (size_t h = 0; h < q.size(); h++) {
        u32 t = q[h];
        for (u32 e = pc[t]; e < pc[t + 1]; e++) {
            u32 s = pred[e];
            if (val[s]) continue;
            if (val[t] == 2) { val[s] = 1; dist[s] = dist[t] + 1; q.push_back(s); }
            else if (--cnt[s] == 0) { val[s] = 2; dist[s] = dist[t] + 1; q.push_back(s); } // BFS order: last resolved successor has max dist
        }
    }
    // statistics for the full K-king block
    for (int side = 0; side < 2; side++) {
        u64 tot = 0, win = 0, loss = 0, draw = 0; map<int,u64> wd, ld;
        for (u64 id = base[K]; id < total; id++) if (valid[id]) {
            Pos p = unindex(id); if (p.D < 0 || p.side != side) continue;
            tot++;
            if (val[id] == 1) { win++; wd[dist[id]]++; } else if (val[id] == 2) { loss++; ld[dist[id]]++; } else draw++;
        }
        printf("K=%d %s to move: positions %llu, mover wins %llu, mover loses %llu, draw %llu\n", K, side == 0 ? "attackers" : "defender", tot, win, loss, draw);
        printf("  mover wins by plies:"); for (auto& kv : wd) printf(" %d:%llu", kv.first, kv.second); printf("\n");
        printf("  mover loses by plies:"); for (auto& kv : ld) printf(" %d:%llu", kv.first, kv.second); printf("\n");
    }
    {   // defender to move, split by whether the defender has a capture
        u64 nc = 0, ncWin = 0, ncLoss = 0, ncDraw = 0, cap = 0, capWin = 0, capLoss = 0, capDraw = 0;
        for (u64 id = base[K]; id < total; id++) if (valid[id]) {
            Pos p = unindex(id); if (p.D < 0 || p.side != 1) continue;
            genMoves(p, mv);
            bool isCap = !mv.empty() && __builtin_popcountll(mv[0].A) < K;
            if (isCap) { cap++; if (val[id] == 1) capWin++; else if (val[id] == 2) capLoss++; else capDraw++; }
            else { nc++; if (val[id] == 1) ncWin++; else if (val[id] == 2) ncLoss++; else ncDraw++; }
        }
        printf("K=%d defender to move WITH a capture: %llu positions (defender wins %llu, loses %llu, draw %llu)\n", K, cap, capWin, capLoss, capDraw);
        printf("K=%d defender to move, quiet moves only: %llu positions (defender wins %llu, loses %llu, draw %llu)\n", K, nc, ncWin, ncLoss, ncDraw);
        // draws with the attackers to move
        int shown = 0; mt19937_64 rng(1);
        printf("sample draws with attackers to move:\n");
        vector<u64> ds; for (u64 id = base[K]; id < total; id++) if (valid[id] && val[id] == 0) { Pos p = unindex(id); if (p.side == 0 && p.D >= 0) ds.push_back(id); }
        for (int i = 0; i < 12 && !ds.empty(); i++) { u64 id = ds[rng() % ds.size()]; printf("  %s\n", show(unindex(id)).c_str()); }
    }
    if (getenv("PVSAMPLES")) {   // principal variations from random won positions (attackers to move), for replay in the Python reference
        FILE* f = fopen(getenv("PVSAMPLES"), "w"); mt19937_64 rng(7);
        vector<u64> ws; for (u64 id = base[K]; id < total; id++) if (valid[id] && val[id] == 1 && dist[id] >= 3) { Pos p = unindex(id); if (p.side == 0) ws.push_back(id); }
        for (int i = 0; i < 400 && !ws.empty(); i++) {
            u64 id = ws[rng() % ws.size()]; Pos p = unindex(id); int d0 = dist[id];
            fprintf(f, "%d %s", d0, show(p).c_str());
            while (true) {
                u64 cid = index(p); genMoves(p, mv); if (mv.empty()) break;
                // winner picks the move with the smallest distance, loser the largest
                bool moverWins = val[cid] == 1; Pos best = mv[0]; int bd = moverWins ? 99999 : -1;
                for (auto& q : mv) { u64 qi = index(q); if (moverWins ? val[qi] != 2 : val[qi] != 1) continue; int dq = dist[qi]; if (moverWins ? (dq < bd) : (dq > bd)) { bd = dq; best = q; } }
                p = best; fprintf(f, " %s", show(p).c_str());
            }
            fprintf(f, "\n");
        }
        fclose(f);
    }
    if (argc > 2) { FILE* f = fopen(argv[2], "wb"); fwrite(val.data(), 1, total, f); fwrite(dist.data(), 2, total, f); fclose(f); }
    return 0;
}
