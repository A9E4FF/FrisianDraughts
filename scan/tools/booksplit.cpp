// Split an opening book (one FEN per line) into a self-play part and a held-out test part.
//
//   booksplit --book frisian_book_6-14_60.txt --test-count 2000 --seed 1
//             [--train frisian_book_train.txt] [--test frisian_book_test.txt]
//
// Self-play (datagen) should only see the train part; matches that judge a new net should only use
// the test part, so the net was never trained on games from its test openings.
//
// Duplicate lines are dropped.  A position and its colour-reversed twin (board turned round, colours
// and side to move swapped) are the same opening seen from the other side, so the two always go to
// the same part.  The split is random but fixed by --seed.  Standalone: needs no engine sources.
//
// Build: make -C scan/tools booksplit  (Windows: booksplit.exe in Makefile.win)

#include <algorithm>
#include <cstdio>
#include <cstdlib>
#include <fstream>
#include <iostream>
#include <map>
#include <random>
#include <sstream>
#include <string>
#include <vector>

// Squares 1..50.  piece: 'w' 'W' 'b' 'B' (upper case = king).
struct Board {
   char turn = 'W';
   char sq[51];
   Board() { for (char & c : sq) c = '.'; }
};

static bool parse_fen(const std::string & fen, Board & b) {

   std::vector<std::string> parts;
   std::stringstream ss(fen);
   std::string p;
   while (std::getline(ss, p, ':')) parts.push_back(p);
   if (parts.size() < 3 || (parts[0] != "W" && parts[0] != "B")) return false;
   b.turn = parts[0][0];

   for (size_t i = 1; i < parts.size(); i++) {
      std::string side = parts[i];
      if (side.empty()) continue;
      char colour = side[0];
      if (colour != 'W' && colour != 'B') return false;
      std::string list = side.substr(1);
      std::stringstream ls(list);
      std::string item;
      while (std::getline(ls, item, ',')) {
         if (item.empty()) continue;
         bool king = false;
         if (item[0] == 'K') { king = true; item = item.substr(1); }
         int from, to;
         size_t dash = item.find('-');
         if (dash == std::string::npos) {
            from = to = std::atoi(item.c_str());
         } else {
            from = std::atoi(item.substr(0, dash).c_str());
            to = std::atoi(item.substr(dash + 1).c_str());
         }
         if (from < 1 || to > 50 || from > to) return false;
         for (int s = from; s <= to; s++) {
            char c = (colour == 'W') ? 'w' : 'b';
            b.sq[s] = king ? char(c - 'a' + 'A') : c;
         }
      }
   }
   return true;
}

static std::string key_of(const Board & b) {
   std::string k(1, b.turn);
   for (int s = 1; s <= 50; s++) k += b.sq[s];
   return k;
}

static Board reversed(const Board & b) {
   Board r;
   r.turn = (b.turn == 'W') ? 'B' : 'W';
   for (int s = 1; s <= 50; s++) {
      char c = b.sq[s];
      char d = c;
      if (c == 'w') d = 'b'; else if (c == 'b') d = 'w';
      else if (c == 'W') d = 'B'; else if (c == 'B') d = 'W';
      r.sq[51 - s] = d;
   }
   return r;
}

static bool write_lines(const std::string & file_name, const std::vector<std::string> & lines) {
   std::ofstream f(file_name, std::ios::binary);
   if (!f) return false;
   for (const std::string & l : lines) f << l << "\n";
   return bool(f);
}

int main(int argc, char * argv[]) {

   std::string book, train = "frisian_book_train.txt", test = "frisian_book_test.txt";
   int test_count = 2000;
   unsigned seed = 1;

   for (int i = 1; i < argc; i++) {
      std::string a = argv[i];
      auto next = [&]() -> std::string {
         if (i + 1 >= argc) { std::cerr << "missing value for " << a << "\n"; std::exit(2); }
         return argv[++i];
      };
      if (a == "--book") book = next();
      else if (a == "--train") train = next();
      else if (a == "--test") test = next();
      else if (a == "--test-count") test_count = std::atoi(next().c_str());
      else if (a == "--seed") seed = (unsigned) std::atoi(next().c_str());
      else { std::cerr << "unknown option " << a << "\n"; return 2; }
   }
   if (book.empty() || test_count < 1) {
      std::cerr << "usage: booksplit --book book.txt [--test-count 2000] [--seed 1] [--train out.txt] [--test out.txt]\n";
      return 2;
   }

   std::ifstream in(book);
   if (!in) { std::cerr << "unable to open " << book << "\n"; return 1; }

   // group lines by opening (a position and its colour-reversed twin share one group)
   std::map<std::string, std::vector<std::string>> groups;
   std::vector<std::string> order; // group keys in first-seen order, so the result depends only on --seed
   std::map<std::string, bool> seen;
   std::string line;
   int read = 0, dup = 0, twins = 0;
   while (std::getline(in, line)) {
      while (!line.empty() && (line.back() == '\r' || line.back() == ' ')) line.pop_back();
      if (line.empty()) continue;
      read++;
      Board b;
      if (!parse_fen(line, b)) { std::cerr << "cannot read FEN on line " << read << ": " << line << "\n"; return 1; }
      std::string k1 = key_of(b), k2 = key_of(reversed(b));
      if (seen.count(k1)) { dup++; continue; }
      seen[k1] = true;
      std::string g = std::min(k1, k2);
      if (groups.count(g)) twins++; else order.push_back(g);
      groups[g].push_back(line);
   }

   std::mt19937 rng(seed);
   std::shuffle(order.begin(), order.end(), rng);

   std::vector<std::string> out_test, out_train;
   for (const std::string & g : order) {
      std::vector<std::string> & dst = ((int) out_test.size() < test_count) ? out_test : out_train;
      for (const std::string & l : groups[g]) dst.push_back(l);
   }
   if (out_train.empty()) { std::cerr << "--test-count takes the whole book\n"; return 1; }

   if (!write_lines(train, out_train)) { std::cerr << "cannot write " << train << "\n"; return 1; }
   if (!write_lines(test, out_test)) { std::cerr << "cannot write " << test << "\n"; return 1; }

   std::printf("%d lines read, %d duplicates dropped, %d colour-reversed twins kept together\n", read, dup, twins);
   std::printf("train: %zu openings -> %s\ntest:  %zu openings -> %s\n",
               out_train.size(), train.c_str(), out_test.size(), test.c_str());
   return 0;
}
