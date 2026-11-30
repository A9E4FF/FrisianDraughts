First working version of the Frisian draughts engine, built on Scan 3.1 (GPL-3.0) with its pattern evaluation replaced by a summed-vector network.

**Strength, honestly:** about 17 Elo (± about 30) weaker than the original Scan evaluation at equal search depth 8 (400 games from book openings, colours swapped: 148 wins, 84 draws, 168 losses). It is about 13% slower in nodes per second, so at equal time it is a bit lower. The network was trained on only 1.1M positions labelled by the original evaluation, so it cannot be much better than that evaluation yet. **Update:** in the maintainer's own equal-time match run against Scan (hub_match, run 20261130-233059) the new engine scored about 11 Elo above Scan. I have not seen those games myself, so the size of the error bar is unknown.

**Rules:** Scan's Frisian move generator matches an independent implementation of the official rules (perft depths 1 to 6 and about 290,000 random-playout positions, no differences). Not yet checked: the 1 king and 2 kings against 1 king end rules (Scan also draws on a 3-fold repetition, which the official rules do not have).

**Windows files:** cross-compiled on Linux with MinGW-w64 and **not yet run on Windows**. They need a CPU with BMI2. Source: this repository.

**Contents:** `scan.exe` (run `scan.exe hub` for the Hub protocol), the network `data/eval_frisian.net`, the opening book, the trainer, the data generator and its launcher. See `README.md`.
