import re
from reportlab.lib.pagesizes import A4
from reportlab.pdfgen import canvas
from reportlab.lib.colors import HexColor, white, black

D = "/mnt/project-files/frisian_endgames/3v1_big/"
OUT = D + "drawn_positions_3v1_18x18_to_26x26.pdf"
stats = {}
for n in (18, 20, 22, 24, 26):
    t = open(D + f"stats_{n}x{n}.txt").read()
    m = re.search(r"3v1 white to move, quiet .*?: (\d+) positions: white wins (\d+), draws (\d+).*?\n.*\n  longest win (\d+) plies; drawn symmetry classes (\d+)", t)
    stats[n] = list(map(int, m.groups()))
    pos = []
    for line in open(D + f"draws_3kings_to_move_{n}x{n}.txt"):
        if line.startswith("draw"):
            nums = list(map(int, re.findall(r"\d+", line)))
            pos.append((nums[:3], nums[3]))
    stats[n].append(pos)

def rc(n, num):
    i = num - 1; h = n // 2
    r = i // h; c = 2 * (i % h) + (1 if r % 2 == 0 else 0)
    return r, c

W, H = A4
c = canvas.Canvas(OUT, pagesize=A4)
c.setTitle("Frisian draughts: 3 kings vs 1, all drawn quiet positions, 18x18 to 26x26")
M = 36
def header(title, sub=None):
    c.setFont("Helvetica-Bold", 15); c.drawString(M, H - M - 6, title)
    if sub:
        c.setFont("Helvetica", 9.5); c.drawString(M, H - M - 22, sub)

# title page
header("Frisian draughts: 3 kings against 1 king", "All drawn quiet positions with the 3 kings (White) to move, boards 18x18 to 26x26")
y = H - M - 60
c.setFont("Helvetica", 10)
lines = [
 "Exact retrograde solve (kvs1.cpp, A9E4FF/FrisianDraughts, branch claude/frisian12-2v1). Quiet: neither side has a capture.",
 "Rules: Frisian kings (flying diagonal moves, captures in eight directions, maximum capture), no move limit for 3 vs 1.",
 "Every drawn position is a fork: any White move lets the lone king take a king, and 2 vs 1 is a draw on these boards.",
 "Squares are numbered 1..N*N/2 row by row from the top; white kings are drawn white, the black king black.",
]
for l in lines: c.drawString(M, y, l); y -= 14
y -= 10
c.setFont("Helvetica-Bold", 10)
cols = [M, M + 70, M + 170, M + 270, M + 370]
for x, t in zip(cols, ["Board", "Quiet positions", "Drawn (W to move)", "Symmetry classes", "Longest win"]): c.drawString(x, y, t)
c.setFont("Helvetica", 10)
for n in (18, 20, 22, 24, 26):
    y -= 15
    s = stats[n]
    for x, t in zip(cols, [f"{n}x{n}", f"{s[0]:,}", f"{s[2]}", f"{s[4]}", f"{s[3]} plies"]): c.drawString(x, y, t)
y -= 22
c.drawString(M, y, "The number of draws grows by exactly 12 per board size (3 symmetry classes of 4 positions each).")
c.showPage()

# diagrams
PER_ROW, SZ, GAP = 4, 118, 14
for n in (18, 20, 22, 24, 26):
    pos = stats[n][5]
    k = 0
    while k < len(pos):
        header(f"{n}x{n}: drawn quiet positions, White (3 kings) to move", f"{len(pos)} positions, {stats[n][4]} symmetry classes; positions {k+1} to {min(k+20, len(pos))}")
        y0 = H - M - 40
        for j in range(20):
            if k >= len(pos): break
            ws, b = pos[k]
            col, row = j % PER_ROW, j // PER_ROW
            x = M + col * (SZ + GAP + 2); y = y0 - (row + 1) * (SZ + 30)
            cell = SZ / n
            for r in range(n):
                for cc in range(n):
                    c.setFillColor(HexColor("#b58863") if (r + cc) % 2 else HexColor("#f0d9b5"))
                    c.rect(x + cc * cell, y + (n - 1 - r) * cell, cell, cell, stroke=0, fill=1)
            for num, colr in [(w, white) for w in ws] + [(b, black)]:
                r, cc = rc(n, num)
                c.setFillColor(colr); c.setStrokeColor(black); c.setLineWidth(0.4)
                c.circle(x + (cc + .5) * cell, y + (n - 1 - r + .5) * cell, cell * 0.46, stroke=1, fill=1)
            c.setStrokeColor(HexColor("#555555")); c.setLineWidth(0.5); c.rect(x, y, SZ, SZ, stroke=1, fill=0)
            c.setFillColor(black); c.setFont("Helvetica", 8.5)
            c.drawString(x, y - 11, f"{k+1}. W {ws[0]}, {ws[1]}, {ws[2]}  B {b}")
            k += 1
        c.setFont("Helvetica", 8); c.drawRightString(W - M, M - 14, f"page {c.getPageNumber()}")
        c.showPage()
c.save()
print(OUT)
