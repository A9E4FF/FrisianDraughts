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
#include "thread.hpp"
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
      quit(EXIT_FAILURE);
   }

   // quantised tables (used when the CPU has AVX2); env NN_QUANT=0|16|8|32 selects the precision, default 32 (int16 tables, fitted scale, int32 sums)
   const char * qm = std::getenv("NN_QUANT");
   const int mode = (qm != nullptr) ? std::atoi(qm) : 32;
   if (mode == 16) G_Net->quantize();
   else if (mode == 8) G_Net->quantize8();
   else if (mode == 32) G_Net->quantize_w();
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

Score eval(const Pos & pos) {

   nn::RawPos p = raw_pos(pos);

   float men = G_Net->evaluate(p);

   // 100 = one man; already for the side to move.  Same as std::lround(men * 100.0f) (round half away
   // from zero) without the libm call; x - i is exact for floats this small.
   float x = men * 100.0f;
   int sc = int(x);
   float d = x - float(sc);
   if (d >= 0.5f) sc++; else if (d <= -0.5f) sc--;
   return score::clamp(Score(sc));
}
