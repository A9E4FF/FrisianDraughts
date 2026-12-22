// Summed-vector evaluation: features and forward pass.  See nnet.hpp.

#include <algorithm>
#include <cmath>
#include <cstdio>
#include <cstddef>
#include <cstdlib>
#include <cstring>
#if defined(_WIN32)
#include <malloc.h>
#endif
#include <new>

#if defined(__BMI2__) || defined(__x86_64__) || defined(_M_X64)
#include <immintrin.h>
#endif

#include "nnet.hpp"

namespace nn {

namespace {

// Scan's sparse layout (see common.cpp): dense square 0..49 -> bit position
const int Sparse[50] {
    0,  1,  2,  3,  4,
    6,  7,  8,  9, 10,
   13, 14, 15, 16, 17,
   19, 20, 21, 22, 23,
   26, 27, 28, 29, 30,
   32, 33, 34, 35, 36,
   39, 40, 41, 42, 43,
   45, 46, 47, 48, 49,
   52, 53, 54, 55, 56,
   58, 59, 60, 61, 62,
};

int  Dense[64];                                 // bit position -> dense square (-1 if none)
int  Window_Square[Windows][Squares];           // view-dense squares of each window, increasing
int  Bit_Pos[2][Windows][Squares];              // [turn][window][k] -> bit position in the real position
int  Pow3[Squares];
uint64_t Window_Mask[2][Windows];               // [turn][window] -> bits of the window squares in the real position
int  Tri[256];                                  // 8 bits -> sum of 3^k for the set bits
uint8_t Rev8[256];                              // bit reversal of a byte
uint64_t Promo_Mask[2][2];                      // [turn][0 own men / 1 opponent men] -> bits of the squares one or two steps from promotion
int  Promo_Id[2][64];                           // [turn][bit position] -> feature id (own: 0..9, opponent: 10..19)
bool Ready = false;

// tables for the fused fast path (evaluate)
int  Tri_T[2][256];                             // [turn][raw pext bits] -> sum of 3^k over the view order (reversal for Black built in)
int  Tri2_T[2][256];                            // the same, times 2 (opponent digit)
int  King_Row[2][2][64];                        // [turn][own 0 / opponent 1][bit position] -> row of Net::king

inline int popcount (uint64_t b) {
#if defined(__GNUC__) || defined(__clang__)
   return __builtin_popcountll(b);
#else
   int n = 0;
   while (b) { b &= b - 1; n++; }
   return n;
#endif
}

inline int lowest (uint64_t b) {
#if defined(__GNUC__) || defined(__clang__)
   return __builtin_ctzll(b);
#else
   int n = 0;
   while (!((b >> n) & 1)) n++;
   return n;
#endif
}

} // namespace

void init() {

   if (Ready) return;

   for (int i = 0; i < 64; i++) Dense[i] = -1;
   for (int d = 0; d < 50; d++) Dense[Sparse[d]] = d;

   Pow3[0] = 1;
   for (int k = 1; k < Squares; k++) Pow3[k] = Pow3[k - 1] * 3;

   // 3x3 grid of 4x4 windows with stride 3: rows 0-3, 3-6, 6-9 and the same for the files
   for (int wr = 0; wr < 3; wr++) {
      for (int wc = 0; wc < 3; wc++) {
         int w = wr * 3 + wc;
         int n = 0;
         for (int d = 0; d < 50; d++) {
            int row = d / 5;
            int col = 2 * (d % 5) + ((row % 2 == 0) ? 1 : 0);
            if (row >= 3 * wr && row <= 3 * wr + 3 && col >= 3 * wc && col <= 3 * wc + 3) {
               Window_Square[w][n++] = d;
            }
         }
         if (n != Squares) std::fprintf(stderr, "nnet: window %d has %d squares\n", w, n);
      }
   }

   for (int turn = 0; turn < 2; turn++) {
      for (int w = 0; w < Windows; w++) {
         for (int k = 0; k < Squares; k++) {
            int view = Window_Square[w][k];
            int real = (turn == 0) ? view : 49 - view;
            Bit_Pos[turn][w][k] = Sparse[real];
         }
      }
   }

   for (int turn = 0; turn < 2; turn++) {
      for (int w = 0; w < Windows; w++) {
         Window_Mask[turn][w] = 0;
         for (int k = 0; k < Squares; k++) Window_Mask[turn][w] |= uint64_t(1) << Bit_Pos[turn][w][k];
      }
   }

   for (int x = 0; x < 256; x++) {
      Tri[x] = 0;
      int r = 0;
      for (int k = 0; k < 8; k++) {
         if ((x >> k) & 1) { Tri[x] += Pow3[k]; r |= 1 << (7 - k); }
      }
      Rev8[x] = (uint8_t) r;
   }

   for (int turn = 0; turn < 2; turn++) {
      for (int i = 0; i < 64; i++) Promo_Id[turn][i] = -1;
      Promo_Mask[turn][0] = Promo_Mask[turn][1] = 0;
      for (int view = 5; view <= 14; view++) {
         int real = (turn == 0) ? view : 49 - view;
         Promo_Mask[turn][0] |= uint64_t(1) << Sparse[real];
         Promo_Id[turn][Sparse[real]] = view - 5;
      }
      for (int view = 35; view <= 44; view++) {
         int real = (turn == 0) ? view : 49 - view;
         Promo_Mask[turn][1] |= uint64_t(1) << Sparse[real];
         Promo_Id[turn][Sparse[real]] = 10 + (view - 35);
      }
   }

   for (int turn = 0; turn < 2; turn++) {
      for (int x = 0; x < 256; x++) {
         int v = (turn == 0) ? x : Rev8[x];
         Tri_T[turn][x]  = Tri[v];
         Tri2_T[turn][x] = 2 * Tri[v];
      }
      for (int side = 0; side < 2; side++) {
         for (int i = 0; i < 64; i++) {
            int d = Dense[i];
            King_Row[turn][side][i] = (d < 0) ? 0 : 50 * side + ((turn == 0) ? d : 49 - d);
         }
      }
   }

   Ready = true;
}

void extract(const RawPos & p, Features & f) {

   const int t = p.turn;

   const uint64_t own_man = (t == 0) ? p.wm : p.bm;
   const uint64_t opp_man = (t == 0) ? p.bm : p.wm;
   const uint64_t own_king = (t == 0) ? p.wk : p.bk;
   const uint64_t opp_king = (t == 0) ? p.bk : p.wk;

   // windows: 8 own-man bits and 8 opponent-man bits per window, in the order of the window squares

   for (int w = 0; w < Windows; w++) {
#if defined(__BMI2__)
      unsigned own = (unsigned) _pext_u64(own_man, Window_Mask[t][w]);
      unsigned opp = (unsigned) _pext_u64(opp_man, Window_Mask[t][w]);
      if (t != 0) { own = Rev8[own]; opp = Rev8[opp]; } // real bit order is the reverse of the view order
      f.window[w] = Tri[own] + 2 * Tri[opp];
#else
      int index = 0;
      for (int k = 0; k < Squares; k++) {
         int bp = Bit_Pos[t][w][k];
         int digit = int((own_man >> bp) & 1) + 2 * int((opp_man >> bp) & 1);
         index += digit * Pow3[k];
      }
      f.window[w] = index;
#endif
   }

   // kings

   f.nk = 0;

   for (uint64_t b = own_king; b != 0; b &= b - 1) {
      int d = Dense[lowest(b)];
      int view = (t == 0) ? d : 49 - d;
      f.king[f.nk++] = view;
   }

   for (uint64_t b = opp_king; b != 0; b &= b - 1) {
      int d = Dense[lowest(b)];
      int view = (t == 0) ? d : 49 - d;
      f.king[f.nk++] = 50 + view;
   }

   // men about to promote

   f.np = 0;

   for (uint64_t b = own_man & Promo_Mask[t][0]; b != 0; b &= b - 1) f.promo[f.np++] = Promo_Id[t][lowest(b)];
   for (uint64_t b = opp_man & Promo_Mask[t][1]; b != 0; b &= b - 1) f.promo[f.np++] = Promo_Id[t][lowest(b)];

   // material

   int om = std::min(popcount(own_man), Men_Max);
   int pm = std::min(popcount(opp_man), Men_Max);
   int ok = std::min(popcount(own_king), King_Cap);
   int pk = std::min(popcount(opp_king), King_Cap);

   f.mat = ((om * (King_Cap + 1) + ok) * (Men_Max + 1) + pm) * (King_Cap + 1) + pk;

   // king restriction (own and opponent counters)

   int oc = std::min(std::max(p.count[t], 0), 3);
   int pc = std::min(std::max(p.count[1 - t], 0), 3);
   f.wolf = oc * 4 + pc;
}

float Net::forward(const Features & f, float * s_out) const {

   float s[H];
   for (int j = 0; j < H; j++) s[j] = bias[j];

   for (int w = 0; w < Windows; w++) {
      const float * row = table[w][f.window[w]];
      for (int j = 0; j < H; j++) s[j] += row[j];
   }

   for (int i = 0; i < f.nk; i++) {
      const float * row = king[f.king[i]];
      for (int j = 0; j < H; j++) s[j] += row[j];
   }

   float y = out_bias + mat[f.mat] + wolf[f.wolf];

   for (int i = 0; i < f.np; i++) y += promo[f.promo[i]];

   for (int j = 0; j < H; j++) {
      float a = s[j];
      a = a < 0.0f ? 0.0f : (a > 1.0f ? 1.0f : a);
      y += out[j] * a;
   }

   if (s_out != nullptr) std::memcpy(s_out, s, sizeof(s));
   return y;
}

// ---------------------------------------------------------------------------------------------
// Fast forward pass.  It must return exactly the same float as forward(), so the order of the
// additions per lane is the same: bias, the nine windows, the kings; and for the output
// y = out_bias + mat + wolf + promo..., then out[j] * a[j] for j = 0 .. 31 in that order.
// What changes: 8 lanes at a time (AVX2, no FMA so that products stay rounded), and lanes whose
// clipped activation is 0 are skipped (adding +0.0 does not change y).
// ---------------------------------------------------------------------------------------------

#if defined(__x86_64__) && (defined(__GNUC__) || defined(__clang__)) && !defined(NN_NO_SIMD) // NN_NO_SIMD: build without the AVX2 path (for testing)

#define NN_HAVE_AVX2_PATH 1

__attribute__((target("avx2")))
static float forward_avx2(const Net & n, const Features & f) {

   static_assert(H == 32, "forward_avx2 assumes 32 lanes");

   __m256 s0 = _mm256_loadu_ps(n.bias + 0);
   __m256 s1 = _mm256_loadu_ps(n.bias + 8);
   __m256 s2 = _mm256_loadu_ps(n.bias + 16);
   __m256 s3 = _mm256_loadu_ps(n.bias + 24);

   for (int w = 0; w < Windows; w++) {
      const float * row = n.table[w][f.window[w]];
      s0 = _mm256_add_ps(s0, _mm256_loadu_ps(row + 0));
      s1 = _mm256_add_ps(s1, _mm256_loadu_ps(row + 8));
      s2 = _mm256_add_ps(s2, _mm256_loadu_ps(row + 16));
      s3 = _mm256_add_ps(s3, _mm256_loadu_ps(row + 24));
   }

   for (int i = 0; i < f.nk; i++) {
      const float * row = n.king[f.king[i]];
      s0 = _mm256_add_ps(s0, _mm256_loadu_ps(row + 0));
      s1 = _mm256_add_ps(s1, _mm256_loadu_ps(row + 8));
      s2 = _mm256_add_ps(s2, _mm256_loadu_ps(row + 16));
      s3 = _mm256_add_ps(s3, _mm256_loadu_ps(row + 24));
   }

   float y = n.out_bias + n.mat[f.mat] + n.wolf[f.wolf];
   for (int i = 0; i < f.np; i++) y += n.promo[f.promo[i]];

   const __m256 zero = _mm256_setzero_ps();
   const __m256 one  = _mm256_set1_ps(1.0f);

   alignas(32) float prod[H];
   unsigned mask = 0;

   {
      __m256 sv[4] = {s0, s1, s2, s3};
      for (int q = 0; q < 4; q++) {
         // scalar code: a = s < 0 ? 0 : (s > 1 ? 1 : s)
         __m256 a = _mm256_min_ps(_mm256_max_ps(sv[q], zero), one);
         // max/min return the second operand if either is NaN; weights are finite so this is moot
         _mm256_store_ps(prod + 8 * q, _mm256_mul_ps(_mm256_loadu_ps(n.out + 8 * q), a));
         // lane is active if s > 0 (a != 0); s == 0 gives a == 0 and product 0 as well
         mask |= unsigned(_mm256_movemask_ps(_mm256_cmp_ps(sv[q], zero, _CMP_GT_OQ))) << (8 * q);
      }
   }

   while (mask != 0) {
      int j = __builtin_ctz(mask);
      mask &= mask - 1;
      y += prod[j];
   }

   return y;
}

static bool cpu_has_avx2() {
   __builtin_cpu_init();
   return __builtin_cpu_supports("avx2") && __builtin_cpu_supports("bmi2") && __builtin_cpu_supports("popcnt");
}

static const bool Use_AVX2 = cpu_has_avx2();

#endif

float Net::forward_fast(const Features & f) const {
#if defined(NN_HAVE_AVX2_PATH)
   if (Use_AVX2) return forward_avx2(*this, f);
#endif
   return forward(f);
}


#if defined(NN_HAVE_AVX2_PATH)

__attribute__((target("avx2,bmi2,popcnt")))
static float evaluate_avx2(const Net & n, const RawPos & p) {

   static_assert(H == 32, "evaluate_avx2 assumes 32 lanes");

   const int t = p.turn;
   const uint64_t men[2]   = {p.wm, p.bm};
   const uint64_t kings[2] = {p.wk, p.bk};
   const uint64_t own_man = men[t],   opp_man = men[t ^ 1];
   const uint64_t own_king = kings[t], opp_king = kings[t ^ 1];

   // the nine rows (prefetch-friendly: all addresses are known before the first add)
   const float * row[Windows];
   for (int w = 0; w < Windows; w++) {
      const unsigned own = (unsigned) _pext_u64(own_man, Window_Mask[t][w]);
      const unsigned opp = (unsigned) _pext_u64(opp_man, Window_Mask[t][w]);
      row[w] = n.table[w][Tri_T[t][own] + Tri2_T[t][opp]];
   }

   __m256 s0 = _mm256_loadu_ps(n.bias + 0);
   __m256 s1 = _mm256_loadu_ps(n.bias + 8);
   __m256 s2 = _mm256_loadu_ps(n.bias + 16);
   __m256 s3 = _mm256_loadu_ps(n.bias + 24);

   for (int w = 0; w < Windows; w++) {
      s0 = _mm256_add_ps(s0, _mm256_loadu_ps(row[w] + 0));
      s1 = _mm256_add_ps(s1, _mm256_loadu_ps(row[w] + 8));
      s2 = _mm256_add_ps(s2, _mm256_loadu_ps(row[w] + 16));
      s3 = _mm256_add_ps(s3, _mm256_loadu_ps(row[w] + 24));
   }

   // kings: own ones first, then the opponent's, each in increasing bit order (as extract does)
   for (int side = 0; side < 2; side++) {
      for (uint64_t b = side ? opp_king : own_king; b != 0; b &= b - 1) {
         const float * kr = n.king[King_Row[t][side][__builtin_ctzll(b)]];
         s0 = _mm256_add_ps(s0, _mm256_loadu_ps(kr + 0));
         s1 = _mm256_add_ps(s1, _mm256_loadu_ps(kr + 8));
         s2 = _mm256_add_ps(s2, _mm256_loadu_ps(kr + 16));
         s3 = _mm256_add_ps(s3, _mm256_loadu_ps(kr + 24));
      }
   }

   // material, king restriction
   const int om = std::min(__builtin_popcountll(own_man), Men_Max);
   const int pm = std::min(__builtin_popcountll(opp_man), Men_Max);
   const int ok = std::min(__builtin_popcountll(own_king), King_Cap);
   const int pk = std::min(__builtin_popcountll(opp_king), King_Cap);
   const int mat = ((om * (King_Cap + 1) + ok) * (Men_Max + 1) + pm) * (King_Cap + 1) + pk;

   const int oc = std::min(std::max(p.count[t], 0), 3);
   const int pc = std::min(std::max(p.count[1 - t], 0), 3);

   float y = n.out_bias + n.mat[mat] + n.wolf[oc * 4 + pc];

   for (uint64_t b = own_man & Promo_Mask[t][0]; b != 0; b &= b - 1) y += n.promo[Promo_Id[t][__builtin_ctzll(b)]];
   for (uint64_t b = opp_man & Promo_Mask[t][1]; b != 0; b &= b - 1) y += n.promo[Promo_Id[t][__builtin_ctzll(b)]];

   const __m256 zero = _mm256_setzero_ps();
   const __m256 one  = _mm256_set1_ps(1.0f);

   alignas(32) float prod[H];
   unsigned mask = 0;
   const __m256 sv[4] = {s0, s1, s2, s3};

   for (int q = 0; q < 4; q++) {
      __m256 a = _mm256_min_ps(_mm256_max_ps(sv[q], zero), one);
      _mm256_store_ps(prod + 8 * q, _mm256_mul_ps(_mm256_loadu_ps(n.out + 8 * q), a));
      mask |= unsigned(_mm256_movemask_ps(_mm256_cmp_ps(sv[q], zero, _CMP_GT_OQ))) << (8 * q);
   }

   while (mask != 0) {
      y += prod[__builtin_ctz(mask)];
      mask &= mask - 1;
   }

   return y;
}

#endif

// ---------------------------------------------------------------------------------------------
// int16 quantised tables (experimental, changes scores slightly).
//   rows, bias:  round(x * 2048)  (fits: |x| < 16), summed with saturating int16 adds
//   out:         round(o * 8192)
//   dot:         madd(clip(s, 0, 2048), out_q) in int32, / (2048 * 8192)
// ---------------------------------------------------------------------------------------------

struct alignas(64) Quant {
   int16_t table[Windows][Configs][H];
   int16_t king[KingRows][H];
   int16_t bias[H];
   int16_t out[H];
};

static const float Q_Row = 2048.0f;
static const float Q_Out = 8192.0f;

static int16_t q16(float x, float scale) {
   float v = std::floor(x * scale + 0.5f);
   if (v > 32767.0f) v = 32767.0f;
   if (v < -32768.0f) v = -32768.0f;
   return (int16_t) v;
}

void Net::quantize() {
   void * mem = nullptr;
#if defined(_WIN32)
   mem = _aligned_malloc(sizeof(Quant), 64);
#else
   if (posix_memalign(&mem, 64, sizeof(Quant)) != 0) mem = nullptr;
#endif
   if (mem == nullptr) throw std::bad_alloc();
   Quant * c = static_cast<Quant *>(mem);
   for (int w = 0; w < Windows; w++) for (int i = 0; i < Configs; i++) for (int j = 0; j < H; j++) c->table[w][i][j] = q16(table[w][i][j], Q_Row);
   for (int i = 0; i < KingRows; i++) for (int j = 0; j < H; j++) c->king[i][j] = q16(king[i][j], Q_Row);
   for (int j = 0; j < H; j++) { c->bias[j] = q16(bias[j], Q_Row); c->out[j] = q16(out[j], Q_Out); }
   q = c;
}

#if defined(NN_HAVE_AVX2_PATH)

__attribute__((target("avx2,bmi2,popcnt")))
static float evaluate_q_avx2(const Net & n, const RawPos & p) {

   const Quant & c = *n.q;
   const int t = p.turn;
   const uint64_t men[2]   = {p.wm, p.bm};
   const uint64_t kings[2] = {p.wk, p.bk};
   const uint64_t own_man = men[t],   opp_man = men[t ^ 1];
   const uint64_t own_king = kings[t], opp_king = kings[t ^ 1];

   const int16_t * row[Windows];
   for (int w = 0; w < Windows; w++) {
      const unsigned own = (unsigned) _pext_u64(own_man, Window_Mask[t][w]);
      const unsigned opp = (unsigned) _pext_u64(opp_man, Window_Mask[t][w]);
      row[w] = c.table[w][Tri_T[t][own] + Tri2_T[t][opp]];
   }

   __m256i s0 = _mm256_load_si256((const __m256i *) (c.bias));
   __m256i s1 = _mm256_load_si256((const __m256i *) (c.bias + 16));

   for (int w = 0; w < Windows; w++) {
      s0 = _mm256_adds_epi16(s0, _mm256_load_si256((const __m256i *) (row[w])));
      s1 = _mm256_adds_epi16(s1, _mm256_load_si256((const __m256i *) (row[w] + 16)));
   }

   for (int side = 0; side < 2; side++) {
      for (uint64_t b = side ? opp_king : own_king; b != 0; b &= b - 1) {
         const int16_t * kr = c.king[King_Row[t][side][__builtin_ctzll(b)]];
         s0 = _mm256_adds_epi16(s0, _mm256_load_si256((const __m256i *) (kr)));
         s1 = _mm256_adds_epi16(s1, _mm256_load_si256((const __m256i *) (kr + 16)));
      }
   }

   const int om = std::min(__builtin_popcountll(own_man), Men_Max);
   const int pm = std::min(__builtin_popcountll(opp_man), Men_Max);
   const int ok = std::min(__builtin_popcountll(own_king), King_Cap);
   const int pk = std::min(__builtin_popcountll(opp_king), King_Cap);
   const int mat = ((om * (King_Cap + 1) + ok) * (Men_Max + 1) + pm) * (King_Cap + 1) + pk;

   const int oc = std::min(std::max(p.count[t], 0), 3);
   const int pc = std::min(std::max(p.count[1 - t], 0), 3);

   float y = n.out_bias + n.mat[mat] + n.wolf[oc * 4 + pc];

   for (uint64_t b = own_man & Promo_Mask[t][0]; b != 0; b &= b - 1) y += n.promo[Promo_Id[t][__builtin_ctzll(b)]];
   for (uint64_t b = opp_man & Promo_Mask[t][1]; b != 0; b &= b - 1) y += n.promo[Promo_Id[t][__builtin_ctzll(b)]];

   const __m256i zero = _mm256_setzero_si256();
   const __m256i one  = _mm256_set1_epi16(2048);
   s0 = _mm256_min_epi16(_mm256_max_epi16(s0, zero), one);
   s1 = _mm256_min_epi16(_mm256_max_epi16(s1, zero), one);

   __m256i d = _mm256_add_epi32(_mm256_madd_epi16(s0, _mm256_load_si256((const __m256i *) (c.out))),
                                _mm256_madd_epi16(s1, _mm256_load_si256((const __m256i *) (c.out + 16))));
   __m128i h = _mm_add_epi32(_mm256_castsi256_si128(d), _mm256_extracti128_si256(d, 1));
   h = _mm_add_epi32(h, _mm_shuffle_epi32(h, 0x4E));
   h = _mm_add_epi32(h, _mm_shuffle_epi32(h, 0xB1));

   return y + float(_mm_cvtsi128_si32(h)) * (1.0f / (Q_Row * Q_Out));
}

#endif

// ---------------------------------------------------------------------------------------------
// int8 quantised tables (experimental).
//   The tables are very uneven (typical row: values of 0.01, a few rows: values of 5), so a single
//   step per unit is too coarse.  Every row (all H values of one window state / king square) has its
//   own scale:   x ~ q * step,  q = int8,  step = max|row| / 127.
//   row, king row:  H int8 (one 32-byte load) + one int16 multiplier m = step * 2048 * 128
//   accumulator:    int16, 2048 per man (same as the int16 version); row term = mulhrs(q << 8, m)
//   The widening (q << 8) comes from unpack with zero, which permutes the units inside the
//   register (lanes 0..7, 16..23 | 8..15, 24..31); bias and out are stored in that order.
//   dot:            madd(clip(s, 0, 2048), out_q) in int32 / (2048 * 8192), as in the int16 version
// ---------------------------------------------------------------------------------------------

struct alignas(64) Quant8 {
   int8_t  table[Windows][Configs][H];
   int8_t  king[KingRows][H];
   int16_t table_m[Windows][Configs];
   int16_t king_m[KingRows];
   alignas(64) int16_t bias[H];
   alignas(64) int16_t cap[H];
   alignas(64) int16_t out[H];
   float out_scale;
};

static void quantize_row8(const float * x, int8_t * q, int16_t & m) {
   float mx = 0.0f;
   for (int j = 0; j < H; j++) mx = std::max(mx, std::fabs(x[j]));
   int mi = (int) std::floor(mx * (2048.0f * 128.0f / 127.0f) + 0.5f);
   if (mi > 32767) mi = 32767;
   m = (int16_t) mi;
   if (mi == 0) { for (int j = 0; j < H; j++) q[j] = 0; return; }
   const float inv = 128.0f * 2048.0f / float(mi);   // x * 2048 / (m / 128)
   for (int j = 0; j < H; j++) q[j] = (int8_t) std::max(-127.0f, std::min(127.0f, std::floor(x[j] * inv + 0.5f)));
}

static const float U_Range = 4.0f;

static inline int unit_s(int e, int half) { return (e / 8) * 16 + half * 8 + (e % 8); } // unit in lane e of s0 (half 0) / s1 (half 1)

void Net::quantize8() {
   void * mem = nullptr;
#if defined(_WIN32)
   mem = _aligned_malloc(sizeof(Quant8), 64);
#else
   if (posix_memalign(&mem, 64, sizeof(Quant8)) != 0) mem = nullptr;
#endif
   if (mem == nullptr) throw std::bad_alloc();
   Quant8 * c = static_cast<Quant8 *>(mem);

   // unit scale u_j (the largest entry of unit j is U_Range in the normalised domain)
   float u[H];
   for (int j = 0; j < H; j++) {
      float m = 1e-6f;
      for (int w = 0; w < Windows; w++) for (int i = 0; i < Configs; i++) m = std::max(m, std::fabs(table[w][i][j]));
      for (int i = 0; i < KingRows; i++) m = std::max(m, std::fabs(king[i][j]));
      u[j] = m / U_Range;
   }
   float x[H];
   for (int w = 0; w < Windows; w++) for (int i = 0; i < Configs; i++) {
      for (int j = 0; j < H; j++) x[j] = table[w][i][j] / u[j];
      quantize_row8(x, c->table[w][i], c->table_m[w][i]);
   }
   for (int i = 0; i < KingRows; i++) {
      for (int j = 0; j < H; j++) x[j] = king[i][j] / u[j];
      quantize_row8(x, c->king[i], c->king_m[i]);
   }
   float om = 1e-9f;
   for (int j = 0; j < H; j++) om = std::max(om, std::fabs(out[j]) * u[j]);
   float qo = 32767.0f / om;
   for (;;) { // keep the int32 dot product from overflowing
      double bound = 0.0;
      for (int j = 0; j < H; j++) bound += std::floor(Q_Row / u[j] + 0.5) * std::fabs(std::floor(out[j] * u[j] * qo + 0.5f));
      if (bound < 2.0e9) break;
      qo *= 0.5f;
   }
   for (int h = 0; h < 2; h++) {
      for (int e = 0; e < 16; e++) {
         const int j = unit_s(e, h);
         c->bias[h * 16 + e] = q16(bias[j] / u[j], Q_Row);
         c->cap[h * 16 + e]  = q16(1.0f / u[j], Q_Row);
         c->out[h * 16 + e]  = q16(out[j] * u[j], qo);
      }
   }
   c->out_scale = 1.0f / (Q_Row * qo);
   q8 = c;
}

#if defined(NN_HAVE_AVX2_PATH)

__attribute__((target("avx2,bmi2,popcnt")))
static float evaluate_q8_avx2(const Net & n, const RawPos & p) {

   const Quant8 & c = *n.q8;
   const int t = p.turn;
   const uint64_t men[2]   = {p.wm, p.bm};
   const uint64_t kings[2] = {p.wk, p.bk};
   const uint64_t own_man = men[t],   opp_man = men[t ^ 1];
   const uint64_t own_king = kings[t], opp_king = kings[t ^ 1];

   const __m256i zero = _mm256_setzero_si256();
   __m256i s0 = _mm256_load_si256((const __m256i *) (c.bias));
   __m256i s1 = _mm256_load_si256((const __m256i *) (c.bias + 16));

   for (int w = 0; w < Windows; w++) {
      const unsigned own = (unsigned) _pext_u64(own_man, Window_Mask[t][w]);
      const unsigned opp = (unsigned) _pext_u64(opp_man, Window_Mask[t][w]);
      const int cfg = Tri_T[t][own] + Tri2_T[t][opp];
      const __m256i r = _mm256_load_si256((const __m256i *) (c.table[w][cfg]));
      const __m256i m = _mm256_set1_epi16(c.table_m[w][cfg]);
      s0 = _mm256_adds_epi16(s0, _mm256_mulhrs_epi16(_mm256_unpacklo_epi8(zero, r), m));
      s1 = _mm256_adds_epi16(s1, _mm256_mulhrs_epi16(_mm256_unpackhi_epi8(zero, r), m));
   }

   for (int side = 0; side < 2; side++) {
      for (uint64_t b = side ? opp_king : own_king; b != 0; b &= b - 1) {
         const int k = King_Row[t][side][__builtin_ctzll(b)];
         const __m256i r = _mm256_load_si256((const __m256i *) (c.king[k]));
         const __m256i m = _mm256_set1_epi16(c.king_m[k]);
         s0 = _mm256_adds_epi16(s0, _mm256_mulhrs_epi16(_mm256_unpacklo_epi8(zero, r), m));
         s1 = _mm256_adds_epi16(s1, _mm256_mulhrs_epi16(_mm256_unpackhi_epi8(zero, r), m));
      }
   }

   const int om = std::min(__builtin_popcountll(own_man), Men_Max);
   const int pm = std::min(__builtin_popcountll(opp_man), Men_Max);
   const int ok = std::min(__builtin_popcountll(own_king), King_Cap);
   const int pk = std::min(__builtin_popcountll(opp_king), King_Cap);
   const int mat = ((om * (King_Cap + 1) + ok) * (Men_Max + 1) + pm) * (King_Cap + 1) + pk;

   const int oc = std::min(std::max(p.count[t], 0), 3);
   const int pc = std::min(std::max(p.count[1 - t], 0), 3);

   float y = n.out_bias + n.mat[mat] + n.wolf[oc * 4 + pc];

   for (uint64_t b = own_man & Promo_Mask[t][0]; b != 0; b &= b - 1) y += n.promo[Promo_Id[t][__builtin_ctzll(b)]];
   for (uint64_t b = opp_man & Promo_Mask[t][1]; b != 0; b &= b - 1) y += n.promo[Promo_Id[t][__builtin_ctzll(b)]];

   s0 = _mm256_min_epi16(_mm256_max_epi16(s0, zero), _mm256_load_si256((const __m256i *) (c.cap)));
   s1 = _mm256_min_epi16(_mm256_max_epi16(s1, zero), _mm256_load_si256((const __m256i *) (c.cap + 16)));

   __m256i d = _mm256_add_epi32(_mm256_madd_epi16(s0, _mm256_load_si256((const __m256i *) (c.out))),
                                _mm256_madd_epi16(s1, _mm256_load_si256((const __m256i *) (c.out + 16))));
   __m128i h = _mm_add_epi32(_mm256_castsi256_si128(d), _mm256_extracti128_si256(d, 1));
   h = _mm_add_epi32(h, _mm_shuffle_epi32(h, 0x4E));
   h = _mm_add_epi32(h, _mm_shuffle_epi32(h, 0xB1));

   return y + float(_mm_cvtsi128_si32(h)) * c.out_scale;
}

#endif

// ---------------------------------------------------------------------------------------------
// int16 tables with a scale fitted to the net, int32 accumulator (NN_QUANT=32).
//   The plain int16 path stores rows at 2048 per man and sums them with saturating int16 adds,
//   so any entry beyond 16 men is clamped and large partial sums saturate.  Here the row scale
//   is the largest power of two <= 2048 that keeps every entry inside int16, and the sum is
//   kept in int32 (no saturation, order independent).
// ---------------------------------------------------------------------------------------------

struct alignas(64) QuantW {
   int16_t table[Windows][Configs][H];
   int16_t king[KingRows][H];
   alignas(64) int32_t bias[H];
   alignas(64) int32_t out[H];
   int32_t one;
   float out_scale;
};

void Net::quantize_w() {
   void * mem = nullptr;
#if defined(_WIN32)
   mem = _aligned_malloc(sizeof(QuantW), 64);
#else
   if (posix_memalign(&mem, 64, sizeof(QuantW)) != 0) mem = nullptr;
#endif
   if (mem == nullptr) throw std::bad_alloc();
   QuantW * c = static_cast<QuantW *>(mem);
   float mx = 0.0f;
   for (int w = 0; w < Windows; w++) for (int i = 0; i < Configs; i++) for (int j = 0; j < H; j++) mx = std::max(mx, std::fabs(table[w][i][j]));
   for (int i = 0; i < KingRows; i++) for (int j = 0; j < H; j++) mx = std::max(mx, std::fabs(king[i][j]));
   float qr = 2048.0f;
   while (qr > 1.0f && mx * qr > 32767.0f) qr *= 0.5f;
   for (int w = 0; w < Windows; w++) for (int i = 0; i < Configs; i++) for (int j = 0; j < H; j++) c->table[w][i][j] = q16(table[w][i][j], qr);
   for (int i = 0; i < KingRows; i++) for (int j = 0; j < H; j++) c->king[i][j] = q16(king[i][j], qr);
   for (int j = 0; j < H; j++) { c->bias[j] = (int32_t) std::floor(bias[j] * qr + 0.5f); c->out[j] = q16(out[j], Q_Out); }
   c->one = (int32_t) qr;
   c->out_scale = 1.0f / (qr * Q_Out);
   qw = c;
}

#if defined(NN_HAVE_AVX2_PATH)

__attribute__((target("avx2,bmi2,popcnt")))
static inline void acc_row_w(__m256i s[4], const int16_t * r) {
   const __m256i a = _mm256_load_si256((const __m256i *) r);
   const __m256i b = _mm256_load_si256((const __m256i *) (r + 16));
   s[0] = _mm256_add_epi32(s[0], _mm256_cvtepi16_epi32(_mm256_castsi256_si128(a)));
   s[1] = _mm256_add_epi32(s[1], _mm256_cvtepi16_epi32(_mm256_extracti128_si256(a, 1)));
   s[2] = _mm256_add_epi32(s[2], _mm256_cvtepi16_epi32(_mm256_castsi256_si128(b)));
   s[3] = _mm256_add_epi32(s[3], _mm256_cvtepi16_epi32(_mm256_extracti128_si256(b, 1)));
}

__attribute__((target("avx2,bmi2,popcnt")))
static float evaluate_qw_avx2(const Net & n, const RawPos & p) {

   const QuantW & c = *n.qw;
   const int t = p.turn;
   const uint64_t men[2]   = {p.wm, p.bm};
   const uint64_t kings[2] = {p.wk, p.bk};
   const uint64_t own_man = men[t],   opp_man = men[t ^ 1];
   const uint64_t own_king = kings[t], opp_king = kings[t ^ 1];

   __m256i s[4];
   for (int k = 0; k < 4; k++) s[k] = _mm256_load_si256((const __m256i *) (c.bias + 8 * k));

   for (int w = 0; w < Windows; w++) {
      const unsigned own = (unsigned) _pext_u64(own_man, Window_Mask[t][w]);
      const unsigned opp = (unsigned) _pext_u64(opp_man, Window_Mask[t][w]);
      acc_row_w(s, c.table[w][Tri_T[t][own] + Tri2_T[t][opp]]);
   }
   for (int side = 0; side < 2; side++) {
      for (uint64_t b = side ? opp_king : own_king; b != 0; b &= b - 1) {
         acc_row_w(s, c.king[King_Row[t][side][__builtin_ctzll(b)]]);
      }
   }

   const int om = std::min(__builtin_popcountll(own_man), Men_Max);
   const int pm = std::min(__builtin_popcountll(opp_man), Men_Max);
   const int ok = std::min(__builtin_popcountll(own_king), King_Cap);
   const int pk = std::min(__builtin_popcountll(opp_king), King_Cap);
   const int mat = ((om * (King_Cap + 1) + ok) * (Men_Max + 1) + pm) * (King_Cap + 1) + pk;
   const int oc = std::min(std::max(p.count[t], 0), 3);
   const int pc = std::min(std::max(p.count[1 - t], 0), 3);
   float y = n.out_bias + n.mat[mat] + n.wolf[oc * 4 + pc];
   for (uint64_t b = own_man & Promo_Mask[t][0]; b != 0; b &= b - 1) y += n.promo[Promo_Id[t][__builtin_ctzll(b)]];
   for (uint64_t b = opp_man & Promo_Mask[t][1]; b != 0; b &= b - 1) y += n.promo[Promo_Id[t][__builtin_ctzll(b)]];

   const __m256i zero = _mm256_setzero_si256();
   const __m256i one  = _mm256_set1_epi32(c.one);
   __m256i d = zero;
   for (int k = 0; k < 4; k++) {
      const __m256i a = _mm256_min_epi32(_mm256_max_epi32(s[k], zero), one);
      d = _mm256_add_epi32(d, _mm256_mullo_epi32(a, _mm256_load_si256((const __m256i *) (c.out + 8 * k))));
   }
   __m128i h = _mm_add_epi32(_mm256_castsi256_si128(d), _mm256_extracti128_si256(d, 1));
   h = _mm_add_epi32(h, _mm_shuffle_epi32(h, 0x4E));
   h = _mm_add_epi32(h, _mm_shuffle_epi32(h, 0xB1));
   return y + float(_mm_cvtsi128_si32(h)) * c.out_scale;
}

#endif

float Net::evaluate(const RawPos & p) const {
#if defined(NN_HAVE_AVX2_PATH)
   if (Use_AVX2 && qw != nullptr) return evaluate_qw_avx2(*this, p);
   if (Use_AVX2 && q8 != nullptr) return evaluate_q8_avx2(*this, p);
   if (Use_AVX2 && q != nullptr) return evaluate_q_avx2(*this, p);
#endif
#if defined(NN_HAVE_AVX2_PATH)
   if (Use_AVX2) return evaluate_avx2(*this, p);
#endif
   Features f;
   extract(p, f);
   return forward(f);
}

Net * net_new() {
   // 64-byte aligned, so that a table row (128 bytes) covers exactly two cache lines
   void * mem = nullptr;
#if defined(_WIN32)
   mem = _aligned_malloc(sizeof(Net), 64);
#else
   if (posix_memalign(&mem, 64, sizeof(Net)) != 0) mem = nullptr;
#endif
   if (mem == nullptr) throw std::bad_alloc();
   std::memset(mem, 0, sizeof(Net));
   return static_cast<Net *>(mem);
}

void net_init_material(Net & net) {

   const float king_value = 2.0f;

   for (int om = 0; om <= Men_Max; om++)
   for (int ok = 0; ok <= King_Cap; ok++)
   for (int pm = 0; pm <= Men_Max; pm++)
   for (int pk = 0; pk <= King_Cap; pk++) {
      int index = ((om * (King_Cap + 1) + ok) * (Men_Max + 1) + pm) * (King_Cap + 1) + pk;
      net.mat[index] = float(om - pm) + king_value * float(ok - pk);
   }
}

// file payload: the members, without the padding that the alignment adds at the end
static const size_t Net_Bytes = offsetof(Net, out_bias) + sizeof(float);

static const char Magic[8] = {'F', 'N', 'E', 'T', '0', '0', '0', '1'};

bool net_save(const Net & net, const std::string & file_name) {

   std::FILE * f = std::fopen(file_name.c_str(), "wb");
   if (f == nullptr) return false;

   int32_t dims[4] = {H, Windows, Configs, Mat_Size};
   bool ok = std::fwrite(Magic, 1, 8, f) == 8
          && std::fwrite(dims, sizeof(int32_t), 4, f) == 4
          && std::fwrite(&net, Net_Bytes, 1, f) == 1;

   return std::fclose(f) == 0 && ok;
}

bool net_load(Net & net, const std::string & file_name, std::string & error) {

   std::FILE * f = std::fopen(file_name.c_str(), "rb");
   if (f == nullptr) { error = "unable to open \"" + file_name + "\""; return false; }

   char magic[8];
   int32_t dims[4];

   bool ok = std::fread(magic, 1, 8, f) == 8 && std::memcmp(magic, Magic, 8) == 0;
   if (!ok) { std::fclose(f); error = "\"" + file_name + "\" is not an evaluation file"; return false; }

   ok = std::fread(dims, sizeof(int32_t), 4, f) == 4
     && dims[0] == H && dims[1] == Windows && dims[2] == Configs && dims[3] == Mat_Size;
   if (!ok) { std::fclose(f); error = "\"" + file_name + "\" has a different network size"; return false; }

   ok = std::fread(&net, Net_Bytes, 1, f) == 1;
   std::fclose(f);
   if (!ok) error = "\"" + file_name + "\" is truncated";
   return ok;
}

} // namespace nn
