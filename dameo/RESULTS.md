# Dameo checks: results (3 Dec 2026)

Start position perft, Python reference (`dameo_ref.py`) and C++ generator (`movegen.cpp`) agree:

| depth | nodes |
|---|---|
| 1 | 22 |
| 2 | 484 |
| 3 | 10,702 |
| 4 | 225,888 |

Depth 5 is computed by the C++ generator only (Python is too slow for it here).

Walk check (`cross_check.py`): 20,366 positions from 300 random games, legal-move counts compared, 0 mismatches.

Mutation check: the C++ generator with men capturing forward only gives 2,696 mismatches in the same walk, so the walk check catches that rule.

Hand-checked positions: 5 in `movegen.cpp check` (and 6 in `test_dameo.py`), all pass.

Not done: a second implementation written from the spec by another author; the C++ and Python versions are both written here.
