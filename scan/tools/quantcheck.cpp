// Quantisation error check: float vs int16 (old) vs int16 fitted+int32 sums (NN_QUANT=32) vs int8 vs simulated steps.
// Build (from scan/): g++ -std=c++14 -O2 -mpopcnt -mbmi2 -pthread -Isrc -o tools/quantcheck tools/quantcheck.cpp src/nnet.cpp
// Run: tools/quantcheck net.bin samples1.bin [samples2.bin ...]   (datagen .bin files)
#include <cmath>
#include <cstdio>
#include <cstring>
#include <fstream>
#include <vector>
#include <string>
#include <algorithm>
#include "nnet.hpp"
using namespace nn;
static float sig(float x){return 1.f/(1.f+std::exp(-x));}
int main(int argc,char**argv){
  std::string netf=argv[1]; std::vector<Sample> S;
  for(int i=2;i<argc;i++){std::ifstream f(argv[i],std::ios::binary);Sample s;while(f.read((char*)&s,sizeof s))S.push_back(s);}
  init(); std::string err;
  Net*fl=net_new(); net_load(*fl,netf,err);
  Net*n16=net_new(); net_load(*n16,netf,err); n16->quantize();
  Net*n8=net_new(); net_load(*n8,netf,err); n8->quantize8();
  Net*nw=net_new(); net_load(*nw,netf,err); nw->quantize_w();
  // table stats
  std::vector<float> a; for(int w=0;w<Windows;w++)for(int i=0;i<Configs;i++)for(int j=0;j<H;j++)a.push_back(std::fabs(fl->table[w][i][j]));
  std::sort(a.begin(),a.end()); size_t N=a.size();
  printf("table |w|: median %.4f p90 %.4f p99 %.4f p99.9 %.4f max %.4f ; out max %.4f\n",a[N/2],a[N*9/10],a[N*99/100],a[N*999/1000],a[N-1],
    [&]{float m=0;for(int j=0;j<H;j++)m=std::max(m,std::fabs(fl->out[j]));return m;}());
  // simulated uniform variants
  struct V{const char*name;float step;float ostep;};
  float gmax=a[N-1];
  std::vector<V> vs={{"int8 global scale (sim)",gmax/127,1.f/8192},{"int12 (sim, step 1/128)",1.f/128,1.f/8192},
     {"int16 step 1/512 (sim)",1.f/512,1.f/8192},{"int16 step 1/2048 (sim)",1.f/2048,1.f/8192},
     {"int24 step 2^-19 (sim)",1.f/(1<<19),1.f/(1<<19)},{"int32 step 2^-24 (sim)",1.f/(1<<24),1.f/(1<<24)},{"int16 1/2048 clamp16 (sim)",-1.f/2048,1.f/8192}};
  std::vector<Net*> sims;
  for(auto&v:vs){Net*n=net_new();net_load(*n,netf,err);auto r=[&](float&x,float s){bool c=s<0;s=std::fabs(s);x=std::round(x/s)*s;if(c)x=std::max(-16.f,std::min(16.f,x));};
    for(int w=0;w<Windows;w++)for(int i=0;i<Configs;i++)for(int j=0;j<H;j++)r(n->table[w][i][j],v.step);
    for(int i=0;i<KingRows;i++)for(int j=0;j<H;j++)r(n->king[i][j],v.step);
    for(int j=0;j<H;j++){r(n->bias[j],v.step);r(n->out[j],v.ostep);} sims.push_back(n);}
  auto report=[&](const char*name,auto fn){double sad=0,mx=0,loss=0;long diff=0,diff2=0;
    for(auto&s:S){RawPos p=to_raw(s);float f=fl->evaluate(p),q=fn(p);double d=std::fabs(q-f)*100;sad+=d;mx=std::max(mx,d);
      if(std::lround(f*100)!=std::lround(q*100))diff++; if(std::fabs(std::lround(f*100)-std::lround(q*100))>=3)diff2++;
      float t=0.75f*sig(s.score/100.f/0.8f)+0.25f*(s.result+1)/2.f; float y=sig(q/0.8f); loss+=(y-t)*(y-t);}
    printf("%-28s mean|d| %6.3f cm  max %6.2f cm  scores differ %5.1f%%  >=3cm %5.2f%%  mse %.6f\n",name,sad/S.size(),mx,100.*diff/S.size(),100.*diff2/S.size(),loss/S.size());};
  {long big=0,bigk=0;for(int w=0;w<Windows;w++)for(int i=0;i<Configs;i++)for(int j=0;j<H;j++)if(std::fabs(fl->table[w][i][j])>=16)big++;
   for(int i=0;i<KingRows;i++)for(int j=0;j<H;j++)if(std::fabs(fl->king[i][j])>=16)bigk++;
   long hit=0;for(auto&s:S){RawPos p=to_raw(s);Features f;extract(p,f);bool h=false;for(int w=0;w<Windows;w++)for(int j=0;j<H;j++)if(std::fabs(fl->table[w][f.window[w]][j])>=16)h=true;
     for(int k=0;k<f.nk;k++)for(int j=0;j<H;j++)if(std::fabs(fl->king[f.king[k]][j])>=16)h=true; hit+=h;}
   printf("entries |w|>=16: table %ld king %ld; positions touching one: %.2f%%\n",big,bigk,100.*hit/S.size());}
  printf("%zu positions\n",S.size());
  report("float (engine)",[&](RawPos&p){return fl->evaluate(p);});
  report("int16 (engine)",[&](RawPos&p){return n16->evaluate(p);});
  report("int16 fitted+int32 acc (new)",[&](RawPos&p){return nw->evaluate(p);});
  report("int8 per-row (engine)",[&](RawPos&p){return n8->evaluate(p);});
  for(size_t k=0;k<vs.size();k++)report(vs[k].name,[&](RawPos&p){Features f;extract(p,f);return sims[k]->forward(f);});
}
