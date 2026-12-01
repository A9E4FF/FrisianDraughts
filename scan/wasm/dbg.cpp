#include <cstdio>
#include <iostream>
#include "../src/nnet.hpp"
#include "../src/var.hpp"
#include <emscripten/emscripten.h>
extern "C" EMSCRIPTEN_KEEPALIVE int dbg() {
  fprintf(stderr, "A\n");
  nn::init();
  fprintf(stderr, "B\n");
  nn::Net * n = nn::net_new();
  fprintf(stderr, "C\n");
  std::string err;
  bool ok = nn::net_load(*n, "data/eval_frisian.net", err);
  fprintf(stderr, "D %d %s\n", ok, err.c_str());
  return ok;
}
