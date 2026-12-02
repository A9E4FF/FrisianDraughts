// Data export for the Malay blockade term (see EVAL.md).  Built against ../scan/src.
//
//   scan_malay_data GAMES SEED DEPTH OUTFILE
//
// The engine (net, club rule on, 50-move rule) plays itself.  The first 6 plies are random, and from ply 12
// on a legal move is chosen at random with probability 3% so that the games reach more kinds of positions.
// Every position that is not terminal is written as one CSV line:
//   net  idx  n_own n_opp k_own k_opp  mob_own mob_opp  cap_own cap_opp  ply  result
// net is the net score alone (men, side to move), idx the blockade table index, result the final result for the
// side to move: 1 win, 0 draw, -1 loss.  Unfinished games (300 plies) are dropped.
// Run from the scan/ folder.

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

struct Row {
   float net;
   int idx, n_own, n_opp, k_own, k_opp, mob_own, mob_opp, cap_own, cap_opp, ply;
   int side; // 0 white, 1 black
};

int main(int argc, char * argv[]) {
   if (argc < 5) { std::cerr << "usage: scan_malay_data GAMES SEED DEPTH OUTFILE\n"; return 2; }
   int games = std::atoi(argv[1]), depth = std::atoi(argv[3]);
   std::mt19937 rng(unsigned(std::atoi(argv[2])));
   std::ofstream out(argv[4]);

   bit::init(); hash::init(); pos::init(); var::init(); ml::rand_init();
   var::set("variant", "malay"); var::set("book", "false"); var::set("threads", "1"); var::set("bb-size", "0"); var::set("tt-size", "20");
   var::update();
   bit::init();
   pos::init();
   bb::index_init(); bb::comp_init();
   eval_init();
   G_TT.set_size(var::TT_Size);

   long long rows_total = 0, wins_white = 0, wins_black = 0, draws = 0, dropped = 0;
   for (int g = 0; g < games; g++) {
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
      std::vector<Row> rows;
      int winner = -2; // -2 unfinished, -1 draw, 0 white, 1 black
      for (int ply = 0; ply < 300; ply++) {
         const Node & node = nodes.back();
         const Pos & pos = node;
         if (pos::is_end(pos)) { winner = pos::result(pos, White) > 0 ? 0 : 1; break; }
         if (node.is_end()) { winner = -1; break; }
         Block_Feat f;
         block_features(pos, f);
         Row r;
         r.net = float(int(eval_net(pos))) / 100.0f;
         r.idx = block_index(f);
         r.n_own = f.n_own; r.n_opp = f.n_opp; r.k_own = f.k_own; r.k_opp = f.k_opp;
         r.mob_own = f.mob_own; r.mob_opp = f.mob_opp; r.cap_own = f.cap_own; r.cap_opp = f.cap_opp;
         r.ply = ply; r.side = pos.turn() == White ? 0 : 1;
         rows.push_back(r);

         List list;
         gen_moves(list, pos);
         Move mv;
         if (list.size() == 1) {
            mv = list[0];
         } else if (ply >= 12 && rng() % 100 < 3) {
            mv = list[rng() % list.size()];
         } else {
            Search_Input si; si.init(); si.book = false; si.depth = Depth(depth);
            Search_Output so;
            search(so, node, si);
            mv = so.move;
         }
         nodes.push_back(node.succ(mv));
      }
      if (winner == -2) { dropped++; continue; }
      if (winner == 0) wins_white++; else if (winner == 1) wins_black++; else draws++;
      for (const Row & r : rows) {
         int res = winner < 0 ? 0 : (winner == r.side ? 1 : -1);
         out << r.net << ' ' << r.idx << ' ' << r.n_own << ' ' << r.n_opp << ' ' << r.k_own << ' ' << r.k_opp << ' '
             << r.mob_own << ' ' << r.mob_opp << ' ' << r.cap_own << ' ' << r.cap_opp << ' ' << r.ply << ' ' << res << '\n';
         rows_total++;
      }
   }
   std::printf("%d games: white %lld black %lld draws %lld dropped %lld, %lld positions written\n",
               games, wins_white, wins_black, draws, dropped, rows_total);
   return 0;
}
