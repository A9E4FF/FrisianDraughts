
// includes

#include <cstdlib>
#include <fstream>
#include <iostream>
#include <map>
#include <string>

#include "common.hpp"
#include "libmy.hpp"
#include "thread.hpp"
#include "util.hpp" // for string_is_nat
#include "var.hpp"

namespace var {

// variables

Variant_Type Variant;
bool Book;
int  Book_Ply;
int  Book_Margin;
bool Ponder;
bool SMP;
int  Threads;
int  TT_Size;
int  Multi_PV;
bool BB;
int  BB_Size;

bool DXP_Server;
std::string DXP_Host;
int  DXP_Port;
bool DXP_Initiator;
int  DXP_Time;
int  DXP_Moves;
bool DXP_Board;
bool DXP_Search;

static std::map<std::string, std::string> Var;

struct Range { int min; int max; };

static const std::map<std::string, Range> Int_Range {
   { "book-ply",    { 0,    20 } },
   { "book-margin", { 0,   100 } },
   { "threads",     { 1,    16 } }, // Search_Global::m_sl
   { "tt-size",     { 16,   30 } },
   { "bb-size",     { 0,     7 } },
   { "multi-pv",    { 1,    10 } },
   { "dxp-port",    { 1, 65535 } },
   { "dxp-time",    { 0,   999 } },
   { "dxp-moves",   { 0,   999 } },
};

// prototypes

static bool get_bool (const std::string & name);
static int  get_int  (const std::string & name);

// functions

void init() {

   set("variant", "normal");
   set("book", "true");
   set("book-ply", "4");
   set("book-margin", "4");
   set("ponder", "false");
   set("threads", "1");
   set("tt-size", "24");
   set("bb-size", "5");
   set("multi-pv", "1");

   set("dxp-server", "true");
   set("dxp-host", "127.0.0.1");
   set("dxp-port", "27531");
   set("dxp-initiator", "false");
   set("dxp-time", "5");
   set("dxp-moves", "75");
   set("dxp-board", "false");
   set("dxp-search", "false");

   update();
}

void load(const std::string & file_name) {

   std::ifstream file(file_name);

   if (!file) {
      std::cerr << "unable to open file \"" << file_name << "\"" << std::endl;
      quit(EXIT_FAILURE);
   }

   while (true) {

      std::string name;
      file >> name;
      if (file.eof()) break;

      if (name == "#") { // comment

         std::string comment;
         std::getline(file, comment);

         if (file.eof()) {
            std::cerr << "invalid INI file" << std::endl;
            quit(EXIT_FAILURE);
         }

         file >> name;
         if (file.eof()) break;
      }

      std::string sep;
      file >> sep;
      if (file.eof() || sep != "=") {
         std::cerr << "invalid INI file" << std::endl;
         quit(EXIT_FAILURE);
      }

      std::string value;
      file >> value;
      if (file.eof()) {
         std::cerr << "invalid INI file" << std::endl;
         quit(EXIT_FAILURE);
      }

      if (is_param(name) && !is_valid(name, value)) {
         std::cerr << "invalid value in \"" << file_name << "\": " << name << " = " << value << std::endl;
         quit(EXIT_FAILURE);
      }

      set(name, value);
   }

   update();
}

void update() {

   std::string variant = get("variant");

   if (false) {
   } else if (variant == "normal") {
      Variant = Normal;
   } else if (variant == "killer") {
      Variant = Killer;
   } else if (variant == "breakthrough" || variant == "bt") {
      Variant = BT;
   } else if (variant == "frisian") {
      Variant = Frisian;
   } else if (variant == "losing") {
      Variant = Losing;
   } else {
      std::cerr << "error: variant = \"" << variant << "\"" << std::endl;
      quit(EXIT_FAILURE);
   }

   Book        = get_bool("book");
   Book_Ply    = get_int("book-ply");
   Book_Margin = get_int("book-margin");
   Ponder      = get_bool("ponder");
   Threads     = get_int("threads");
   SMP         = Threads > 1;
   TT_Size     = 1 << get_int("tt-size");
   BB_Size     = get_int("bb-size");
   BB          = BB_Size > 0;

   Multi_PV    = get_int("multi-pv");

   DXP_Server    = get_bool("dxp-server");
   DXP_Host      = get("dxp-host");
   DXP_Port      = get_int("dxp-port");
   DXP_Initiator = get_bool("dxp-initiator");
   DXP_Time      = get_int("dxp-time");
   DXP_Moves     = get_int("dxp-moves");
   DXP_Board     = get_bool("dxp-board");
   DXP_Search    = get_bool("dxp-search");
}

bool is_param(const std::string & name) {
   return Var.find(name) != Var.end();
}

bool is_valid(const std::string & name, const std::string & value) {

   if (!is_param(name)) return false;

   if (name == "variant") {
      return value == "normal" || value == "killer" || value == "breakthrough" || value == "bt"
          || value == "frisian" || value == "losing";
   }

   if (name == "dxp-host") return !value.empty();

   auto it = Int_Range.find(name);
   if (it == Int_Range.end()) return value == "true" || value == "false"; // all others are booleans

   if (value.empty() || value.size() > 6 || !string_is_nat(value)) return false;

   int n = std::stoi(value);
   return n >= it->second.min && n <= it->second.max;
}

std::string get(const std::string & name) {

   if (Var.find(name) == Var.end()) {
      std::cerr << "unknown variable: \"" << name << "\"" << std::endl;
      quit(EXIT_FAILURE);
   }

   return Var[name];
}

void set(const std::string & name, const std::string & value) {
   Var[name] = value;
}

static bool get_bool(const std::string & name) {

   std::string value = get(name);

   if (value == "true") {
      return true;
   } else if (value == "false") {
      return false;
   } else {
      std::cerr << "not a boolean: variable " << name << " = \"" << value << "\"" << std::endl;
      quit(EXIT_FAILURE);
      return false;
   }
}

static int get_int(const std::string & name) {
   return std::stoi(get(name));
}

std::string variant_name() {

   switch (Variant) {
      case Normal :  return "";
      case Killer :  return "_killer";
      case BT :      return "_bt";
      case Frisian : return "_frisian";
      case Losing :  return "_losing";
   }

   return "";
}

} // namespace var

