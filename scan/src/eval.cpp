// Evaluation: summed-vector network (see nnet.hpp).  Replaces Scan's pattern evaluation.

#include <cmath>
#include <cstdlib>
#include <iostream>
#include <string>

#include "block_table.hpp"
#include "common.hpp"
#include "gen.hpp"
#include "list.hpp"
#include "move.hpp"
#include "eval.hpp"
#include "libmy.hpp"
#include "nnet.hpp"
#include "pos.hpp"
#include "score.hpp"
#include "var.hpp"

static nn::Net * G_Net {nullptr};

void eval_init() {

   std::cout << "init eval" << std::endl;

   nn::init();

   std::string file_name = std::string("data/eval") + var::eval_name() + ".net";

   G_Net = nn::net_new();

   std::string error;
   if (!nn::net_load(*G_Net, file_name, error)) {
      std::cerr << error << std::endl;
      std::exit(EXIT_FAILURE);
   }
}

static int mob_bucket(int m) {
   return m <= 2 ? m : m <= 4 ? 3 : m <= 8 ? 4 : 5;
}

static int dn_bucket(int d) {
   return d <= -3 ? 0 : d < 0 ? 1 : d == 0 ? 2 : d < 3 ? 3 : 4;
}

void block_features(const Pos & pos, Block_Feat & f) {

   Side me = pos.turn();
   Side opp = side_opp(me);

   f.n_own = bit::count(pos.side(me));
   f.n_opp = bit::count(pos.side(opp));
   f.k_own = bit::count(pos.king(me));
   f.k_opp = bit::count(pos.king(opp));

   List list;
   gen_moves(list, pos);
   f.mob_own = list.size();
   f.cap_own = list.size() > 0 && move::is_capture(list[0], pos);

   Pos other(opp, pos.wm(), pos.bm(), pos.wk(), pos.bk()); // the other side to move (king counters ignored)
   gen_moves(list, other);
   f.mob_opp = list.size();
   f.cap_opp = list.size() > 0 && move::is_capture(list[0], other);
}

int block_index(const Block_Feat & f) {
   int dn = (f.n_own - f.k_own + 2 * f.k_own) - (f.n_opp - f.k_opp + 2 * f.k_opp); // men count, a king counts two
   int i = mob_bucket(f.mob_own);
   i = i * 6 + mob_bucket(f.mob_opp);
   i = i * 5 + dn_bucket(dn);
   i = i * 2 + (f.cap_own ? 1 : 0);
   i = i * 2 + (f.cap_opp ? 1 : 0);
   return i; // 0 .. 719
}

Score eval_net(const Pos & pos) {

   nn::RawPos p;
   p.wm = uint64(pos.wm());
   p.bm = uint64(pos.bm());
   p.wk = uint64(pos.wk());
   p.bk = uint64(pos.bk());
   p.turn = (pos.turn() == White) ? 0 : 1;
   p.count[0] = pos.count(White);
   p.count[1] = pos.count(Black);

   nn::Features f;
   nn::extract(p, f);

   float men = G_Net->forward(f);

   int sc = int(std::lround(men * 100.0f)); // 100 = one man; already for the side to move
   return score::clamp(Score(sc));
}

Score eval(const Pos & pos) {

   Score sc = eval_net(pos);

   if (var::Variant == var::Malay) {
      Block_Feat f;
      block_features(pos, f);
      sc = Score(int(sc) + int(std::lround(block::Table[block_index(f)] * 100.0f)));
      sc = score::clamp(sc);
   }

   return sc;
}
