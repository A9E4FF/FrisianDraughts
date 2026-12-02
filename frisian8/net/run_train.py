import sys, time, numpy as np, net8
# usage: run_train.py INIT.net OUT.net EPOCHS DATA1 [DATA2 ...]
init, out, epochs = sys.argv[1], sys.argv[2], int(sys.argv[3])
files = sys.argv[4:]
t0 = time.time()
samples, targets = [], []
for fn in files:
    for line in open(fn):
        f = line.split()
        if len(f) < 6:
            continue
        board = net8.parse_board(f[0])
        samples.append((board, int(f[1]), int(f[2]), int(f[3])))
        score = int(f[4]) / 100.0
        targets.append(max(-8.0, min(8.0, score)))
print("positions", len(samples), "load", round(time.time() - t0, 1), "s", flush=True)
data = net8.encode(samples)
t = np.array(targets)
n = net8.load8(init)
n = net8.train(n, (*data, t), epochs=epochs, batch=4096, lr=1e-3, log=lambda s: print(s, round(time.time() - t0), "s", flush=True))
net8.save8(n, out)
print("saved", out, flush=True)
