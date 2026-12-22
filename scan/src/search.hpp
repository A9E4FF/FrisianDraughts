
#ifndef SEARCH_HPP
#define SEARCH_HPP

// includes

#include <string>
#include <vector>

#include "common.hpp"
#include "libmy.hpp"
#include "move.hpp"
#include "pos.hpp"
#include "score.hpp"
#include "tt.hpp" // for Flag
#include "util.hpp" // for Timer

class List;
class Node;

// constants

const Depth Depth_Max {Depth(99)};

const Ply Ply_Root {Ply(0)};
const Ply Ply_Max  {Ply(99)};
const int Ply_Size {Ply_Max + 1};

// types

enum Output_Type { Output_None, Output_Terminal, Output_Hub };

class Line {

private:

   ml::Array<Move, Ply_Size> m_move;

public:

   Line () = default;

   void clear ()        { m_move.clear(); }
   void add   (Move mv) { m_move.add(mv); }

   void set    (Move mv);
   void concat (Move mv, const Line & pv);

   int  size        ()      const { return m_move.size(); }
   Move operator [] (int i) const { return m_move[i]; }

   auto begin () const { return m_move.begin(); }
   auto end   () const { return m_move.end(); }

   std::string to_string (const Pos & pos, int size_max = 0) const;
   std::string to_hub    (const Pos & pos) const;
};

struct Search_Line { // one of the best root moves (multi-PV)

   Move move {move::None};
   Score score {score::None};
   Depth depth {Depth(0)};
   Line pv;
};

class Search_Input {

public:

   bool move {true};
   bool book {true};
   Depth depth {Depth_Max};
   int64 nodes {int64(1E12)};
   bool input {false};
   Output_Type output {Output_None};

   bool smart {false};
   int moves {0};
   double time {1E6};
   double inc {0.0};
   bool ponder {false};
   int lines {1}; // multi-PV: number of best moves to report

public:

   void init ();

   void set_time (int moves, double time, double inc);
};

class Search_Output {

public:

   Move move {move::None};
   Move answer {move::None};
   Score score {score::None};
   Flag flag {Flag::None};
   Depth depth {Depth(0)};
   Line pv;
   std::vector<Search_Line> lines; // multi-PV only, best first

   int64 node {0};
   int64 leaf {0};
   int64 ply_sum {0};

private:

   const Search_Input * m_si;
   Pos m_pos;
   Timer m_timer;

public:

   void init (const Search_Input & si, const Pos & pos);
   void end  ();

   void start_iter (Depth depth);
   void end_iter   ();

   void new_best_move (Move mv, Score sc = score::None);
   void new_best_move (Move mv, Score sc, Flag flag, Depth depth, const Line & pv);

   void new_lines (const std::vector<Search_Line> & lines);

   double ply_avg () const;
   double time    () const;

private:

   void write_info (Score sc, Depth depth, const Line & pv, int rank) const;
};

// search parameters (defaults = shipped behaviour; tools/timematch and searchbench can override them)

struct Search_Tune {
   int lmr_depth     {2};   // LMR: minimum depth
   int lmr_pv_j      {3};   // LMR: first reduced move index in PV nodes
   int lmr_cut_j     {1};   // LMR: first reduced move index in other nodes
   int lmr_red2_j    {4};   // LMR: reduce by 2 from this move index (non-PV)
   int lmr_red3_j    {99};  // LMR: reduce by 3 from this move index (non-PV)
   int lmr_red3_d    {6};   // LMR: ... and only at this depth or more
   int pc_depth      {3};   // multi-cut/ProbCut: minimum depth
   int pc_margin     {10};  // margin per depth
   int pc_pct        {40};  // reduced depth, percent of depth
   int fut_depth     {0};   // futility pruning of quiet moves up to this depth (0 = off)
   int fut_margin    {50};  // margin per depth
   int asp           {20};  // aspiration half window
   int lazy          {1};   // several threads: 1 = Lazy SMP, 0 = split points
   int hist_local    {1};   // 1 = history table per thread (Lazy SMP needs it), 0 = shared
   int hist_shift    {5};   // history update rate (smaller = more adaptive)
};

extern Search_Tune G_Tune;
bool search_tune_set(const std::string & list); // "name=value,name=value"; false on unknown name

// functions

void search (Search_Output & so, const Node & node, const Search_Input & si);

Move  quick_move  (const Pos & pos);
Score quick_score (const Pos & pos);

#endif // !defined SEARCH_HPP

