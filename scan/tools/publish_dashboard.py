"""Uploads the dashboard of a datagen run to GitHub every 5 minutes.

    python publish_dashboard.py RUN_FOLDER CLONE_FOLDER [--once] [--hours H] [--target N]

CLONE_FOLDER is a git checkout used only for this (its current branch is committed to and pushed
to "origin"). It gets README.md (summary, shown by GitHub on the branch page), chart.svg and
index.html (the full dashboard, e.g. for GitHub Pages). Only aggregate numbers are uploaded.
Needs dashboard.py next to this script. Stops after the generator has stopped and the final
state is uploaded. Problems are written to RUN_FOLDER/publish-log.txt and retried next time.
"""
import argparse, datetime as dt, os, re, subprocess, sys, time
from pathlib import Path

sys.dont_write_bytecode = True
sys.path.insert(0, str(Path(__file__).resolve().parent))
import dashboard as d


def git(clone, *args):
    env = dict(os.environ, GIT_TERMINAL_PROMPT="0", GCM_INTERACTIVE="never")   # never wait for a login
    r = subprocess.run(["git", "-C", str(clone), *args], capture_output=True, text=True, errors="replace",
                       timeout=90, env=env, creationflags=getattr(subprocess, "CREATE_NO_WINDOW", 0))
    if r.returncode:
        raise RuntimeError(f"git {args[0]}: {r.stderr.strip() or r.stdout.strip()}")
    return r.stdout


def pages(running):
    """Returns {file name: content} for one upload."""
    page = d.build(running)                      # also reads the new log lines into d.logs
    states = [d.logs[p] for p in sorted(d.HERE.glob("gen_*.log"))]
    positions = sum(s["positions"] for s in states)
    games = sum(s["games"] for s in states)
    elapsed = max((s["secs"] for s in states), default=0)
    buckets, depths = {}, {}
    for s in states:
        for k, v in s["buckets"].items():
            buckets[k] = buckets.get(k, 0) + v
        for depth, row in s["depths"].items():
            acc = depths.setdefault(depth, [0] * 5)
            for i in range(5):
                acc[i] += row[i]
    total, points = 0, [(0, 0)]
    for k in sorted(buckets):
        total += buckets[k]
        points.append((min((k + 1) * d.EVERY, elapsed), total))
    complete = [k for k in sorted(buckets) if (k + 1) * d.EVERY <= elapsed]
    average = positions / elapsed if elapsed else 0
    recent = buckets[complete[-1]] / d.EVERY if complete else average
    left = max(0, d.HOURS * 3600 - elapsed) if running else 0
    start = d.start_time()
    now = dt.datetime.now().astimezone()
    done = bool(states) and all(s["done"] for s in states)
    state = "Running" if running else "Finished" if done else "Stopped before the end"

    svg = re.search(r"<svg.*?</svg>", d.chart(points, start, "Cumulative positions", "positions"), re.S).group(0)
    style = ("<rect width='100%' height='100%' fill='#fcfcfb'/><style>text{fill:#52514e;font:11px sans-serif}"
             ".grid{stroke:#e1e0d9}.series{fill:none;stroke:#2a78d6;stroke-width:2}</style>")
    svg = re.sub(r"^<svg([^>]*)>", lambda m: f"<svg xmlns='http://www.w3.org/2000/svg'{m.group(1)}>{style}", svg)

    rows = "".join(f"| {depth} | {r[0]:,} | {r[1]:,} | {100 * r[2] / r[0]:.1f}% | {100 * r[4] / r[0]:.1f}% | "
                   f"{100 * r[3] / r[0]:.1f}% |\n" for depth, r in sorted(depths.items()))
    readme = f"""# Self-play data run: {state}

Last update: **{now:%Y-%m-%d %H:%M}** (UTC{now:%z}). Started {start:%Y-%m-%d %H:%M}. Updated every 5 minutes while the run lasts.

| Positions | Rate, last 5 min | {"Projected total" if running else "Final total"} | Time left | Games |
|---|---|---|---|---|
| {positions:,} | {recent:,.0f}/s | {positions + recent * left:,.0f} | {int(left // 3600)}h {int(left % 3600 // 60):02d}m | {games:,} |

![Positions written over time](chart.svg)

| Depth | Games | Positions | White wins | Draws | Black wins |
|---|---|---|---|---|---|
{rows}"""
    return {"README.md": readme, "chart.svg": svg, "index.html": page, ".nojekyll": ""}


def main():
    parser = argparse.ArgumentParser(description="Upload a datagen run's dashboard to GitHub.")
    parser.add_argument("folder", type=Path)
    parser.add_argument("clone", type=Path)
    parser.add_argument("--once", action="store_true")
    parser.add_argument("--hours", type=float, default=d.HOURS)
    parser.add_argument("--target", type=int, default=d.TARGET)
    args = parser.parse_args()
    d.HERE, d.HOURS, d.TARGET = args.folder.resolve(), args.hours, args.target
    if not d.HERE.is_dir() or not (args.clone / ".git").is_dir():
        parser.error("RUN_FOLDER must exist and CLONE_FOLDER must be a git checkout")
    log = d.HERE / "publish-log.txt"
    failures_at_end = 0
    while True:
        running = d.generator_running()
        try:
            for name, content in pages(running).items():
                (args.clone / name).write_text(content, encoding="utf-8", newline="\n")
            git(args.clone, "add", "-A")
            if git(args.clone, "status", "--porcelain").strip():
                git(args.clone, "commit", "-q", "-m", f"dashboard {dt.datetime.now():%Y-%m-%d %H:%M}")
            git(args.clone, "push", "-q", "origin", "HEAD")
            message, ok = "uploaded", True
        except Exception as e:                    # no network, login problem, ...: try again later
            message, ok = f"failed: {e}", False
        with open(log, "a", encoding="utf-8") as f:
            f.write(f"{dt.datetime.now():%H:%M:%S} {message}\n")
        if args.once:
            return 0 if ok else 1
        if not running:
            failures_at_end += not ok
            if ok or failures_at_end >= 12:       # keep trying the final upload for about an hour
                return 0 if ok else 1
        time.sleep(d.EVERY)


if __name__ == "__main__":
    sys.exit(main())
