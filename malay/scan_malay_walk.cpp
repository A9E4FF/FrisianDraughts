// Scan side of the Malay checks (roadmap step 1.4).  Built against ../scan/src.
//
//   scan_malay_walk perft DEPTH [frisian]            node counts from the start position
//   scan_malay_walk play GAMES SEED OUTFILE DEPTH     baseline games (roadmap 1.6): the engine with its net
//                                                      searches to DEPTH and plays itself; every position is
//                                                      written for check_walk.py, results are printed
//   scan_malay_walk walk GAMES SEED OUTFILE [frisian] random games played with Scan's own
//                                                      move generator; every position is written
//                                                      with its move list for check_walk.py
//
// Run from the scan/ folder (needs scan.ini).  Build: see run_scan_tests.sh.

#include <algorithm>
#include <cstdio>
#include <cstdlib>
#include <fstream>
#include <iostream>
#include <random>
#include <string>
#include <vector>

#include "bit.hpp"
#include "common.hpp"
#include "gen.hpp"
#include "hash.hpp"
#include "libmy.hpp"
#include "list.hpp"
#include "move.hpp"
#include "bb_comp.hpp"
#include "bb_index.hpp"
#include "eval.hpp"
#include "pos.hpp"
#include "score.hpp"
#include "search.hpp"
#include "tt.hpp"
#include "var.hpp"

static void init_scan(bool frisian) {
   bit::init();
   hash::init();
   pos::init();
   var::init();
   ml::rand_init();
   var::Variant = frisian ? var::Frisian : var::Malay;
   bit::init(); // depends on the variant
   pos::init();
}

static unsigned long long scan_perft(const Pos & pos, int depth) {
   if (depth == 0) return 1;
   List list;
   gen_moves(list, pos);
   if (depth == 1) return list.size();
   unsigned long long n = 0;
   for (Move mv : list) n += scan_perft(pos.succ(mv), depth - 1);
   return n;
}

static std::string move_name(const Pos & pos, Move mv) {
   std::string s = std::to_string(square_to_std(move::from(mv, pos))) + ">" + std::to_string(square_to_std(move::to(mv, pos)));
   std::vector<int> caps;
   for (Square sq : move::captured(mv, pos)) caps.push_back(square_to_std(sq));
   std::sort(caps.begin(), caps.end());
   if (!caps.empty()) {
      s += "(";
      for (size_t i = 0; i < caps.size(); i++) s += (i ? "," : "") + std::to_string(caps[i]);
      s += ")";
   }
   return s;
}

static std::string position_line(const Pos & pos) {
   std::vector<std::pair<int, std::string>> pieces;
   for (int std_sq = 1; std_sq <= 50; std_sq++) {
      Square sq = square_from_std(std_sq);
      const char * t = nullptr;
      if (pos.is_side(sq, White)) t = pos.is_piece(sq, King) ? "wk" : "wm";
      else if (pos.is_side(sq, Black)) t = pos.is_piece(sq, King) ? "bk" : "bm";
      if (t) pieces.push_back({std_sq, std::string(t) + std::to_string(std_sq)});
   }
   std::string p;
   for (size_t i = 0; i < pieces.size(); i++) p += (i ? "," : "") + pieces[i].second;

   std::string streak[2];
   for (int sd = 0; sd < 2; sd++) {
      Side s = Side(sd);
      streak[sd] = pos.count(s) == 0 ? "-" : std::to_string(square_to_std(pos.wolf(s))) + "," + std::to_string(pos.count(s));
   }

   List list;
   gen_moves(list, pos);
   std::vector<std::string> names;
   for (Move mv : list) names.push_back(move_name(pos, mv));
   std::sort(names.begin(), names.end());
   std::string moves;
   for (size_t i = 0; i < names.size(); i++) moves += (i ? ";" : "") + names[i];

   std::string result = "-";
   if (list.size() == 0 && pos::is_end(pos)) result = pos::result(pos, White) > 0 ? "w" : "b";

   return std::string("N=10\tresult=") + result + "\tside=" + (pos.turn() == White ? "w" : "b") + "\tstreak_w=" + streak[0] + "\tstreak_b=" + streak[1]
        + "\tpieces=" + p + "\tmoves=" + moves;
}

int main(int argc, char * argv[]) {
   if (argc < 3) {
      std::cerr << "usage: scan_malay_walk perft DEPTH [frisian] | walk GAMES SEED OUTFILE [frisian]\n";
      return 2;
   }
   std::string mode = argv[1];
   bool frisian = std::string(argv[argc - 1]) == "frisian";
   init_scan(frisian);

   if (mode == "perft") {
      int maxd = std::atoi(argv[2]);
      for (int d = 1; d <= maxd; d++) std::printf("N=10 depth %d  nodes %llu\n", d, scan_perft(pos::Start, d));
      return 0;
   }
   if (mode == "walk" && argc >= 5) {
      int games = std::atoi(argv[2]);
      std::mt19937 rng(unsigned(std::atoi(argv[3])));
      std::ofstream out(argv[4]);
      long long positions = 0;
      for (int g = 0; g < games; g++) {
         Pos pos = pos::Start;
         for (int ply = 0; ply < 400; ply++) {
            out << position_line(pos) << "\n";
            positions++;
            List list;
            gen_moves(list, pos);
            if (list.size() == 0) break;
            pos = pos.succ(list[rng() % list.size()]);
         }
      }
      std::printf("wrote %lld positions to %s\n", positions, argv[4]);
      return 0;
   }
   if (mode == "play" && argc >= 6) {
      int games = std::atoi(argv[2]), depth = std::atoi(argv[5]);
      std::ofstream out(argv[4]);
      var::set("variant", "malay"); var::set("book", "false"); var::set("threads", "1"); var::set("bb-size", "0"); var::set("tt-size", "20");
      var::update();
      bit::init(); // depends on the variant
      bb::index_init(); bb::comp_init();
      eval_init();
      G_TT.set_size(var::TT_Size);
      (void) argv[3]; // the search is deterministic, games differ by the start position only
      std::mt19937 rng(unsigned(std::atoi(argv[3])));
      long long positions = 0, plies = 0, white = 0, black = 0, draws = 0, unfinished = 0, fifty = 0, fifty_missed = 0;
      for (int g = 0; g < games; g++) {
         // the first 6 plies are random so that the games differ
         Pos start = pos::Start;
         for (int i = 0; i < 6; i++) {
            List list;
            gen_moves(list, start);
            if (list.size() == 0) break;
            start = start.succ(list[rng() % list.size()]);
         }
         std::vector<Node> nodes;
         nodes.reserve(500);
         nodes.push_back(Node(start));
         G_TT.clear();
         int winner = -1;
         bool finished = false;
         int since = 0; // plies since the last capture or man move, counted here independently of Scan
         for (int ply = 0; ply < 300; ply++) {
            const Node & node = nodes.back();
            const Pos & pos = node;
            if (since >= 100) { fifty++; if (!node.is_end()) fifty_missed++; }
            out << position_line(pos) << "\n";
            positions++;
            if (pos::is_end(pos)) { winner = pos::result(pos, White) > 0 ? 0 : 1; finished = true; break; }
            if (node.is_end()) { finished = true; break; }
            List list;
            gen_moves(list, pos);
            Move mv;
            if (list.size() == 1) {
               mv = list[0];
            } else {
               Search_Input si; si.init(); si.book = false; si.depth = Depth(depth);
               Search_Output so;
               search(so, node, si);
               mv = so.move;
            }
            since = move::is_conversion(mv, pos) ? 0 : since + 1;
            nodes.push_back(node.succ(mv));
            plies++;
         }
         if (!finished) unfinished++;
         else if (winner == 0) white++;
         else if (winner == 1) black++;
         else draws++;
      }
      std::printf("%d games at depth %d: %lld plies, %lld positions written, white %lld black %lld draws %lld unfinished %lld, fifty-move positions %lld (missed %lld)\n",
                  games, depth, plies, positions, white, black, draws, unfinished, fifty, fifty_missed);
      if (fifty_missed) return 1;
      return 0;
   }
   std::cerr << "bad arguments\n";
   return 2;
}
