"""Run several datagen processes in parallel (one search thread each) and wait for them.

    python run_datagen.py --exe datagen_legacy.exe --cwd legacy --openings frisian_book_6-14_60.txt ^
        --prefix D:\\data\\gen0 --processes 9 --games 3000 --depth 8 --seed 100

--exe and --openings are made absolute before the processes start in --cwd, so relative paths are
fine.  Output: <prefix>_<seed>.bin (samples) and <prefix>_<seed>.log (progress) for every process.
Re-running with the same prefix and seed appends to the .bin files.

Round 0 (labels from the original Scan evaluation):  --exe datagen_legacy.exe --cwd legacy
Later rounds (labels from the new network):          --exe datagen.exe --cwd ..   (the scan folder,
                                                     which holds data/eval_frisian.net)
"""
import argparse
import os
import subprocess
import sys
import time

p = argparse.ArgumentParser()
p.add_argument("--exe", required=True)
p.add_argument("--cwd", default=".")
p.add_argument("--openings", required=True)
p.add_argument("--prefix", required=True)
p.add_argument("--processes", type=int, default=4)
p.add_argument("--games", type=int, default=1000)
p.add_argument("--depth", type=int, default=8)
p.add_argument("--seed", type=int, default=1, help="first seed; process i uses seed+i")
p.add_argument("--tt", type=int, default=22)
args = p.parse_args()

exe, openings, prefix = (os.path.abspath(x) for x in (args.exe, args.openings, args.prefix))
os.makedirs(os.path.dirname(prefix) or ".", exist_ok=True)

procs = []
for i in range(1, args.processes + 1):
    seed = args.seed + i
    log = open(f"{prefix}_{seed}.log", "w")
    cmd = [exe, "--out", f"{prefix}_{seed}.bin", "--games", str(args.games), "--depth", str(args.depth),
           "--seed", str(seed), "--openings", openings, "--tt", str(args.tt)]
    procs.append((subprocess.Popen(cmd, cwd=args.cwd, stderr=log), log))
print(f"started {len(procs)} processes; progress in {prefix}_*.log", flush=True)

try:
    while any(pr.poll() is None for pr, _ in procs):
        time.sleep(5)
except KeyboardInterrupt:
    for pr, _ in procs:
        pr.terminate()
for pr, log in procs:
    log.close()
codes = [pr.returncode for pr, _ in procs]
print("finished, exit codes:", codes)
sys.exit(1 if any(codes) else 0)
