
#ifndef EVAL_HPP
#define EVAL_HPP

// includes

#include "common.hpp"
#include "libmy.hpp"

class Pos;

// functions

void eval_init ();

Score eval (const Pos & pos);

// Malay: the blockade term (a table over mobility, material and capture flags) added to the net score

struct Block_Feat {
   int n_own, n_opp;       // pieces
   int k_own, k_opp;       // kings
   int mob_own, mob_opp;   // legal moves for the side to move, and for the other side if it were to move
   bool cap_own, cap_opp;  // those moves are captures
};

void block_features (const Pos & pos, Block_Feat & f);
int  block_index    (const Block_Feat & f);
Score eval_net      (const Pos & pos); // the net alone, without the blockade term

#endif // !defined EVAL_HPP

