# Malay kings endgames: desktop explorer

One program (`MalayEndgames.exe` on Windows, `malay_endgames` on Linux) that builds the endgame
tables on the computer it runs on, serves the explorer page on `http://127.0.0.1:8765/` (local
only) and opens it in the default browser. The page is the same as the single-file HTML explorer,
but it asks the program for every evaluation, so it is small and the tables can be as large as
the disk allows.

## Use

1. Put the program in a folder of its own (it creates `tables` next to it) and double-click it.
2. The first start builds the basic tables (all endings up to 4 kings vs 2 and 5 kings vs 1):
   about 5 minutes on a 4-core PC, about 1 GB of memory and 0.9 GB of disk. The page works
   meanwhile and uses each table as soon as it is finished.
3. The "Tables" tab builds the large tables on request: 5 vs 2 (about 7 GB of memory, 5.2 GB of
   disk, about 30 minutes on 4 cores) and 6 vs 1 (about 2 GB of memory, 1.6 GB of disk).
4. Close the program's window to quit. Start it again any time; built tables are kept.

## Build

    cd ../page && EGDIR=/tmp/eg python3 -I build_data.py     # data.json (see page/make_page.sh)
    cd ../app && python3 -I make_app_page.py                  # app_page.h (page without tables)
    g++ -O3 -fopenmp -std=c++17 -pthread -o malay_endgames endgame_app.cpp
    x86_64-w64-mingw32-g++-posix -O3 -fopenmp -std=c++17 -static -o MalayEndgames.exe endgame_app.cpp -lws2_32 -lshell32

`./malay_endgames --build basic|5v2|6v1` builds tables without the page; `--no-browser` starts
the server without opening a browser.

## Table files

`tables/kAvB.code`: one byte per index slot of `kings_ab.cpp` (index (rank(W) * C(50, B) +
rank(B)) * 2 + side): 0 draw, 1 + d side to move wins in d plies, 128 + d side to move loses,
255 invalid. The solver is the low-memory method of `kings_ab_big.cpp`.

Checks: the basic tables built by the program are byte-identical to the `kings_ab` dumps (all 18
classes up to 4v2 and 5v1); the Windows build (run under Wine) rebuilds 2v2, 3v1 and 3v2
identically and reads table offsets beyond 4 GB correctly.
