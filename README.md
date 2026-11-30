# FrisianDraughts

A Frisian draughts engine based on Scan 3.1 by Fabien Letouzey (GPL-3.0),
which already contains a Frisian variant. See `scan/UPSTREAM.md`.

Build: `cd scan/src && make`, then run `./scan` from the `scan` folder.

## Rules check

`scan/tools/difftest.cpp` compares Scan's Frisian move generator with an
independent array-based implementation of the official rules (perft from the
start position, and random playouts comparing the full move set at every ply).

    make -C scan/tools
    cd scan && ./tools/difftest perft 6
    cd scan && ./tools/difftest random 1000 1
