// Evaluation: summed-vector network (see nnet.hpp).  Replaces Scan's pattern evaluation.

#include <cmath>
#include <cstdlib>
#include <iostream>
#include <string>

#include "common.hpp"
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

   std::string file_name = std::string("data/eval") + var::variant_name() + ".net";

   G_Net = nn::net_new();

   std::string error;
   if (!nn::net_load(*G_Net, file_name, error)) {
      std::cerr << error << std::endl;
      std::exit(EXIT_FAILURE);
   }

   G_Net->quantize(); // int16 tables (used when the CPU has AVX2)
}

static inline nn::RawPos raw_pos(const Pos & pos) {
   nn::RawPos p;
   p.wm = uint64(pos.wm());
   p.bm = uint64(pos.bm());
   p.wk = uint64(pos.wk());
   p.bk = uint64(pos.bk());
   p.turn = (pos.turn() == White) ? 0 : 1;
   p.count[0] = pos.count(White);
   p.count[1] = pos.count(Black);
   return p;
}

static inline Score to_score(float men) {
   // 100 = one man; already for the side to move.  Same as std::lround(men * 100.0f) (round half away
   // from zero) without the libm call; x - i is exact for floats this small.
   float x = men * 100.0f;
   int sc = int(x);
   float d = x - float(sc);
   if (d >= 0.5f) sc++; else if (d <= -0.5f) sc--;
   return score::clamp(Score(sc));
}

Score eval(const Pos & pos) {
   return to_score(G_Net->evaluate(raw_pos(pos)));
}

#if !defined(NN_NO_INCR)

bool eval_acc_init(const Pos & pos, nn::Acc & acc) {
   if (!var::Incremental || G_Net == nullptr || !G_Net->can_increment()) return false;
   G_Net->acc_init(raw_pos(pos), acc);
   return true;
}

bool eval_acc_update(const Pos & from, const Pos & to, const nn::Acc & parent, nn::Acc & acc) {
   G_Net->acc_update(raw_pos(from), raw_pos(to), parent, acc);
   return true;
}

Score eval(const Node & node) {
   const nn::Acc * acc = node.acc();
   if (acc == nullptr) return eval(static_cast<const Pos &>(node));
   nn::RawPos p = raw_pos(node);
#if defined(NN_INCR_CHECK)
   if (G_Net->evaluate_acc(p, *acc) != G_Net->evaluate(p)) { std::cerr << "incremental eval mismatch" << std::endl; std::abort(); }
#endif
   return to_score(G_Net->evaluate_acc(p, *acc));
}

#else // incremental path disabled (for A/B tests)

bool eval_acc_init(const Pos &, nn::Acc &) { return false; }
bool eval_acc_update(const Pos &, const Pos &, const nn::Acc &, nn::Acc &) { return false; }
Score eval(const Node & node) { return eval(static_cast<const Pos &>(node)); }

#endif
