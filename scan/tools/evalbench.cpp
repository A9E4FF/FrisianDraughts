// Evaluation speed and regression tool.
//
//   evalbench eval   --openings f [--positions N] [--seed S] [--dump out.bin] [--compare ref.bin]
//        collects positions from random playouts of the openings, evaluates them all,
//        optionally writes / compares every score (must be identical), reports evals per second
//   evalbench nncheck [--positions N] [--seed S]
//        random bit boards: fast evaluation against the plain forward pass, bit for bit
//   evalbench search --openings f [--count N] [--depth D] [--tt 22]
//        fixed-depth searches of the first N openings: nodes, time, nps, checksum of (move, score, nodes)
//
// Run from the scan/ folder (needs scan.ini, data/).  Build: see scan/tools/Makefile.

#include <algorithm>
#include <chrono>
#include <cstdint>
#include <cstdio>
#include <cmath>
#include <cstdlib>
#include <cstring>
#include <fstream>
#include <iostream>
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
#include "nnet.hpp"

static double now() {
   using namespace std::chrono;
   return duration<double>(steady_clock::now().time_since_epoch()).count();
}

int main(int argc, char * argv[]) {

   if (argc < 2) { std::cerr << "usage: evalbench eval|search ...\n"; return 2; }
   std::string mode = argv[1];
   std::string openings_file, dump, compare;
   bool split = false; int positions = 200000, count = 20, depth = 10, tt = 22, reps = 5;
   unsigned seed = 1;

   for (int i = 2; i < argc; i++) {
      std::string a = argv[i];
      auto next = [&]() -> std::string { if (i + 1 >= argc) std::exit(2); return argv[++i]; };
      if (a == "--openings") openings_file = next();
      else if (a == "--positions") positions = std::atoi(next().c_str());
      else if (a == "--count") count = std::atoi(next().c_str());
      else if (a == "--depth") depth = std::atoi(next().c_str());
      else if (a == "--tt") tt = std::atoi(next().c_str());
      else if (a == "--seed") seed = (unsigned) std::atoi(next().c_str());
      else if (a == "--reps") reps = std::atoi(next().c_str());
      else if (a == "--split") split = true;
      else if (a == "--dump") dump = next();
      else if (a == "--compare") compare = next();
      else { std::cerr << "unknown option " << a << "\n"; return 2; }
   }

   std::vector<std::string> openings;
   {
      std::ifstream file(openings_file);
      std::string line;
      while (std::getline(file, line)) {
         while (!line.empty() && (line.back() == '\r' || line.back() == ' ')) line.pop_back();
         if (!line.empty()) openings.push_back(line);
      }
      if (openings.empty()) { std::cerr << "need --openings\n"; return 2; }
   }

   bit::init(); hash::init(); pos::init(); var::init();
   bb::index_init(); bb::comp_init(); ml::rand_init();
   var::set("variant", "frisian"); var::set("book", "false"); var::set("threads", "1");
   var::set("bb-size", "0"); var::set("tt-size", std::to_string(tt));
   var::update();
   bit::init();
   eval_init();
   G_TT.set_size(var::TT_Size);

   if (mode == "search") {

      double total_time = 0.0;
      int64 total_nodes = 0;
      uint64_t checksum = 1469598103934665603ULL;

      for (int n = 0; n < count && n < (int) openings.size(); n++) {
         Pos start = pos_from_fen(openings[n]);
         Node node(start);
         G_TT.clear();
         Search_Input si; si.init(); si.book = false; si.depth = Depth(depth);
         Search_Output so;
         double t0 = now();
         search(so, node, si);
         double dt = now() - t0;
         total_time += dt;
         total_nodes += so.node;
         for (uint64_t v : {uint64_t(so.move), uint64_t(int(so.score) + 100000), uint64_t(so.node)}) {
            checksum = (checksum ^ v) * 1099511628211ULL;
         }
         std::printf("%2d  score %6d  nodes %12lld  %.2fs  %.2f Mnps\n", n, int(so.score),
                     (long long) so.node, dt, so.node / dt / 1e6);
      }
      std::printf("TOTAL nodes %lld  time %.2fs  %.3f Mnps  checksum %016llx\n", (long long) total_nodes,
                  total_time, total_nodes / total_time / 1e6, (unsigned long long) checksum);
      return 0;
   }

   if (mode == "acccheck") { // incremental accumulator against from-scratch, on random boards (any change of the board)
      nn::Net * net = nn::net_new();
      std::string error;
      if (!nn::net_load(*net, "data/eval_frisian.net", error)) { std::cerr << error << "\n"; return 2; }
      net->quantize();
      static const int Sp[50] = {0,1,2,3,4,6,7,8,9,10,13,14,15,16,17,19,20,21,22,23,26,27,28,29,30,32,33,34,35,36,39,40,41,42,43,45,46,47,48,49,52,53,54,55,56,58,59,60,61,62};
      std::mt19937_64 rg(seed);
      auto board = [&](nn::RawPos & p) {
         int density = 1 + int(rg() % 4);
         p.wm = p.bm = p.wk = p.bk = 0;
         for (int d = 0; d < 50; d++) {
            if (int(rg() % 5) >= density) continue;
            uint64_t bit = uint64_t(1) << Sp[d];
            int what = int(rg() % 8);
            if (what < 3) p.wm |= bit; else if (what < 6) p.bm |= bit; else if (what == 6) p.wk |= bit; else p.bk |= bit;
         }
      };
      long bad = 0, score_bad = 0;
      for (int i = 0; i < positions; i++) {
         nn::RawPos a, b;
         board(a); board(b);
         if (i & 1) { b = a; for (int k = 0; k < 3; k++) { uint64_t bit = uint64_t(1) << Sp[rg() % 50]; b.wm ^= bit & ~(b.bm | b.wk | b.bk); } } // small change
         a.turn = b.turn = int(rg() & 1);
         a.count[0] = b.count[0] = int(rg() % 4); a.count[1] = b.count[1] = int(rg() % 4);
         nn::Acc x, y, z;
         net->acc_init(a, x);
         net->acc_update(a, b, x, y);
         net->acc_init(b, z);
         if (std::memcmp(&y, &z, sizeof(nn::Acc)) != 0) bad++;
         float f1 = net->evaluate_acc(b, y), f2 = net->evaluate_acc(b, z);
         if (std::memcmp(&f1, &f2, 4) != 0) score_bad++;
      }
      std::printf("acccheck: %d random board pairs, %ld accumulators differ, %ld scores differ\n", positions, bad, score_bad);
      return (bad || score_bad) ? 1 : 0;
   }

   if (mode == "nncheck") { // random bit boards: fast path against the plain forward pass, bit for bit
      nn::Net * net = nn::net_new();
      std::string error;
      if (!nn::net_load(*net, "data/eval_frisian.net", error)) { std::cerr << error << "\n"; return 2; }
      static const int Sp[50] = {0,1,2,3,4,6,7,8,9,10,13,14,15,16,17,19,20,21,22,23,26,27,28,29,30,32,33,34,35,36,39,40,41,42,43,45,46,47,48,49,52,53,54,55,56,58,59,60,61,62};
      std::mt19937_64 rg(seed);
      long float_diff = 0, int_diff = 0;
      for (int i = 0; i < positions; i++) {
         nn::RawPos p;
         int density = 1 + int(rg() % 4); // sparse and dense boards, many kings
         for (int d = 0; d < 50; d++) {
            if (int(rg() % 5) >= density) continue;
            uint64_t bit = uint64_t(1) << Sp[d];
            int what = int(rg() % 8); // 0..2 white man, 3..5 black man, 6 white king, 7 black king
            if (what < 3) p.wm |= bit; else if (what < 6) p.bm |= bit; else if (what == 6) p.wk |= bit; else p.bk |= bit;
         }
         p.turn = int(rg() & 1);
         p.count[0] = int(rg() % 6) - 1; p.count[1] = int(rg() % 6) - 1;
         nn::Features f;
         nn::extract(p, f);
         float a = net->forward(f);
         float b = net->evaluate(p);
         float c = net->forward_fast(f);
         if (std::memcmp(&a, &b, 4) != 0 || std::memcmp(&a, &c, 4) != 0) float_diff++;
         if (std::lround(a * 100.0f) != std::lround(b * 100.0f)) int_diff++;
      }
      std::printf("nncheck: %d positions, %ld float results differ, %ld scores differ\n", positions, float_diff, int_diff);
      return (float_diff || int_diff) ? 1 : 0;
   }

   // eval mode: positions from random playouts
   std::vector<Pos> list;
   std::mt19937 rng(seed);
   while ((int) list.size() < positions) {
      Pos pos = pos_from_fen(openings[rng() % openings.size()]);
      Node node(pos);
      std::vector<Node> nodes;
      nodes.reserve(300);
      nodes.push_back(node);
      for (int ply = 0; ply < 250 && (int) list.size() < positions; ply++) {
         const Node & nd = nodes.back();
         const Pos & p = nd;
         if (pos::is_end(p) || nd.is_end()) break;
         List moves;
         gen_moves(moves, p);
         if (moves.size() == 0) break;
         list.push_back(p);
         nodes.push_back(nd.succ(moves[rng() % moves.size()]));
      }
   }

   std::vector<int16_t> scores(list.size());
   double best = 1e9;
   for (int r = 0; r < reps; r++) {
      double t0 = now();
      for (size_t i = 0; i < list.size(); i++) scores[i] = int16_t(eval(list[i]));
      double dt = now() - t0;
      if (dt < best) best = dt;
   }
   uint64_t checksum = 1469598103934665603ULL;
   for (int16_t s : scores) checksum = (checksum ^ uint16_t(s)) * 1099511628211ULL;
   std::printf("positions %zu  best %.3fs  %.2f M evals/s  checksum %016llx\n", list.size(), best,
               list.size() / best / 1e6, (unsigned long long) checksum);

#ifndef NO_SPLIT
   if (split) { // time the parts of the evaluation separately (extract, forward, forward_fast)
      nn::Net * net = nn::net_new();
      std::string error;
      nn::net_load(*net, "data/eval_frisian.net", error);
      std::vector<nn::RawPos> raw(list.size());
      for (size_t i = 0; i < list.size(); i++) {
         const Pos & pos = list[i];
         nn::RawPos & p = raw[i];
         p.wm = uint64_t(pos.wm()); p.bm = uint64_t(pos.bm()); p.wk = uint64_t(pos.wk()); p.bk = uint64_t(pos.bk());
         p.turn = (pos.turn() == White) ? 0 : 1; p.count[0] = pos.count(White); p.count[1] = pos.count(Black);
      }
      std::vector<nn::Features> feat(list.size());
      float acc = 0.0f;
      double t_ex = 1e9, t_fw = 1e9, t_ff = 1e9;
      for (int r = 0; r < reps; r++) {
         double t0 = now();
         for (size_t i = 0; i < raw.size(); i++) nn::extract(raw[i], feat[i]);
         t_ex = std::min(t_ex, now() - t0);
         t0 = now();
         for (size_t i = 0; i < raw.size(); i++) acc += net->forward(feat[i]);
         t_fw = std::min(t_fw, now() - t0);
         t0 = now();
         for (size_t i = 0; i < raw.size(); i++) acc += net->forward_fast(feat[i]);
         t_ff = std::min(t_ff, now() - t0);
      }
      double n = double(raw.size());
      std::printf("split: extract %.1f ns  forward %.1f ns  forward_fast %.1f ns  (%g)\n", t_ex / n * 1e9, t_fw / n * 1e9, t_ff / n * 1e9, acc);
   }
#endif

   if (!dump.empty()) {
      std::ofstream f(dump, std::ios::binary);
      f.write((const char *) scores.data(), scores.size() * sizeof(int16_t));
   }
   if (!compare.empty()) {
      std::ifstream f(compare, std::ios::binary);
      std::vector<int16_t> ref(scores.size());
      f.read((char *) ref.data(), ref.size() * sizeof(int16_t));
      size_t diff = 0;
      for (size_t i = 0; i < scores.size(); i++) if (ref[i] != scores[i]) diff++;
      std::printf("compare: %zu of %zu differ\n", diff, scores.size());
      return diff ? 1 : 0;
   }
   return 0;
}
