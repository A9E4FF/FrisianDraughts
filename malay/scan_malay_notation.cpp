// Roadmap step 1.5: notation and hub round trips for Malay, built against ../scan/src.
//
//   scan_malay_notation GAMES SEED
//
// Over random games with Scan's Malay move generator, at every position:
//   * every legal move: to_hub -> from_hub and to_string -> from_string give the same move,
//     and the strings of different moves differ
//   * the position: pos_hub -> pos_from_hub and pos_fen -> pos_from_fen give the same pieces
// plus a square-name round trip over all 50 squares.
// Run from the scan/ folder.

#include <cstdio>
#include <cstdlib>
#include <iostream>
#include <random>
#include <set>
#include <string>

#include "bit.hpp"
#include "common.hpp"
#include "fen.hpp"
#include "gen.hpp"
#include "hash.hpp"
#include "libmy.hpp"
#include "list.hpp"
#include "move.hpp"
#include "pos.hpp"
#include "var.hpp"

static bool same_pieces(const Pos & a, const Pos & b) {
   return a.wm() == b.wm() && a.bm() == b.bm() && a.wk() == b.wk() && a.bk() == b.bk() && a.turn() == b.turn();
}

int main(int argc, char * argv[]) {
   int games = argc > 1 ? std::atoi(argv[1]) : 200;
   std::mt19937 rng(argc > 2 ? unsigned(std::atoi(argv[2])) : 1);

   bit::init(); hash::init(); pos::init(); var::init(); ml::rand_init();
   var::Variant = var::Malay;
   bit::init();
   pos::init();

   long long failures = 0, positions = 0, moves = 0, captures = 0, multi = 0, king_moves = 0;
   auto fail = [&](const std::string & what, const Pos & p) {
      failures++;
      if (failures <= 10) std::printf("FAIL %s at %s\n", what.c_str(), pos_hub(p).c_str());
   };

   for (int s = 1; s <= 50; s++) {
      if (square_to_std(square_from_std(s)) != s) { failures++; std::printf("FAIL square %d\n", s); }
   }

   for (int g = 0; g < games; g++) {
      Pos pos = pos::Start;
      for (int ply = 0; ply < 400; ply++) {
         positions++;
         if (!same_pieces(pos, pos_from_hub(pos_hub(pos)))) fail("pos hub round trip", pos);
         if (!same_pieces(pos, pos_from_fen(pos_fen(pos)))) fail("pos fen round trip", pos);

         List list;
         gen_moves(list, pos);
         if (list.size() == 0) break;
         std::set<std::string> hubs, strs;
         for (Move mv : list) {
            moves++;
            std::string h = move::to_hub(mv, pos), t = move::to_string(mv, pos);
            if (move::is_capture(mv, pos)) {
               captures++;
               if (bit::count(move::captured(mv, pos)) > 1) multi++;
            }
            if (pos.is_piece(move::from(mv, pos), King) && !move::is_capture(mv, pos)) king_moves++;
            if (move::from_hub(h, pos) != mv) fail("move hub round trip " + h, pos);
            if (move::from_string(t, pos) != mv) fail("move string round trip " + t, pos);
            if (!hubs.insert(h).second) fail("duplicate hub string " + h, pos);
            if (!strs.insert(t).second) fail("duplicate string " + t, pos);
         }
         pos = pos.succ(list[rng() % list.size()]);
      }
   }
   std::printf("%lld positions, %lld moves (%lld captures, %lld multi-captures, %lld quiet king moves), %lld failures\n",
               positions, moves, captures, multi, king_moves, failures);
   return failures ? 1 : 0;
}
