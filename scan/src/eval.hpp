
#ifndef EVAL_HPP
#define EVAL_HPP

// includes

#include "common.hpp"
#include "libmy.hpp"

#include "nnet.hpp"

class Pos;
class Node;

// functions

void eval_init ();

Score eval (const Pos & pos);          // from scratch
Score eval (const Node & node);        // uses the node's incremental accumulator when there is one

// incremental accumulator: false if the evaluation has no such path (then eval(node) is eval(pos))
bool eval_acc_init   (const Pos & pos, nn::Acc & acc);
bool eval_acc_update (const Pos & from, const Pos & to, const nn::Acc & parent, nn::Acc & acc);

#endif // !defined EVAL_HPP

