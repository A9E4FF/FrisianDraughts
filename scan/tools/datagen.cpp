// Self-play data generator for training the evaluation.
//
//   datagen --out samples.bin --games 1000 --depth 8 --seed 1
//   datagen --out D:/data/gen1 --processes 9 --games 3000 --depth 8 --seed 100 --openings book.txt
//     (starts 9 copies of itself; --out is then a prefix, files <out>_<seed>.bin / .log)
//           [--openings book.txt] [--random-plies 4] [--random-prob 0.05]
//           [--tt 22] [--max-plies 400] [--adjudicate 6.0]
//           [--depth-max 12] [--hours H]
//   --depth-max D: each game picks a random search depth from --depth to D.
//   --hours H: start no new game after H hours (the running game is finished and written).
//
// Plays Frisian games of the engine against itself; one process = one search thread.
// --processes P starts P copies of the program in parallel (Windows and Linux).  For every position where the side to move
// has no capture (a quiet position) it stores the search score and, after the game, the
// result, as nn::Sample records.
//
// Two builds exist (see tools/Makefile):
//   datagen         links the engine's own evaluation (needs data/eval_frisian.net)
//   datagen_legacy  links the original Scan 3.1 pattern evaluation, only to produce the very
//                   first labels; run it from scan/tools/legacy (needs data/eval_frisian there)
//
// An existing output file is appended to.  The games then depend on --seed and on the number of positions
// already in the file, so a restarted run does not repeat games.  Runs into different files need seeds that
// do not overlap: --processes P uses the seeds S+1 .. S+P.
//
// Openings: a text file with one FEN per line (see bookdump); one is picked at random per game.
// Without --openings the games start from the standard position after --random-plies random moves.

#include <algorithm>
#include <cerrno>
#include <chrono>
#include <cmath>
#include <cstdio>
#include <cstdlib>
#include <fstream>
#include <iostream>
#include <random>
#include <string>
#include <vector>

#ifdef _WIN32
#include <fcntl.h>
#include <io.h>
#include <windows.h>
#else
#include <fcntl.h>
#include <sys/wait.h>
#include <unistd.h>
#endif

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
   int processes = 1;        // > 1: start this many copies of the program (see launch())
   int depth_max = 0;        // > depth: pick a random depth in [depth, depth_max] for each game
   double hours = 0.0;       // > 0: start no new game after this many hours
   std::string log;          // write the progress lines to this file instead of the screen
};

// Start `n` copies of this program, each with its own seed, output file and log file, and wait for
// them.  One search per process: Scan's search state is global, so processes (not threads) are used.
// --out is then a prefix: the children write <out>_<seed>.bin and <out>_<seed>.log.
static int launch(const Settings & set, const std::vector<std::string> & args, const char * self) {

   std::vector<std::string> lines;
   for (int i = 1; i <= set.processes; i++) {
      unsigned seed = set.seed + (unsigned) i;
      std::string line;
      std::vector<std::string> a;
      for (size_t k = 0; k < args.size(); k++) {
         const std::string & x = args[k];
         if (x == "--processes" || x == "--seed" || x == "--out" || x == "--log") { k++; continue; }
         a.push_back(x);
      }
      a.push_back("--seed");  a.push_back(std::to_string(seed));
      a.push_back("--out");   a.push_back(set.out + "_" + std::to_string(seed) + ".bin");
      a.push_back("--log");   a.push_back(set.out + "_" + std::to_string(seed) + ".log");
      for (const std::string & x : a) line += " \"" + x + "\"";
      lines.push_back(line);
   }

   std::cerr << "starting " << set.processes << " processes; progress in " << set.out << "_<seed>.log" << std::endl;

#ifdef _WIN32
   char exe[MAX_PATH];
   GetModuleFileNameA(nullptr, exe, MAX_PATH);
   std::vector<HANDLE> handles;
   for (const std::string & l : lines) {
      std::string cmd = "\"" + std::string(exe) + "\"" + l;
      STARTUPINFOA si; ZeroMemory(&si, sizeof(si)); si.cb = sizeof(si);
      PROCESS_INFORMATION pi; ZeroMemory(&pi, sizeof(pi));
      std::vector<char> buf(cmd.begin(), cmd.end()); buf.push_back('\0');
      if (!CreateProcessA(nullptr, buf.data(), nullptr, nullptr, FALSE, CREATE_NO_WINDOW, nullptr, nullptr, &si, &pi)) {
         std::cerr << "cannot start a process\n";
         continue;
      }
      CloseHandle(pi.hThread);
      handles.push_back(pi.hProcess);
   }
   for (size_t i = 0; i < handles.size(); i += 60) { // WaitForMultipleObjects handles at most 64
      DWORD n = (DWORD) std::min<size_t>(60, handles.size() - i);
      WaitForMultipleObjects(n, &handles[i], TRUE, INFINITE);
   }
   for (HANDLE h : handles) CloseHandle(h);
#else
   int started = 0;
   for (const std::string & l : lines) {
      pid_t pid = fork();
      if (pid == 0) {
         std::string cmd = "exec \"" + std::string(self) + "\"" + l;
         execl("/bin/sh", "sh", "-c", cmd.c_str(), (char *) nullptr);
         _exit(127);
      }
      if (pid > 0) started++;
   }
   for (int i = 0; i < started; i++) wait(nullptr);
#endif

   std::cerr << "all processes finished" << std::endl;
   return 0;
}

// Number of whole records already in the output file, 0 if there is none.  A record that was cut off when
// an earlier run was killed is removed: appending after it would shift everything that follows.
// Returns -1 on failure.
static long long prepare_output(const std::string & file_name) {

   const long long record = (long long) sizeof(nn::Sample);

#ifdef _WIN32
   int fd = _open(file_name.c_str(), _O_RDWR | _O_BINARY);
   if (fd < 0) return errno == ENOENT ? 0 : -1;
   long long size = _lseeki64(fd, 0, SEEK_END);
   bool ok = size >= 0 && (size % record == 0 || _chsize_s(fd, size / record * record) == 0);
   _close(fd);
#else
   int fd = open(file_name.c_str(), O_RDWR);
   if (fd < 0) return errno == ENOENT ? 0 : -1;
   long long size = (long long) lseek(fd, 0, SEEK_END);
   bool ok = size >= 0 && (size % record == 0 || ftruncate(fd, off_t(size / record * record)) == 0);
   close(fd);
#endif

   return ok ? size / record : -1;
}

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
   std::vector<std::string> args(argv + 1, argv + argc);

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
      else if (a == "--depth-max") set.depth_max = std::atoi(next().c_str());
      else if (a == "--hours") set.hours = std::atof(next().c_str());
      else if (a == "--seed") set.seed = (unsigned) std::atoi(next().c_str());
      else if (a == "--random-plies") set.random_plies = std::atoi(next().c_str());
      else if (a == "--random-prob") set.random_prob = std::atof(next().c_str());
      else if (a == "--tt") set.tt = std::atoi(next().c_str());
      else if (a == "--max-plies") set.max_plies = std::atoi(next().c_str());
      else if (a == "--adjudicate") set.adjudicate = std::atof(next().c_str());
      else if (a == "--processes") set.processes = std::atoi(next().c_str());
      else if (a == "--log") set.log = next();
      else { std::cerr << "unknown option " << a << "\n"; return 2; }
   }

   if (set.out.empty()) { std::cerr << "usage: datagen --out samples.bin [--games N] [--depth D] [--seed S] [--openings file] [--processes P]\n"; return 2; }

   if (set.processes > 1) return launch(set, args, argv[0]);

   if (!set.log.empty() && std::freopen(set.log.c_str(), "w", stderr) == nullptr) return 1;

#ifdef _WIN32
   // keep the PC from going to sleep while this process runs (released automatically at exit)
   SetThreadExecutionState(ES_CONTINUOUS | ES_SYSTEM_REQUIRED);
#endif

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

   const long long old_records = prepare_output(set.out);
   if (old_records < 0) { std::cerr << "unable to read or repair " << set.out << "\n"; return 1; }

   std::FILE * out = std::fopen(set.out.c_str(), "ab");
   if (out == nullptr) { std::cerr << "unable to open " << set.out << "\n"; return 1; }

   std::mt19937 rng(set.seed);

   if (old_records > 0) { // continue an earlier run: the seed alone would play the same games again
      std::seed_seq seq {uint32_t(set.seed), uint32_t(old_records), uint32_t(old_records >> 32)};
      rng.seed(seq);
      std::fprintf(stderr, "%s has %lld positions; appending new games\n", set.out.c_str(), old_records);
   }

   long long positions = 0;
   long long total_nodes = 0;
   int wins[3] = {0, 0, 0}; // white, black, draw
   auto t_start = std::chrono::steady_clock::now();

   for (int game = 0; game < set.games; game++) {

      if (set.hours > 0 && std::chrono::duration<double>(std::chrono::steady_clock::now() - t_start).count() >= set.hours * 3600) break;

      int depth = set.depth;
      if (set.depth_max > set.depth) depth += int(rng() % unsigned(set.depth_max - set.depth + 1));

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
         if (node.is_end() || node.is_draw(3)) { winner = -1; break; } // draw by rule; a repetition is only a stop condition here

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
            si.depth = Depth(depth);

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
      std::fprintf(stderr, "game %d/%d  depth %d  %zu positions (total %lld)  W %d B %d D %d  %.0f s  %.0f knodes/s\n",
                   game + 1, set.games, depth, records.size(), positions, wins[0], wins[1], wins[2], secs, secs > 0 ? total_nodes / secs / 1000.0 : 0.0);
   }

   std::fclose(out);
   std::fprintf(stderr, "finished: %lld positions\n", positions);
   return 0;
}
