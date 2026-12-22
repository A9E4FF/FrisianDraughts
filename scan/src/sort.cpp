
// includes

#include <array>

#include "common.hpp"
#include "libmy.hpp"
#include "list.hpp"
#include "move.hpp"
#include "search.hpp"
#include "sort.hpp"

// constants

const int Prob_Bit   {12};
const int Prob_One   {1 << Prob_Bit};
const int Prob_Half  {1 << (Prob_Bit - 1)};

// variables

struct alignas(64) Hist { std::array<int, Move_Index_Size> a; };
static Hist G_Hist[16];

// functions

void sort_clear() {
   for (Hist & h : G_Hist) h.a.fill(Prob_Half);
}

void good_move(Move mv, const Pos & pos, int th) {
   Move_Index index = move::index(mv, pos);
   G_Hist[th].a[index] += (Prob_One - G_Hist[th].a[index]) >> G_Tune.hist_shift;
}

void bad_move(Move mv, const Pos & pos, int th) {
   Move_Index index = move::index(mv, pos);
   G_Hist[th].a[index] -= G_Hist[th].a[index] >> G_Tune.hist_shift;
}

void sort_moves(List & list, const Pos & pos, Move_Index tt_move, int th) {

   if (list.size() <= 1) return;

   for (int i = 0; i < list.size(); i++) {

      Move mv = list[i];
      Move_Index index = move::index(mv, pos);

      int sc = (index == tt_move) ? Prob_One - 1 : G_Hist[th].a[index];
      assert(sc >= 0 && sc < Prob_One);

      list.set_score(i, sc);
   }

   list.sort();
}

