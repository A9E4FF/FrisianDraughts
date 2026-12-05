// Certificate search for drawn positions with N attacker kings against one king, attackers
// to move (Malay rules as in kings_retro.cpp, whose move generator is copied here).
// A position is a proven draw when the attackers have no capture, have a legal move, and after
// every attacker move the lone king has a maximal capture into a position (attackers to move)
// that is not an attacker win: by the exact table for <= 4 attackers, or because it is itself
// in the given list of proven draws (5 or more attackers).  Each hit is a complete proof;
// positions that need a quiet defender reply are not found (the search gives a lower bound).
//
// Build: g++ -O3 -std=c++17 -o kings_lonedraw kings_lonedraw.cpp
// Run:   ./kings_lonedraw N part nparts k4.bin draws.txt   (search; draws.txt: "D a1 a2 ..." lines)
//        ./kings_lonedraw N -1 1 k4.bin draws.txt < positions   (print each certificate)
// Retrograde analysis of kings-only Malay endgames: K attacker kings (side W) against
// one defender king (side B) on the 10x10 board.  Rules as in malay_ref.py: gap capture
// (a king needs an empty square between itself and the target, lands anywhere beyond),
// kings move along diagonals and rows/columns, capture is mandatory and maximal (all
// kings, so the most captured pieces), club rule (stuck side with pieces wins, a side
// without pieces loses).  No men, so the three-quiet-move limit does not apply.
//
// Build: g++ -O2 -std=c++17 -o kings_retro kings_retro.cpp
// Run:   ./kings_retro K [dump.bin]
#include <bits/stdc++.h>
using namespace std;
typedef unsigned long long u64;
typedef unsigned int u32;
static const int N = 10, NS = 50;
int sqr[NS], sqc[NS];
int idxOf[N][N];
int dirs[8][2] = {{-1,-1},{-1,1},{1,-1},{1,1},{-2,0},{2,0},{0,-2},{0,2}};
int ray[NS][8][12];   // squares along each ray, -1 terminated
int K;

void initBoard() {
    int n = 0;
    memset(idxOf, -1, sizeof idxOf);
    for (int r = 0; r < N; r++) for (int c = 0; c < N; c++) if ((r + c) % 2 == 1) { sqr[n] = r; sqc[n] = c; idxOf[r][c] = n++; }
    for (int s = 0; s < NS; s++) for (int d = 0; d < 8; d++) {
        int k = 0, r = sqr[s] + dirs[d][0], c = sqc[s] + dirs[d][1];
        while (r >= 0 && r < N && c >= 0 && c < N && (r + c) % 2 == 1) { ray[s][d][k++] = idxOf[r][c]; r += dirs[d][0]; c += dirs[d][1]; }
        ray[s][d][k] = -1;
    }
}

struct Pos { u64 A; int D; int side; };   // A: attacker bitmask, D: defender square or -1; side 0 = W (attackers), 1 = B
typedef pair<u64,int> MoveRes;           // (new own mask, ...) unused

// generate successors of a position; returns number of legal moves, fills out[] with (A', D', side')
struct Succ { u64 A; int D; };

static void captureRec(u64 occ, u64 ownOther, u64 enemyAll, int at, u64 taken, int ncap, int start,
                       vector<array<u64,3>>& out, int& bestN, u64 ownMask) {
    // occ: all occupied squares with the start lifted (captured pieces stay)
    bool found = false;
    for (int d = 0; d < 8; d++) {
        int k = 0;
        while (ray[at][d][k] >= 0 && !((occ >> ray[at][d][k]) & 1)) k++;
        if (ray[at][d][k] < 0) continue;
        if (k == 0) continue;                       // adjacent piece: no gap
        int over = ray[at][d][k];
        if (!((enemyAll >> over) & 1)) continue;    // own piece
        if ((taken >> over) & 1) continue;          // already captured
        for (int j = k + 1; ray[at][d][j] >= 0 && !((occ >> ray[at][d][j]) & 1); j++) {
            found = true;
            captureRec(occ, ownOther, enemyAll, ray[at][d][j], taken | (1ULL << over), ncap + 1, start, out, bestN, ownMask);
        }
    }
    if (!found && ncap > 0) {
        if (ncap > bestN) { bestN = ncap; out.clear(); }
        if (ncap == bestN) out.push_back({(u64)start, (u64)at, taken});
    }
}

// all legal moves for the side to move, as resulting positions
static void genMoves(const Pos& p, vector<Pos>& res) {
    res.clear();
    u64 own = p.side == 0 ? p.A : (p.D >= 0 ? 1ULL << p.D : 0);
    u64 opp = p.side == 0 ? (p.D >= 0 ? 1ULL << p.D : 0) : p.A;
    u64 occ = own | opp;
    vector<array<u64,3>> caps; int bestN = 0;
    for (u64 m = own; m; m &= m - 1) {
        int s = __builtin_ctzll(m);
        u64 work = occ & ~(1ULL << s);
        captureRec(work, own & ~(1ULL << s), opp, s, 0, 0, s, caps, bestN, own);
    }
    set<array<u64,3>> seen;
    if (!caps.empty()) {
        for (auto& c : caps) {
            if (!seen.insert(c).second) continue;
            u64 newOwn = (own & ~(1ULL << c[0])) | (1ULL << c[1]);
            u64 newOpp = opp & ~c[2];
            Pos q; q.side = 1 - p.side;
            if (p.side == 0) { q.A = newOwn; q.D = newOpp ? __builtin_ctzll(newOpp) : -1; }
            else { q.A = newOpp; q.D = newOwn ? __builtin_ctzll(newOwn) : -1; }
            res.push_back(q);
        }
        return;
    }
    for (u64 m = own; m; m &= m - 1) {
        int s = __builtin_ctzll(m);
        for (int d = 0; d < 8; d++) for (int k = 0; ray[s][d][k] >= 0 && !((occ >> ray[s][d][k]) & 1); k++) {
            int t = ray[s][d][k];
            u64 newOwn = (own & ~(1ULL << s)) | (1ULL << t);
            Pos q; q.side = 1 - p.side;
            if (p.side == 0) { q.A = newOwn; q.D = p.D; } else { q.A = p.A; q.D = t; }
            res.push_back(q);
        }
    }
}

// Search for drawn N-kings-vs-1 positions with the N kings to move, by certificate:
// White has no capture, and every White move gives Black a maximal capture leading to a
// position (<=4 attackers, White to move) that the exact table says is not a White win.
u64 binom[64][8]; u64 base[8]; vector<unsigned char> val;
static inline u64 rankA(u64 A){u64 r=0;int i=1;for(u64 m=A;m;m&=m-1,i++)r+=binom[__builtin_ctzll(m)][i];return r;}
static inline unsigned char lookW(u64 A,int D){int a=__builtin_popcountll(A);return val[base[a]+(rankA(A)*51+(D<0?50:D))*2];}
static bool canCap(u64 occ,u64 enemy,int at){ // any capture from 'at'
  for(int d=0;d<8;d++){int k=0;while(ray[at][d][k]>=0&&!((occ>>ray[at][d][k])&1))k++;
    if(ray[at][d][k]<0||k==0)continue; int o=ray[at][d][k]; if(!((enemy>>o)&1))continue;
    int b=ray[at][d][k+1]; if(b>=0&&!((occ>>b)&1))return true;}
  return false;}
int NA; long long fail5=0; set<pair<u64,int>> d5;
static unsigned char look(u64 A,int D){ if(__builtin_popcountll(A)>=5) return d5.count({A,D})?0:1; return lookW(A,D);}
// returns 1 if certificate holds; why: 0 = ok
static int check(u64 A,int D,vector<string>*expl){
  u64 dbit=1ULL<<D, occ=A|dbit;
  for(u64 m=A;m;m&=m-1){int s=__builtin_ctzll(m); if(canCap(occ&~(1ULL<<s),dbit,s))return 0;}
  int nmoves=0; vector<array<u64,3>> caps;
  for(u64 m=A;m;m&=m-1){int s=__builtin_ctzll(m);
    for(int d=0;d<8;d++)for(int k=0;ray[s][d][k]>=0&&!((occ>>ray[s][d][k])&1);k++){
      int t=ray[s][d][k]; nmoves++; u64 A2=(A&~(1ULL<<s))|(1ULL<<t);
      if(!canCap(A2,A2,D))return 0;
      caps.clear(); int bestN=0; captureRec(A2,0,A2,D,0,0,D,caps,bestN,dbit);
      if(NA-bestN>NA-1){fail5++;return 0;}
      bool ok=false; string e;
      for(auto&c:caps){u64 A3=A2&~c[2]; int D3=(int)c[1]; if(look(A3,D3)!=1){ok=true;
          if(expl){e=to_string(s+1)+"-"+to_string(t+1)+": B "+to_string(D+1)+"x"+to_string(D3+1)+" takes "+to_string(bestN)+" ->";for(u64 x=A3;x;x&=x-1)e+=" "+to_string(__builtin_ctzll(x)+1);e+=" vs "+to_string(D3+1)+(look(A3,D3)==0?" (draw)":" (W loses)");}
          break;}}
      if(!ok)return 0; if(expl)expl->push_back(e);
    }}
  return nmoves>0;
}
int sym(int s,int g){int r=sqr[s],c=sqc[s],R=r,C=c; if(g==1){R=9-r;C=9-c;} if(g==2){R=c;C=r;} if(g==3){R=9-c;C=9-r;} return idxOf[R][C];}
int main(int argc,char**argv){
  initBoard(); NA=atoi(argv[1]); int part=atoi(argv[2]),nparts=atoi(argv[3]);
  for(int n=0;n<64;n++){binom[n][0]=1;for(int k=1;k<8;k++)binom[n][k]=n==0?0:binom[n-1][k-1]+binom[n-1][k];}
  base[0]=0;for(int a=0;a<=4;a++)base[a+1]=base[a]+binom[NS][a]*51*2;
  val.resize(base[5]); FILE*f=fopen(argv[4],"rb"); fread(val.data(),1,base[5],f); fclose(f);
  { FILE*g=fopen(argv[5],"r"); char buf[200]; while(g&&fgets(buf,200,g)){istringstream is(buf);int d,x;is>>d;u64 A=0;while(is>>x)A|=1ULL<<(x-1); d5.insert({A,d-1});} if(g)fclose(g); fprintf(stderr,"proven draws loaded: %zu\n",d5.size()); }
  if(part<0){ // explain mode: read positions from stdin "D a1..aN"
    string line; while(getline(cin,line)){istringstream is(line);int d;is>>d;u64 A=0;int x;while(is>>x)A|=1ULL<<(x-1);
      vector<string> ex; int r=check(A,d-1,&ex); printf("%s cert=%d moves=%zu\n",line.c_str(),r,ex.size()); for(auto&e:ex)printf("   %s\n",e.c_str());}
    return 0;}
  long long found=0,tested=0;
  for(int D=0;D<NS;D++){ bool rep=true; for(int g=1;g<4;g++)if(sym(D,g)<D)rep=false; if(!rep)continue;
    if(D%nparts!=part)continue;
    int sq[49],n=0; for(int s=0;s<NS;s++)if(s!=D)sq[n++]=s;
    vector<int> ix(NA); for(int i=0;i<NA;i++)ix[i]=i;
    while(true){ u64 A=0; for(int i=0;i<NA;i++)A|=1ULL<<sq[ix[i]]; tested++;
      if(check(A,D,nullptr)){found++; printf("%d",D+1); for(u64 m=A;m;m&=m-1)printf(" %d",__builtin_ctzll(m)+1); printf("\n"); fflush(stdout);}
      int i=NA-1; while(i>=0&&ix[i]==n-NA+i)i--; if(i<0)break; ix[i]++; for(int j=i+1;j<NA;j++)ix[j]=ix[j-1]+1; }
  }
  fprintf(stderr,"part %d: tested %lld found %lld fail5 %lld\n",part,tested,found,fail5);
}
