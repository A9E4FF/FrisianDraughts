// Malay kings endgames: desktop explorer.
// One program that (1) builds the endgame tables on this computer, (2) serves the explorer page
// on http://127.0.0.1:PORT and answers table lookups, (3) opens the page in the default browser.
// Tables are written next to the program in tables/kAvB.code: one byte per index slot
// (0 draw, 1 + d side to move wins in d plies, 128 + d side to move loses, 255 invalid),
// index order as in kings_ab.cpp.  The solver is the low-memory method of kings_ab_big.cpp,
// applied to every material class in turn.
//
// Linux:   g++ -O3 -fopenmp -std=c++17 -pthread -o malay_endgames endgame_app.cpp
// Windows: x86_64-w64-mingw32-g++-posix -O3 -fopenmp -std=c++17 -static -o MalayEndgames.exe endgame_app.cpp -lws2_32 -lshell32
// Needs app_page.h (the page, made by make_app_page.py).
#ifdef _WIN32
#define WIN32_LEAN_AND_MEAN
#include <winsock2.h>
#include <ws2tcpip.h>
#include <windows.h>
#include <shellapi.h>
typedef SOCKET sock_t;
#define CLOSESOCK closesocket
#define FSEEK _fseeki64
#else
#include <sys/socket.h>
#include <netinet/in.h>
#include <arpa/inet.h>
#include <unistd.h>
#include <sys/stat.h>
typedef int sock_t;
#define CLOSESOCK close
#define INVALID_SOCKET (-1)
#define FSEEK fseeko
#endif
#define main ab_main
#include "../kings_ab.cpp"
#undef main
#include <atomic>
#include <thread>
#include <mutex>
#include "app_page.h"

static string tableDir;
static const int MAXA = 6, MAXB = 2;

// ---------- status shared with the web page ----------
static std::mutex stMx;
static string stBuild = "idle", stMsg = "", stLog = "";
static std::atomic<bool> building{false};
static void setMsg(const string& m) { std::lock_guard<std::mutex> g(stMx); stMsg = m; fprintf(stderr, "%s\n", m.c_str()); }
static void addLog(const string& m) { std::lock_guard<std::mutex> g(stMx); stLog += m + "\n"; fprintf(stderr, "%s\n", m.c_str()); }

static string fileOf(int a, int b) { return tableDir + "/k" + to_string(a) + "v" + to_string(b) + ".code"; }
static u64 slots(int a, int b) { return binom[NS][a] * binom[NS][b] * 2; }
static bool haveTable(int a, int b) {
    FILE* f = fopen(fileOf(a, b).c_str(), "rb"); if (!f) return false;
    FSEEK(f, 0, SEEK_END);
#ifdef _WIN32
    long long n = _ftelli64(f);
#else
    long long n = ftello(f);
#endif
    fclose(f); return n == (long long)slots(a, b);
}

// ---------- solver (low-memory, as kings_ab_big.cpp) ----------
static vector<unsigned char> mem[MAXA + 1][MAXB + 1];   // smaller classes during a build
static unsigned char* T; static int A_, B_; static u64 NB_, NSLOT_;
static std::atomic<u64>* cand;
static inline unsigned char codeOf(const Pos& q) {
    int a = __builtin_popcountll(q.W), b = __builtin_popcountll(q.B);
    if (a == A_ && b == B_) return T[(rankSet(q.W) * NB_ + rankSet(q.B)) * 2 + q.side];
    return mem[a][b][(rankSet(q.W) * binom[NS][b] + rankSet(q.B)) * 2 + q.side];
}
static inline bool isWin(unsigned char c) { return c >= 1 && c < 128; }
static inline bool isLoss(unsigned char c) { return c >= 128 && c < 254; }

static bool loadMem(int a, int b) {
    if (!mem[a][b].empty()) return true;
    FILE* f = fopen(fileOf(a, b).c_str(), "rb"); if (!f) return false;
    mem[a][b].resize(slots(a, b));
    u64 n = slots(a, b), got = 0;
    while (got < n) { size_t r = fread(mem[a][b].data() + got, 1, min<u64>(n - got, 1 << 26), f); if (!r) break; got += r; }
    fclose(f); return got == n;
}

static bool solveOne(int a, int b) {
    A_ = a; B_ = b; NB_ = binom[NS][b]; NSLOT_ = slots(a, b);
    for (int x = 0; x <= a; x++) for (int y = 0; y <= b; y++) if (!(x == a && y == b))
        if (!loadMem(x, y)) { addLog("missing table " + to_string(x) + "v" + to_string(y)); return false; }
    T = (unsigned char*)malloc(NSLOT_);
    u64 nw = (NSLOT_ + 63) / 64; cand = new (std::nothrow) std::atomic<u64>[nw];
    if (!T || !cand) { addLog("not enough memory for " + to_string(a) + "v" + to_string(b)); free(T); delete[] cand; return false; }
    for (u64 i = 0; i < nw; i++) cand[i].store(0, std::memory_order_relaxed);
    string name = to_string(a) + " vs " + to_string(b);
    setMsg("Solving " + name + ": first pass over " + to_string(NSLOT_) + " slots");
    int maxCap = 0;
    #pragma omp parallel reduction(max:maxCap)
    {
        vector<Pos> mv;
        #pragma omp for schedule(dynamic, 16)
        for (long long ia = 0; ia < (long long)sets[a].size(); ia++)
            for (u64 ib = 0; ib < NB_; ib++) for (int side = 0; side < 2; side++) {
                u64 id = ((u64)ia * NB_ + ib) * 2 + side;
                Pos p{sets[a][ia], sets[b][ib], side};
                if ((p.W & p.B) || (a == 0 && b == 0)) { T[id] = 255; continue; }
                u64 own = side == 0 ? p.W : p.B, opp = side == 0 ? p.B : p.W;
                if (!own) { T[id] = 128; continue; }
                if (!opp) { T[id] = 1; continue; }
                bool cap = genMoves(p, mv);
                if (mv.empty()) { T[id] = 1; continue; }
                if (!cap) { T[id] = 0; continue; }
                int bw = INT_MAX, wl = -1; bool open = false;
                for (auto& q : mv) { unsigned char c = codeOf(q); if (isLoss(c)) bw = min(bw, c - 128); else if (isWin(c)) wl = max(wl, c - 1); else open = true; }
                if (bw != INT_MAX) { T[id] = 1 + bw + 1; maxCap = max(maxCap, bw + 1); }
                else if (!open) { T[id] = 128 + wl + 1; maxCap = max(maxCap, wl + 1); }
                else T[id] = 254;
            }
    }
    for (int d = 0; d < 126; d++) {
        setMsg("Solving " + name + ": distance " + to_string(d) + " (most tables end before 70)");
        u64 found = 0;
        #pragma omp parallel reduction(+:found)
        {
            #pragma omp for schedule(dynamic, 1 << 16)
            for (long long id = 0; id < (long long)NSLOT_; id++) {
                unsigned char c = T[id];
                if (c != 1 + d && c != 128 + d) continue;
                found++;
                Pos ch; ch.side = id & 1; u64 r = (u64)id >> 1; ch.W = sets[a][r / NB_]; ch.B = sets[b][r % NB_];
                if (!ch.W || !ch.B) continue;
                int ps = 1 - ch.side; u64 mover = ps == 0 ? ch.W : ch.B, occ = ch.W | ch.B;
                for (u64 m = mover; m; m &= m - 1) {
                    int t0 = __builtin_ctzll(m);
                    for (int dd = 0; dd < 8; dd++) for (int k = 0; ray[t0][dd][k] >= 0 && !((occ >> ray[t0][dd][k]) & 1); k++) {
                        Pos pr = ch; pr.side = ps; u64 nm = (mover & ~(1ULL << t0)) | (1ULL << ray[t0][dd][k]);
                        if (ps == 0) pr.W = nm; else pr.B = nm;
                        u64 pi = (rankSet(pr.W) * NB_ + rankSet(pr.B)) * 2 + pr.side;
                        if (T[pi]) continue;
                        if (c >= 128) T[pi] = 1 + d + 1;
                        else cand[pi >> 6].fetch_or(1ULL << (pi & 63), std::memory_order_relaxed);
                    }
                }
            }
        }
        #pragma omp parallel
        {
            vector<Pos> mv;
            #pragma omp for schedule(dynamic, 1 << 10)
            for (long long w = 0; w < (long long)nw; w++) {
                u64 bits = cand[w].exchange(0, std::memory_order_relaxed);
                for (; bits; bits &= bits - 1) {
                    u64 id = (u64)w * 64 + __builtin_ctzll(bits);
                    if (T[id]) continue;
                    Pos p; p.side = id & 1; u64 r = id >> 1; p.W = sets[a][r / NB_]; p.B = sets[b][r % NB_];
                    genMoves(p, mv); bool all = true;
                    for (auto& q : mv) { unsigned char c = codeOf(q); if (!(isWin(c) && c - 1 <= d)) { all = false; break; } }
                    if (all) T[id] = 128 + d + 1;
                }
            }
        }
        if (found == 0 && d > maxCap) break;
    }
    #pragma omp parallel for
    for (long long id = 0; id < (long long)NSLOT_; id++) if (T[id] == 254) T[id] = 0;
    string tmp = fileOf(a, b) + ".tmp";
    FILE* f = fopen(tmp.c_str(), "wb"); bool ok = f != nullptr;
    for (u64 off = 0; ok && off < NSLOT_; off += 1 << 26) ok = fwrite(T + off, 1, min<u64>(NSLOT_ - off, 1 << 26), f) == min<u64>(NSLOT_ - off, 1 << 26);
    if (f) fclose(f);
    free(T); delete[] cand; T = nullptr;
    if (!ok) { addLog("could not write " + tmp + " (disk full?)"); remove(tmp.c_str()); return false; }
    remove(fileOf(a, b).c_str());
    rename(tmp.c_str(), fileOf(a, b).c_str());
    return true;
}

static vector<pair<int,int>> planFor(const string& what) {
    vector<pair<int,int>> v;
    if (what == "basic") { for (int t = 0; t <= 6; t++) for (int a = 0; a <= 5; a++) { int b = t - a; if (b < 0 || b > 2) continue; if (a == 5 && b == 2) continue; v.push_back({a, b}); } }
    else if (what == "5v2") v.push_back({5, 2});
    else if (what == "6v1") { v.push_back({6, 0}); v.push_back({6, 1}); }
    return v;
}
static void buildJob(string what) {
    auto t0 = chrono::steady_clock::now();
    bool ok = true;
    for (auto [a, b] : planFor(what)) {
        if (haveTable(a, b)) continue;
        if (!solveOne(a, b)) { ok = false; break; }
        addLog("table " + to_string(a) + " vs " + to_string(b) + " done (" + to_string((int)chrono::duration<double>(chrono::steady_clock::now() - t0).count()) + " s)");
    }
    for (auto& r : mem) for (auto& m : r) vector<unsigned char>().swap(m);
    setMsg(ok ? "Ready" : "Build stopped, see the log");
    { std::lock_guard<std::mutex> g(stMx); stBuild = "idle"; }
    building = false;
}
static bool startBuild(const string& what) {
    if (planFor(what).empty()) return false;
    bool exp = false; if (!building.compare_exchange_strong(exp, true)) return false;
    { std::lock_guard<std::mutex> g(stMx); stBuild = what; }
    std::thread(buildJob, what).detach();
    return true;
}

// ---------- lookups for the page ----------
static std::mutex lkMx;
static FILE* open_[MAXA + 1][MAXB + 1];
static int lookup(u64 W, u64 B, int side) {   // code, or -1 if no table
    int a = __builtin_popcountll(W), b = __builtin_popcountll(B);
    if (a > MAXA || b > MAXB || (W & B)) return -1;
    std::lock_guard<std::mutex> g(lkMx);
    if (!open_[a][b]) { if (!haveTable(a, b)) return -1; open_[a][b] = fopen(fileOf(a, b).c_str(), "rb"); if (!open_[a][b]) return -1; }
    u64 id = (rankSet(W) * binom[NS][b] + rankSet(B)) * 2 + side;
    FSEEK(open_[a][b], (long long)id, SEEK_SET); int c = fgetc(open_[a][b]);
    return c == EOF ? -1 : c;
}

static u64 physMemGB() {
#ifdef _WIN32
    MEMORYSTATUSEX ms; ms.dwLength = sizeof ms; if (GlobalMemoryStatusEx(&ms)) return ms.ullTotalPhys >> 30; return 0;
#else
    long pages = sysconf(_SC_PHYS_PAGES), ps = sysconf(_SC_PAGE_SIZE); return (u64)pages * ps >> 30;
#endif
}

static string statusJson() {
    string s = "{\"tables\":{";
    bool first = true;
    for (int a = 1; a <= MAXA; a++) for (int b = 1; b <= MAXB; b++) {
        if (a + b > 7 || (a == 6 && b == 2)) continue;
        s += string(first ? "" : ",") + "\"" + to_string(a) + "v" + to_string(b) + "\":" + (haveTable(a, b) ? "true" : "false"); first = false;
    }
    std::lock_guard<std::mutex> g(stMx);
    auto esc = [](const string& x) { string o; for (char c : x) { if (c == '"' || c == '\\') o += '\\'; if (c == '\n') { o += "\\n"; continue; } o += c; } return o; };
    s += "},\"building\":\"" + stBuild + "\",\"msg\":\"" + esc(stMsg) + "\",\"log\":\"" + esc(stLog) + "\",\"ramGB\":" + to_string(physMemGB()) + ",\"threads\":" + to_string(omp_get_max_threads()) + "}";
    return s;
}

// query: positions separated by '|', each "w1.w2._b1.b2._side" with 1-based squares
static string evalJson(const string& q) {
    string out = "["; size_t i = 0; bool first = true;
    while (i <= q.size()) {
        size_t j = q.find('|', i); if (j == string::npos) j = q.size();
        string item = q.substr(i, j - i); i = j + 1;
        if (item.empty()) { if (j >= q.size()) break; continue; }
        u64 W = 0, B = 0; int part = 0, side = 0; long num = 0; bool innum = false;
        for (size_t k = 0; k <= item.size(); k++) {
            char c = k < item.size() ? item[k] : '_';
            if (c >= '0' && c <= '9') { num = num * 10 + (c - '0'); innum = true; continue; }
            if (innum && num >= 1 && num <= 50) { if (part == 0) W |= 1ULL << (num - 1); else if (part == 1) B |= 1ULL << (num - 1); else side = num & 1; }
            else if (innum && part == 2) side = num & 1;
            num = 0; innum = false;
            if (c == '_') part++;
        }
        out += string(first ? "" : ",") + to_string(lookup(W, B, side)); first = false;
        if (j >= q.size()) break;
    }
    return out + "]";
}

// ---------- tiny HTTP server ----------
static void sendAll(sock_t s, const string& d) { size_t o = 0; while (o < d.size()) { int n = send(s, d.data() + o, (int)min<size_t>(d.size() - o, 1 << 20), 0); if (n <= 0) return; o += n; } }
static void reply(sock_t s, const string& type, const string& body, int code = 200) {
    string h = "HTTP/1.1 " + to_string(code) + (code == 200 ? " OK" : " Error") + "\r\nContent-Type: " + type + "\r\nContent-Length: " + to_string(body.size()) + "\r\nCache-Control: no-store\r\nConnection: close\r\n\r\n";
    sendAll(s, h + body);
}
static void handle(sock_t c) {
    string req; char buf[65536];
    while (req.find("\r\n\r\n") == string::npos && req.size() < (1 << 20)) { int n = recv(c, buf, sizeof buf, 0); if (n <= 0) break; req.append(buf, n); }
    size_t he = req.find("\r\n\r\n"); if (he == string::npos) { CLOSESOCK(c); return; }
    size_t cl = 0; { size_t p = req.find("Content-Length:"); if (p == string::npos) p = req.find("content-length:"); if (p != string::npos && p < he) cl = strtoul(req.c_str() + p + 15, nullptr, 10); }
    while (req.size() < he + 4 + cl && req.size() < (8 << 20)) { int n = recv(c, buf, sizeof buf, 0); if (n <= 0) break; req.append(buf, n); }
    string body = req.substr(he + 4);
    string line = req.substr(0, req.find("\r\n"));
    string method = line.substr(0, line.find(' ')), path = line.substr(line.find(' ') + 1); path = path.substr(0, path.find(' '));
    // only answer pages from this machine's browser
    if (path == "/" || path == "/index.html") reply(c, "text/html; charset=utf-8", string((const char*)APP_PAGE, APP_PAGE_LEN));
    else if (path == "/api/status") reply(c, "application/json", statusJson());
    else if (path == "/api/eval" && method == "POST") reply(c, "application/json", evalJson(body));
    else if (path.rfind("/api/build?what=", 0) == 0 && method == "POST") reply(c, "application/json", startBuild(path.substr(16)) ? "{\"ok\":true}" : "{\"ok\":false}");
    else if (path == "/favicon.ico") reply(c, "image/svg+xml", "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 10 10'><circle cx='5' cy='5' r='4.5' fill='#fff' stroke='#000'/></svg>");
    else reply(c, "text/plain", "not found", 404);
    CLOSESOCK(c);
}

int main(int argc, char** argv) {
    initBoard();
    for (int k = 0; k <= MAXA; k++) { u64 total = binom[NS][k]; sets[k].resize(total);
        for (u64 r = 0; r < total; r++) { u64 rk = r, m = 0; for (int t = k; t > 0; t--) { int s = t - 1; while (binom[s + 1][t] <= rk) s++; m |= 1ULL << s; rk -= binom[s][t]; } sets[k][r] = m; } }
    string exe = argv[0]; size_t sl = exe.find_last_of("/\\");
    tableDir = (sl == string::npos ? string(".") : exe.substr(0, sl)) + "/tables";
#ifdef _WIN32
    CreateDirectoryA(tableDir.c_str(), nullptr);
    WSADATA wd; WSAStartup(MAKEWORD(2, 2), &wd);
#else
    mkdir(tableDir.c_str(), 0755);
#endif
    if (argc > 2 && string(argv[1]) == "--build") { startBuild(argv[2]); while (building) std::this_thread::sleep_for(chrono::milliseconds(500)); return 0; }
    sock_t ls = socket(AF_INET, SOCK_STREAM, 0);
    sockaddr_in addr{}; addr.sin_family = AF_INET; addr.sin_addr.s_addr = htonl(INADDR_LOOPBACK);
    int port = 8765;
    for (; port < 8800; port++) { addr.sin_port = htons(port); if (::bind(ls, (sockaddr*)&addr, sizeof addr) == 0) break; }
    if (port == 8800 || listen(ls, 16) != 0) { fprintf(stderr, "Could not open a local port.\n"); return 1; }
    string url = "http://127.0.0.1:" + to_string(port) + "/";
    printf("Malay kings endgames\nTables folder: %s\nOpen %s in your browser (it should open by itself).\nClose this window to quit.\n\n", tableDir.c_str(), url.c_str());
    fflush(stdout);
    if (!haveTable(4, 2) || !haveTable(5, 1)) { addLog("Building the basic tables (about 5 to 15 minutes, about 1 GB of memory, 0.9 GB of disk). The page already works and uses each table as soon as it is finished."); startBuild("basic"); }
    else setMsg("Ready");
    if (!(argc > 1 && string(argv[1]) == "--no-browser")) {
#ifdef _WIN32
        ShellExecuteA(nullptr, "open", url.c_str(), nullptr, nullptr, SW_SHOWNORMAL);
#else
        if (system(("xdg-open " + url + " >/dev/null 2>&1 &").c_str())) {}
#endif
    }
    while (true) {
        sock_t c = accept(ls, nullptr, nullptr);
        if (c == INVALID_SOCKET) continue;
        std::thread(handle, c).detach();
    }
}
