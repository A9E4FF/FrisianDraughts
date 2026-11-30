// Self-play data generator for training the evaluation.
//
//   datagen --out samples.bin --games 1000 --depth 8 --seed 1
//           [--openings book.txt] [--random-plies 4] [--random-prob 0.05]
//           [--tt 22] [--max-plies 400] [--adjudicate 6.0]
//
// Plays Frisian games of the engine against itself, one process = one thread.
// Run several processes in parallel with different --seed and --out (see
// scan/tools/run_datagen.bat / run_datagen.sh).  For every position where the side to move
// has no capture (a quiet position) it stores the search score and, after the game, the
// result, as nn::Sample records.
//
// Two builds exist (see tools/Makefile):
//   datagen         links the engine's own evaluation (needs data/eval_frisian.net)
//   datagen_legacy  links the original Scan 3.1 pattern evaluation, only to produce the very
//                   first labels; run it from scan/tools/legacy (needs data/eval_frisian there)
//
// Openings: a text file with one FEN per line (see bookdump); one is picked at random per game.
// Without --openings the games start from the standard position after --random-plies random moves.

#include <algorithm>
#include <chrono>
#include <cmath>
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
#include "fen.hpp"
#include "gen.hpp"
#include "hash.hpp"
#include "libmy.hpp"
#include "list.hpp"
#include "move.hpp"
#include "nnet.hpp"
#include "pos.hpp"
#include "score.hpp"
#include "search.hpp"
#include "tt.hpp"
#include "var.hpp"

struct Settings {
   std::string out;
   std::string openings;
   int games = 100;
   int depth = 8;
   unsigned seed = 1;
   int random_plies = 4;     // random moves at the start when there is no opening book
   double random_prob = 0.05; // chance of a random move per ply in the first 30 plies
   int tt = 22;
   int max_plies = 400;
   double adjudicate = 6.0;  // |score| in men that decides a game when held for 5 plies
};

struct Record {
   nn::Sample sample;
   int turn;
};

static int result_for(int winner, int turn) { // winner: 0 white, 1 black, -1 draw
   if (winner < 0) return 0;
   return winner == turn ? +1 : -1;
}

int main(int argc, char * argv[]) {

   Settings set;

   for (int i = 1; i < argc; i++) {
      std::string a = argv[i];
      auto next = [&]() -> std::string {
         if (i + 1 >= argc) { std::cerr << "missing value for " << a << "\n"; std::exit(2); }
         return argv[++i];
      };
      if (a == "--out") set.out = next();
      else if (a == "--openings") set.openings = next();
      else if (a == "--games") set.games = std::atoi(next().c_str());
      else if (a == "--depth") set.depth = std::atoi(next().c_str());
      else if (a == "--seed") set.seed = (unsigned) std::atoi(next().c_str());
      else if (a == "--random-plies") set.random_plies = std::atoi(next().c_str());
      else if (a == "--random-prob") set.random_prob = std::atof(next().c_str());
      else if (a == "--tt") set.tt = std::atoi(next().c_str());
      else if (a == "--max-plies") set.max_plies = std::atoi(next().c_str());
      else if (a == "--adjudicate") set.adjudicate = std::atof(next().c_str());
      else { std::cerr << "unknown option " << a << "\n"; return 2; }
   }

   if (set.out.empty()) { std::cerr << "usage: datagen --out samples.bin [--games N] [--depth D] [--seed S] [--openings file]\n"; return 2; }

   // openings

   std::vector<std::string> openings;
   if (!set.openings.empty()) {
      std::ifstream file(set.openings);
      if (!file) { std::cerr << "unable to open " << set.openings << "\n"; return 1; }
      std::string line;
      while (std::getline(file, line)) {
         while (!line.empty() && (line.back() == '\r' || line.back() == ' ')) line.pop_back();
         if (!line.empty()) openings.push_back(line);
      }
      if (openings.empty()) { std::cerr << "no openings in " << set.openings << "\n"; return 1; }
   }

   // engine init (same order as Scan's main)

   bit::init();
   hash::init();
   pos::init();
   var::init();
   bb::index_init();
   bb::comp_init();
   ml::rand_init();

   var::set("variant", "frisian");
   var::set("book", "false");
   var::set("threads", "1");
   var::set("bb-size", "0");
   var::set("tt-size", std::to_string(set.tt));
   var::update();

   bit::init(); // depends on the variant
   eval_init();
   G_TT.set_size(var::TT_Size);

   std::FILE * out = std::fopen(set.out.c_str(), "ab");
   if (out == nullptr) { std::cerr << "unable to open " << set.out << "\n"; return 1; }

   std::mt19937 rng(set.seed);

   long long positions = 0;
   long long total_nodes = 0;
   int wins[3] = {0, 0, 0}; // white, black, draw
   auto t_start = std::chrono::steady_clock::now();

   for (int game = 0; game < set.games; game++) {

      // start position

      Pos start = pos::Start;
      if (!openings.empty()) {
         start = pos_from_fen(openings[rng() % openings.size()]);
      }

      // Node keeps a pointer to its parent (for repetitions), so the nodes must not move
      std::vector<Node> nodes;
      nodes.reserve(size_t(set.max_plies) + 2);
      nodes.push_back(Node(start));
      std::vector<Record> records;
      int winner = -1;
      int streak = 0, streak_side = -1;

      G_TT.clear();

      int random_left = openings.empty() ? set.random_plies : 0;

      for (int ply = 0; ply < set.max_plies; ply++) {

         const Node & node = nodes.back();
         const Pos & pos = node;

         if (pos::is_end(pos)) { // side to move has no move: it loses
            winner = (pos.turn() == White) ? 1 : 0;
            break;
         }
         if (node.is_end()) { winner = -1; break; } // repetition

         List list;
         gen_moves(list, pos);

         Move mv;

         if (random_left > 0 || (ply < 30 && std::uniform_real_distribution<double>(0, 1)(rng) < set.random_prob)) {

            if (random_left > 0) random_left--;
            mv = list[rng() % list.size()];

         } else if (list.size() == 1) {

            mv = list[0];

         } else {

            Search_Input si;
            si.init();
            si.book = false;
            si.depth = Depth(set.depth);

            Search_Output so;
            search(so, node, si);

            mv = so.move;
            int sc = int(so.score);
            total_nodes += (long long) so.node;

            if (score::is_eval(Score(sc)) && !pos::is_capture(pos) && std::abs(sc) <= 3000) {

               Record r;
               r.turn = (pos.turn() == White) ? 0 : 1;
               r.sample.wm = uint64(pos.wm());
               r.sample.bm = uint64(pos.bm());
               r.sample.wk = uint64(pos.wk());
               r.sample.bk = uint64(pos.bk());
               r.sample.turn = (uint8_t) r.turn;
               r.sample.count[0] = (uint8_t) pos.count(White);
               r.sample.count[1] = (uint8_t) pos.count(Black);
               r.sample.score = (int16_t) sc;
               r.sample.result = 0;
               records.push_back(r);
            }

            // adjudicate: a large score for the same side held for several plies
            if (score::is_eval(Score(sc)) && std::abs(sc) >= int(set.adjudicate * 100)) {
               int side = (sc > 0) == (pos.turn() == White) ? 0 : 1;
               if (side == streak_side) streak++; else { streak_side = side; streak = 1; }
               if (streak >= 5) { winner = side; break; }
            } else {
               streak = 0; streak_side = -1;
            }
         }

         nodes.push_back(node.succ(mv));
      }

      for (Record & r : records) r.sample.result = (int8_t) result_for(winner, r.turn);
      for (const Record & r : records) std::fwrite(&r.sample, sizeof(nn::Sample), 1, out);
      std::fflush(out);

      positions += (long long) records.size();
      wins[winner < 0 ? 2 : winner]++;

      double secs = std::chrono::duration<double>(std::chrono::steady_clock::now() - t_start).count();
      std::fprintf(stderr, "game %d/%d  %zu positions (total %lld)  W %d B %d D %d  %.0f s  %.0f knodes/s\n",
                   game + 1, set.games, records.size(), positions, wins[0], wins[1], wins[2], secs, secs > 0 ? total_nodes / secs / 1000.0 : 0.0);
   }

   std::fclose(out);
   return 0;
}
