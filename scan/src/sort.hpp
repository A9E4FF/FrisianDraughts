
#ifndef SORT_HPP
#define SORT_HPP

// includes

#include "common.hpp"
#include "libmy.hpp"

class List;
class Pos;

// functions

void sort_clear ();

void good_move (Move mv, const Pos & pos, int th = 0); // th: history table (one per thread)
void bad_move  (Move mv, const Pos & pos, int th = 0);

void sort_moves (List & list, const Pos & pos, Move_Index tt_move, int th = 0);

#endif // !defined SORT_HPP

