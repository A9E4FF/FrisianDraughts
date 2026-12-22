// Equal-time strength test between two search-parameter sets (Search_Tune) of the same engine.
//
//   timematch --a "lmr_pv_j=2" --b "" --time 0.2 --games 100 --openings book.txt [--seed 1] [--tt 22]
//
// Both sides run in one process, one search thread, a fixed time per move; the transposition table is
// cleared on every change of side, so both pay the same price.  Every opening is played with both
// colours.  Prints W/D/L for A, score and Elo.  Several processes (different --seed) can run in parallel.
#include <chrono>
#include <cmath>
#include <cstdio>
#include <cstdlib>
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

int main(int argc, char * argv[]) {
   std::string a_str, b_str, openings_file;
   double mt = 0.2; long long node_lim = 0; std::string threads = "1"; int games = 100, tt = 22; unsigned seed = 1; int depth_a = 0, depth_b = 0;
   for (int i = 1; i < argc; i++) {
      std::string a = argv[i];
      auto next = [&]() -> std::string { if (i + 1 >= argc) std::exit(2); return argv[++i]; };
      if (a == "--a") a_str = next();
      else if (a == "--b") b_str = next();
      else if (a == "--time") mt = std::atof(next().c_str());
      else if (a == "--nodes") node_lim = std::atoll(next().c_str()); // node budget per move instead of time (independent of machine load)
      else if (a == "--threads") threads = next();
      else if (a == "--games") games = std::atoi(next().c_str());
      else if (a == "--openings") openings_file = next();
      else if (a == "--seed") seed = (unsigned) std::atoi(next().c_str());
      else if (a == "--tt") tt = std::atoi(next().c_str());
      else { std::cerr << "unknown option " << a << "\n"; return 2; }
   }
   (void) depth_a; (void) depth_b;
   std::vector<std::string> openings;
   { std::ifstream f(openings_file); std::string l;
     while (std::getline(f, l)) { while (!l.empty() && (l.back()=='\r'||l.back()==' ')) l.pop_back(); if (!l.empty()) openings.push_back(l); } }
   if (openings.empty()) { std::cerr << "need --openings\n"; return 2; }

   bit::init(); hash::init(); pos::init(); var::init();
   bb::index_init(); bb::comp_init(); ml::rand_init();
   var::set("variant", "frisian"); var::set("book", "false"); var::set("threads", threads);
   var::set("bb-size", "0"); var::set("tt-size", std::to_string(tt));
   var::update(); bit::init(); eval_init();
   G_TT.set_size(var::TT_Size);

   Search_Tune base = G_Tune, tune[2];
   tune[0] = base; tune[1] = base;
   G_Tune = base; if (!search_tune_set(a_str)) { std::cerr << "bad --a\n"; return 2; } tune[0] = G_Tune;
   G_Tune = base; if (!search_tune_set(b_str)) { std::cerr << "bad --b\n"; return 2; } tune[1] = G_Tune;

   std::mt19937 rng(seed);
   int w = 0, d = 0, l = 0;
   std::string fen;
   for (int g = 0; g < games; g++) {
      if (g % 2 == 0) fen = openings[rng() % openings.size()];
      bool a_white = (g % 2 == 0);
      Pos start = pos_from_fen(fen);
      std::vector<Node> nodes; nodes.reserve(700); nodes.push_back(Node(start));
      int quiet = 0; int winner = -1, streak = 0, streak_side = -1, last = -1;
      G_TT.clear();
      for (int ply = 0; ply < 400; ply++) {
         const Node & node = nodes.back(); const Pos & pos = node;
         if (pos::is_end(pos)) { winner = (pos.turn() == White) ? 1 : 0; break; }
         if (node.is_end()) { winner = -1; break; }
         List list; gen_moves(list, pos);
         Move mv;
         if (list.size() == 1) mv = list[0];
         else {
            int who = ((pos.turn() == White) == a_white) ? 0 : 1; // 0 = A
            if (who != last) { G_TT.clear(); last = who; }
            G_Tune = tune[who];
            Search_Input si; si.init(); si.book = false; if (node_lim > 0) si.nodes = node_lim; else si.time = mt; // not smart: hard limit per move
            Search_Output so; search(so, node, si);
            mv = so.move; int sc = int(so.score);
            // draw adjudication: long level game, or few pieces with kings on both sides
            bool level = std::abs(sc) < 150;
            bool late = ply >= 150 || (pos::size(pos) <= 6 && pos::has_king(pos, White) && pos::has_king(pos, Black));
            quiet = (level && late) ? quiet + 1 : 0;
            if (quiet >= 16) break;
            if (std::abs(sc) >= 600) {
               int side = (sc > 0) == (pos.turn() == White) ? 0 : 1;
               if (side == streak_side) streak++; else { streak_side = side; streak = 1; }
               if (streak >= 5) { winner = side; break; }
            } else { streak = 0; streak_side = -1; }
         }
         nodes.push_back(node.succ(mv));
      }
      double s = 0.5;
      if (winner >= 0) s = ((winner == 0) == a_white) ? 1.0 : 0.0;
      if (s == 1.0) w++; else if (s == 0.0) l++; else d++;
      if ((g + 1) % 2 == 0 || g + 1 == games) std::fprintf(stderr, "games %d: A +%d =%d -%d\n", g + 1, w, d, l), std::fflush(stderr);
   }
   double n = w + d + l, p = (w + 0.5 * d) / n;
   double elo = (p <= 0 || p >= 1) ? 0 : -400 * std::log10(1 / p - 1);
   double var_ = (w * std::pow(1 - p, 2) + d * std::pow(0.5 - p, 2) + l * p * p) / n;
   double se = std::sqrt(var_ / n), elo_err = se * 400 / std::log(10) / (p * (1 - p));
   std::printf("RESULT A +%d =%d -%d  score %.1f%%  Elo %+.0f +-%.0f\n", w, d, l, 100 * p, elo, elo_err);
   return 0;
}
