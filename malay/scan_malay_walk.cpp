// Scan side of the Malay checks (roadmap step 1.4).  Built against ../scan/src.
//
//   scan_malay_walk perft DEPTH [frisian]            node counts from the start position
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
#include "pos.hpp"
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

   return std::string("N=10\tside=") + (pos.turn() == White ? "w" : "b") + "\tstreak_w=" + streak[0] + "\tstreak_b=" + streak[1]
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
   std::cerr << "bad arguments\n";
   return 2;
}
