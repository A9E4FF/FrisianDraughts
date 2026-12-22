// Search profiling / regression tool for mid-game positions (14-24 pieces in total).
//
//   searchbench gen   --openings f --out pos.txt [--games 60] [--depth 6] [--seed 1] [--per-game 4]
//        plays self-play games from the openings and writes FENs with 14..24 pieces on the board
//   searchbench bench --positions pos.txt [--depth 16 | --time 1.0] [--count N] [--tt 24]
//        searches each position with a cleared TT; prints nodes, time, nps, depth, move, score,
//        a per-piece-count summary and a checksum of (move, score).  --time uses a time limit per move.
//
// Run from the scan/ folder.  Build: make -C tools searchbench
#include <algorithm>
#include <chrono>
#include <cmath>
#include <cstdio>
#include <cstdlib>
#include <fstream>
#include <iostream>
#include <map>
#include <random>
#include <string>
#include <vector>

#include "bb_comp.hpp"
#include "bb_index.hpp"
#include "bit.hpp"
#include "common.hpp"
#include "eval.hpp"
#include "fen.hpp"
#include "gen.hpp"
#include "hash.hpp"
#include "libmy.hpp"
#include "list.hpp"
#include "move.hpp"
#include "pos.hpp"
#include "score.hpp"
#include "search.hpp"
#include "tt.hpp"
#include "var.hpp"

#ifdef _WIN32 // --profile
#include <windows.h>
#include <atomic>
#include <thread>
static std::atomic<bool> Prof_Stop {false};
static std::map<unsigned long long, int> Prof;
static void profiler(HANDLE th) { // samples the instruction pointer of the main thread
   unsigned long long base = (unsigned long long) GetModuleHandle(nullptr);
   CONTEXT c;
   while (!Prof_Stop) {
      Sleep(1);
      if (SuspendThread(th) == (DWORD) -1) continue;
      c.ContextFlags = CONTEXT_CONTROL;
      bool ok = GetThreadContext(th, &c);
      ResumeThread(th);
      if (ok) Prof[c.Rip - base + 0x140000000ULL]++;
   }
}
#endif

static double now() {
   using namespace std::chrono;
   return duration<double>(steady_clock::now().time_since_epoch()).count();
}

static std::vector<std::string> read_lines(const std::string & f) {
   std::vector<std::string> v; std::ifstream in(f); std::string l;
   while (std::getline(in, l)) {
      while (!l.empty() && (l.back() == '\r' || l.back() == ' ')) l.pop_back();
      if (!l.empty()) v.push_back(l);
   }
   return v;
}

int main(int argc, char * argv[]) {
   if (argc < 2) { std::cerr << "usage: searchbench gen|bench ...\n"; return 2; }
   std::string mode = argv[1], openings, out, posfile;
   int games = 60, depth = 6, bdepth = 0, count = 1000000, tt = 24, per_game = 4;
   double tlimit = 0; std::string threads = "1"; bool quiet = false; std::string prof; unsigned seed = 1;
   for (int i = 2; i < argc; i++) {
      std::string a = argv[i];
      auto next = [&]() -> std::string { if (i + 1 >= argc) std::exit(2); return argv[++i]; };
      if (a == "--openings") openings = next();
      else if (a == "--out") out = next();
      else if (a == "--positions") posfile = next();
      else if (a == "--games") games = std::atoi(next().c_str());
      else if (a == "--per-game") per_game = std::atoi(next().c_str());
      else if (a == "--depth") { depth = bdepth = std::atoi(next().c_str()); }
      else if (a == "--time") tlimit = std::atof(next().c_str());
      else if (a == "--count") count = std::atoi(next().c_str());
      else if (a == "--tune") { if (!search_tune_set(next())) { std::cerr << "bad --tune\n"; return 2; } }
      else if (a == "--threads") threads = next();
      else if (a == "--profile") prof = next();
      else if (a == "--quiet") quiet = true;
      else if (a == "--tt") tt = std::atoi(next().c_str());
      else if (a == "--seed") seed = (unsigned) std::atoi(next().c_str());
      else { std::cerr << "unknown option " << a << "\n"; return 2; }
   }
   bit::init(); hash::init(); pos::init(); var::init();
   bb::index_init(); bb::comp_init(); ml::rand_init();
   var::set("variant", "frisian"); var::set("book", "false"); var::set("threads", threads);
   var::set("bb-size", "0"); var::set("tt-size", std::to_string(tt));
   var::update();
   bit::init();
   eval_init();
   G_TT.set_size(var::TT_Size);

   if (mode == "gen") {
      auto ops = read_lines(openings);
      std::mt19937 rng(seed);
      std::ofstream fo(out);
      std::map<int,int> hist;
      for (int g = 0; g < games; g++) {
         Pos start = pos_from_fen(ops[rng() % ops.size()]);
         std::vector<Node> nodes; nodes.reserve(500); nodes.push_back(Node(start));
         std::vector<std::string> cand;
         G_TT.clear();
         for (int ply = 0; ply < 300; ply++) {
            const Node & node = nodes.back(); const Pos & pos = node;
            if (pos::is_end(pos) || node.is_end()) break;
            int n = pos::size(pos);
            List list; gen_moves(list, pos);
            if (n >= 14 && n <= 24 && list.size() > 1 && (ply % 2 == 0)) cand.push_back(pos_fen(pos));
            if (n < 14) break;
            Move mv;
            if (list.size() == 1) mv = list[0];
            else {
               Search_Input si; si.init(); si.book = false; si.depth = Depth(depth);
               Search_Output so; search(so, node, si);
               mv = so.move;
               // some randomness so games differ
               if (rng() % 8 == 0) mv = list[rng() % list.size()];
            }
            nodes.push_back(node.succ(mv));
         }
         std::shuffle(cand.begin(), cand.end(), rng);
         for (int k = 0; k < per_game && k < (int) cand.size(); k++) {
            fo << cand[k] << "\n";
            hist[pos::size(pos_from_fen(cand[k]))]++;
         }
      }
      for (auto & kv : hist) std::fprintf(stderr, "%d pieces: %d\n", kv.first, kv.second);
      return 0;
   }

   if (mode == "stats") { // eval, eval with the other side to move, search scores at depth 4..bdepth
      auto ps = read_lines(posfile);
      if ((int) ps.size() > count) ps.resize(count);
      for (auto & fen : ps) {
         Pos pos = pos_from_fen(fen);
         if (pos::is_capture(pos) || pos::is_threat(pos)) continue;
         Pos flip(side_opp(pos.turn()), pos.wm(), pos.bm(), pos.wk(), pos.bk());
         std::printf("%d %d %d", pos::size(pos), int(eval(pos)), int(eval(flip)));
         Node node(pos);
         for (int d = 4; d <= bdepth; d++) {
            G_TT.clear();
            Search_Input si; si.init(); si.book = false; si.depth = Depth(d);
            Search_Output so; search(so, node, si);
            std::printf(" %d", int(so.score));
         }
         std::printf("\n");
      }
      return 0;
   }

   if (mode == "bench") {
      auto ps = read_lines(posfile);
      if ((int) ps.size() > count) ps.resize(count);
      struct Acc { int64 nodes = 0; double t = 0; int n = 0; double d = 0; };
      std::map<int, Acc> bucket;
      Acc total; double logt = 0; unsigned long long chk = 1469598103934665603ULL;
#ifdef _WIN32
      std::thread pt;
      if (!prof.empty()) {
         HANDLE h; DuplicateHandle(GetCurrentProcess(), GetCurrentThread(), GetCurrentProcess(), &h, 0, FALSE, DUPLICATE_SAME_ACCESS);
         timeBeginPeriod(1);
         pt = std::thread(profiler, h);
      }
#endif
      for (auto & fen : ps) {
         Pos pos = pos_from_fen(fen); Node node(pos);
         G_TT.clear();
         Search_Input si; si.init(); si.book = false;
         if (tlimit > 0) si.time = tlimit; // hard limit per position
         else si.depth = Depth(bdepth);
         Search_Output so;
         double t0 = now(); search(so, node, si); double t = now() - t0;
         int sz = pos::size(pos);
         int b = (sz - 14) / 2 * 2 + 14; // 14-15, 16-17, ...
         Acc & a = bucket[b];
         a.nodes += so.node; a.t += t; a.n++; a.d += int(so.depth);
         logt += std::log(t); total.nodes += so.node; total.t += t; total.n++; total.d += int(so.depth);
         chk = (chk ^ (unsigned long long)(unsigned)(int) so.score) * 1099511628211ULL;
         chk = (chk ^ (unsigned long long) so.move) * 1099511628211ULL;
         if (!quiet) std::printf("%s pieces=%d depth=%d nodes=%lld time=%.3f score=%d\n", fen.c_str(), sz, int(so.depth), (long long) so.node, t, int(so.score));
      }
#ifdef _WIN32
      if (pt.joinable()) { Prof_Stop = true; pt.join(); std::ofstream f(prof); for (auto & kv : Prof) f << std::hex << kv.first << " " << std::dec << kv.second << "\n"; }
#endif
      for (auto & kv : bucket)
         std::printf("pieces %2d-%2d: n=%3d  nodes=%12lld  time=%7.2fs  nps=%.2fM  avg depth=%.2f\n", kv.first, kv.first + 1,
            kv.second.n, (long long) kv.second.nodes, kv.second.t, kv.second.nodes / kv.second.t / 1e6, kv.second.d / kv.second.n);
      std::printf("TOTAL: n=%d nodes=%lld time=%.2fs nps=%.2fM avg depth=%.2f checksum=%016llx geo=%.4f\n", total.n,
         (long long) total.nodes, total.t, total.nodes / total.t / 1e6, total.d / total.n, chk, std::exp(logt / total.n));
      return 0;
   }
   return 2;
}
