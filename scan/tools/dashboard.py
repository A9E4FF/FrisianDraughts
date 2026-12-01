"""Writes <run folder>/dashboard.html from the datagen logs (gen_*.log), every 5 minutes.

    python dashboard.py RUN_FOLDER               run until the generator has stopped
    python dashboard.py RUN_FOLDER --once        write the page one time
    python dashboard.py RUN_FOLDER --hours 7 --target 5000000

RUN_FOLDER defaults to the folder of this script. Use the same --hours as for datagen.
Only reads the logs; it never touches the generator or its .bin files. The running check
uses Windows' tasklist (any process named datagen*); elsewhere the run counts as running
until every log says "finished". Needs the log lines of a datagen that prints the depth.
"""
import argparse, csv, datetime as dt, html, io, json, os, re, subprocess, time
from pathlib import Path

HERE = Path(__file__).resolve().parent     # run folder; main() replaces it with RUN_FOLDER
EVERY = 300          # seconds between updates
HOURS = 7.0
TARGET = 5_000_000
LINE = re.compile(r"game (\d+)/\d+\s+depth (\d+)\s+(\d+) positions \(total (\d+)\)\s+"
                  r"W (\d+) B (\d+) D (\d+)\s+(\d+) s\s+(\d+) knodes/s\s*$")

logs = {}   # path -> parse state, so each update reads only the new lines


def read_log(path):
    st = logs.setdefault(path, dict(offset=0, games=0, positions=0, wbd=(0, 0, 0), secs=0,
                                    knps=0, done=False, buckets={}, depths={}))
    with open(path, "rb") as f:
        f.seek(st["offset"])
        data = f.read()
    end = data.rfind(b"\n") + 1          # keep a half-written last line for next time
    st["offset"] += end
    for line in data[:end].decode("ascii", "replace").splitlines():
        if line.startswith("finished:"):
            st["done"] = True
        m = LINE.match(line)
        if not m:
            continue
        game, depth, n, total, w, b, d, secs, knps = map(int, m.groups())
        winner = 0 if w > st["wbd"][0] else 1 if b > st["wbd"][1] else 2
        dep = st["depths"].setdefault(depth, [0, 0, 0, 0, 0])   # games, positions, W, B, D
        dep[0] += 1
        dep[1] += n
        dep[2 + winner] += 1
        k = secs // EVERY
        st["buckets"][k] = st["buckets"].get(k, 0) + n
        st.update(games=game, positions=total, wbd=(w, b, d), secs=secs, knps=knps)
    return st


def start_time():
    try:
        text = (HERE / "RUN_INFO.txt").read_text(encoding="utf-8-sig")
        return dt.datetime.strptime(re.search(r"Started:\s+([\d-]+ [\d:]+)", text).group(1), "%Y-%m-%d %H:%M:%S")
    except (OSError, AttributeError, ValueError):
        created = [p.stat().st_ctime for p in HERE.glob("gen_*.log")]
        return dt.datetime.fromtimestamp(min(created)) if created else dt.datetime.now()


def generator_running():
    if os.name != "nt":
        logs_now = [read_log(p) for p in HERE.glob("gen_*.log")]
        return not logs_now or not all(s["done"] for s in logs_now)
    try:
        out = subprocess.run(["tasklist", "/FO", "CSV", "/NH"],
                             capture_output=True, text=True, errors="replace", timeout=60,
                             creationflags=getattr(subprocess, "CREATE_NO_WINDOW", 0)).stdout
    except (OSError, subprocess.SubprocessError):
        return True
    return any(row and row[0].lower().startswith("datagen") for row in csv.reader(io.StringIO(out)))


def num(x):
    return f"{x:,.0f}"


def short(x):
    return f"{x / 1e6:.2f}M" if x >= 1e6 else f"{x / 1e3:.0f}k" if x >= 1e3 else f"{x:.0f}"


def tick(v):
    """Axis label: exact, e.g. 1.5k (short() would round it to 2k)."""
    for size, suffix in ((1e6, "M"), (1e3, "k")):
        if v >= size:
            return f"{v / size:g}{suffix}"
    return f"{v:g}"


def nice_max(v):
    if v <= 0:
        return 1
    p = 10 ** (len(str(int(v))) - 1)
    return next(m * p for m in (1, 2, 4, 6, 8, 10) if m * p >= v)


def chart(points, start, label, unit):
    """points: list of (seconds since start, value). One series, with hover read-out."""
    if not points:
        return "<p class='muted'>No data yet.</p>"
    W, H, L, R, T, B = 900, 240, 58, 24, 12, 28
    xmax = HOURS * 3600
    xmax = max(xmax, points[-1][0])
    ymax = nice_max(max(v for _, v in points))
    X = lambda s: L + (W - L - R) * s / xmax
    Y = lambda v: H - B - (H - T - B) * v / ymax
    g = []
    for i in range(5):
        v = ymax * i / 4
        g.append(f"<line class='grid' x1='{L}' x2='{W - R}' y1='{Y(v):.1f}' y2='{Y(v):.1f}'/>"
                 f"<text x='{L - 8}' y='{Y(v) + 4:.1f}' text-anchor='end'>{tick(v)}</text>")
    for h in range(int(xmax // 3600) + 1):
        t = (start + dt.timedelta(hours=h)).strftime("%H:%M")
        g.append(f"<text x='{X(h * 3600):.1f}' y='{H - 8}' text-anchor='middle'>{t}</text>")
    line = " ".join(f"{X(s):.1f},{Y(v):.1f}" for s, v in points)
    data = [[round(X(s), 1), round(Y(v), 1),
             f"{(start + dt.timedelta(seconds=s)).strftime('%H:%M')}  ·  {num(v)} {unit}"] for s, v in points]
    return (f"<div class='plot' data-points='{html.escape(json.dumps(data), quote=True)}'>"
            f"<svg viewBox='0 0 {W} {H}' role='img' aria-label='{label}'>{''.join(g)}"
            f"<polyline class='series' points='{line}'/>"
            f"<line class='cross' y1='{T}' y2='{H - B}' visibility='hidden'/><circle class='dot' r='4' visibility='hidden'/>"
            f"</svg><div class='tip' hidden></div></div>")


def build(running):
    start = start_time()
    now = dt.datetime.now()
    procs = [(p, read_log(p)) for p in sorted(HERE.glob("gen_*.log"))]
    positions = sum(s["positions"] for _, s in procs)
    games = sum(s["games"] for _, s in procs)
    elapsed = max((s["secs"] for _, s in procs), default=0)
    buckets = {}
    depths = {}
    for _, s in procs:
        for k, v in s["buckets"].items():
            buckets[k] = buckets.get(k, 0) + v
        for d, row in s["depths"].items():
            acc = depths.setdefault(d, [0, 0, 0, 0, 0])
            for i in range(5):
                acc[i] += row[i]

    complete = [k for k in sorted(buckets) if (k + 1) * EVERY <= elapsed]
    rates = [((k + 1) * EVERY, buckets[k] / EVERY) for k in complete]
    total = 0
    cumulative = [(0, 0)]
    for k in sorted(buckets):
        total += buckets[k]
        cumulative.append((min((k + 1) * EVERY, elapsed), total))
    average = positions / elapsed if elapsed else 0
    recent = rates[-1][1] if rates else average
    left = max(0, HOURS * 3600 - elapsed)
    all_done = bool(procs) and all(s["done"] for _, s in procs)

    if running:
        state, cls = "● Running", "good"
        projected = positions + recent * left
    else:
        state, cls = ("✔ Finished", "good") if all_done else ("■ Stopped before the end", "bad")
        projected = positions
        left = 0
    end = start + dt.timedelta(hours=HOURS)

    tiles = [("Positions", short(positions), f"{num(positions)} · {positions / TARGET:.1f}× the {short(TARGET)} target"),
             ("Rate, last 5 min", f"{num(recent)}/s", f"run average {num(average)}/s"),
             ("Projected total" if running else "Final total", short(projected), f"{projected * 38 / 1e9:.2f} GB of data"),
             ("Time left", f"{int(left // 3600)}h {int(left % 3600 // 60):02d}m", f"planned end {end:%H:%M}"),
             ("Games", num(games), f"{positions / games:.1f} stored positions per game" if games else "")]
    tiles_html = "".join(f"<div class='tile'><div class='label'>{a}</div><div class='value'>{b}</div>"
                         f"<div class='muted'>{c}</div></div>" for a, b, c in tiles)

    def result_row(name, r):
        g = r[0] or 1
        return (f"<tr><td>{name}</td><td>{num(r[0])}</td><td>{num(r[1])}</td><td>{r[1] / g:.1f}</td>"
                f"<td>{100 * r[2] / g:.1f}%</td><td>{100 * r[4] / g:.1f}%</td><td>{100 * r[3] / g:.1f}%</td></tr>")

    rows = "".join(result_row(f"Depth {d}", depths[d]) for d in sorted(depths))
    if depths:
        rows += result_row("<b>All</b>", [sum(r[i] for r in depths.values()) for i in range(5)])

    prows = []
    for p, s in procs:
        lag = (now - start).total_seconds() - s["secs"]
        if s["done"]:
            status = "✔ finished"
        elif not running:
            status = "■ stopped"
        elif lag > 180:
            status = f"<span class='bad'>▲ no game for {int(lag // 60)} min</span>"
        else:
            status = "● running"
        prows.append(f"<tr><td>{p.stem}</td><td>{status}</td><td>{num(s['games'])}</td>"
                     f"<td>{num(s['positions'])}</td><td>{s['knps'] / 1000:.1f}</td></tr>")

    depth_label = ""
    if depths:
        low, high = min(depths), max(depths)
        depth_label = f", depth {low}" + (f"–{high}" if high > low else "")

    refresh = "<meta http-equiv='refresh' content='60'>" if running else ""
    note = ("Data updates every 5 minutes; the page reloads itself." if running
            else "The run is over, so this page no longer updates.")
    return f"""<!doctype html><html lang="en"><head><meta charset="utf-8">{refresh}
<meta name="viewport" content="width=device-width, initial-scale=1"><title>Self-play data run</title><style>
:root{{color-scheme:light dark;--page:#f9f9f7;--card:#fcfcfb;--ink:#0b0b0b;--muted:#52514e;--grid:#e1e0d9;--blue:#2a78d6;--good:#006300;--bad:#d03b3b}}
@media(prefers-color-scheme:dark){{:root{{--page:#0d0d0d;--card:#1a1a19;--ink:#fff;--muted:#c3c2b7;--grid:#2c2c2a;--blue:#3987e5;--good:#0ca30c;--bad:#e66767}}}}
body{{margin:0 auto;max-width:960px;padding:24px 16px;background:var(--page);color:var(--ink);font:14px system-ui,"Segoe UI",sans-serif}}
h1{{font-size:20px;margin:0}} h2{{font-size:14px;margin:0 0 8px}} .muted{{color:var(--muted);font-size:12px}}
.good{{color:var(--good)}} .bad{{color:var(--bad)}}
.card,.tile{{background:var(--card);border:1px solid var(--grid);border-radius:8px;padding:14px}} .card{{margin-top:12px;overflow-x:auto}}
.tiles{{display:grid;grid-template-columns:repeat(auto-fit,minmax(165px,1fr));gap:12px;margin-top:16px}}
.label{{color:var(--muted)}} .value{{font-size:28px;font-weight:600;margin:4px 0}}
svg{{width:100%;display:block}} svg text{{fill:var(--muted);font-size:11px}} .grid{{stroke:var(--grid)}}
.series{{fill:none;stroke:var(--blue);stroke-width:2;stroke-linejoin:round;stroke-linecap:round}}
.cross{{stroke:var(--muted);stroke-dasharray:3 3}} .dot{{fill:var(--blue);stroke:var(--card);stroke-width:2}}
.plot{{position:relative}} .tip{{position:absolute;top:0;pointer-events:none;background:var(--card);border:1px solid var(--grid);border-radius:6px;padding:4px 8px;white-space:pre;font-size:12px}}
table{{border-collapse:collapse;width:100%;font-variant-numeric:tabular-nums}} td,th{{padding:5px 8px;text-align:right;border-bottom:1px solid var(--grid)}}
td:first-child,th:first-child{{text-align:left}} th{{color:var(--muted);font-weight:500}}
</style></head><body>
<h1>Self-play data run{depth_label}</h1>
<div><span class="{cls}">{state}</span> <span class="muted">· started {start:%d.%m. %H:%M} · updated {now:%H:%M:%S} · {note}</span></div>
<div class="tiles">{tiles_html}</div>
<div class="card"><h2>Positions written</h2>{chart(cumulative, start, "Cumulative positions", "positions")}</div>
<div class="card"><h2>Positions per second (5-minute averages)</h2>{chart(rates, start, "Positions per second", "per second")}</div>
<div class="card"><h2>Game results by search depth</h2><table><tr><th></th><th>Games</th><th>Positions</th><th>Pos./game</th><th>White wins</th><th>Draws</th><th>Black wins</th></tr>{rows}</table></div>
<div class="card"><h2>Processes</h2><table><tr><th>Log</th><th>Status</th><th>Games</th><th>Positions</th><th>Mnodes/s</th></tr>{"".join(prows)}</table></div>
<script>
for (const plot of document.querySelectorAll('.plot')) {{
  const pts = JSON.parse(plot.dataset.points), svg = plot.querySelector('svg'), tip = plot.querySelector('.tip'),
        cross = plot.querySelector('.cross'), dot = plot.querySelector('.dot');
  svg.addEventListener('pointermove', e => {{
    const box = svg.getBoundingClientRect(), x = (e.clientX - box.left) * 900 / box.width;
    const p = pts.reduce((a, b) => Math.abs(b[0] - x) < Math.abs(a[0] - x) ? b : a);
    cross.setAttribute('x1', p[0]); cross.setAttribute('x2', p[0]); cross.setAttribute('visibility', 'visible');
    dot.setAttribute('cx', p[0]); dot.setAttribute('cy', p[1]); dot.setAttribute('visibility', 'visible');
    tip.hidden = false; tip.textContent = p[2];
    tip.style.left = Math.min(p[0] * box.width / 900 + 8, box.width - tip.offsetWidth) + 'px';
  }});
  svg.addEventListener('pointerleave', () => {{ tip.hidden = true; cross.setAttribute('visibility', 'hidden'); dot.setAttribute('visibility', 'hidden'); }});
}}
</script></body></html>"""


def write(page):
    out = HERE / "dashboard.html"
    tmp = out.with_suffix(".tmp")
    tmp.write_text(page, encoding="utf-8")
    for _ in range(10):
        try:
            os.replace(tmp, out)
            return
        except PermissionError:
            time.sleep(1)


def main():
    global HERE, HOURS, TARGET
    parser = argparse.ArgumentParser(description="Dashboard for a datagen self-play run.")
    parser.add_argument("folder", nargs="?", type=Path, default=HERE)
    parser.add_argument("--once", action="store_true")
    parser.add_argument("--hours", type=float, default=HOURS)
    parser.add_argument("--target", type=int, default=TARGET)
    args = parser.parse_args()
    HERE, HOURS, TARGET = args.folder.resolve(), args.hours, args.target
    if not HERE.is_dir():
        parser.error(f"not a folder: {HERE}")
    while True:
        running = generator_running()
        try:
            write(build(running))
        except Exception as e:                      # keep updating; note the problem next to the page
            (HERE / "dashboard-error.txt").write_text(f"{dt.datetime.now()}: {e!r}\n", encoding="utf-8")
        if args.once or not running:
            return
        time.sleep(EVERY)


if __name__ == "__main__":
    main()
