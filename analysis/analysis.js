// Two-engine analysis board for Frisian draughts.
//  - Scan 3.1 (Lidraughts' WebAssembly build) speaks the Scan hub protocol and streams info lines.
//    Protocol handling follows Lidraughts ui/ceval/src/scanProtocol.ts (AGPL-3.0) and scan/protocol.txt.
//  - The Frisian engine (engines/frisian/worker.js, from the gh-pages build) takes a move list and a
//    time limit and returns one result: best move, score in hundredths of a man, depth and nodes.
// Both engines analyse the same move list from the standard start position.

(function () {
  'use strict';

  var HASH_MB = 32;  // per engine, kept small for two engines in one tab
  // Scan's start position (scan/protocol.txt): Black on 1-20, White on 31-50, White to move.
  var START_HUB = 'Wbbbbbbbbbbbbbbbbbbbbeeeeeeeeeewwwwwwwwwwwwwwwwwwww';

  var EVAL_REGEX = new RegExp(''
    + /^info depth=(\d+) mean-depth=\S+ /.source
    + /score=(\S+) nodes=(\d+) /.source
    + /(?:time=(\S+) )?(?:nps=\S+ )?/.source
    + /pv=\"?([0-9\-xX\s]+)\"?/.source);

  var $ = function (id) { return document.getElementById(id); };
  var boardEl = $('board');
  var statusEl = $('status');

  var geo = null;        // Frisian geometry: geo[s-1] = [file, rank] for squares 1..50
  var shown = null;      // { board, turn, last } currently drawn
  var frisian = null;
  var scan = null;
  var results = { scan: null, frisian: null };

  function setStatus(msg, isErr) {
    statusEl.textContent = msg || '';
    statusEl.className = 'status' + (isErr ? ' err' : '');
  }

  // ---- Scan (hub protocol) ------------------------------------------------
  function ttSize() {
    return Math.floor(Math.log(HASH_MB * 1024 * 1024 / 16) / Math.log(2));
  }

  function ScanEngine(onUpdate) {
    this.onUpdate = onUpdate;
    this.worker = null;
    this.enabled = false;
    this.running = false;
    this.pending = null;
    this.name = 'Scan 3.1';
    this.state = 'loading';
    this.result = null;   // {depth, score, nodes, pv}
  }

  ScanEngine.prototype.boot = function (url) {
    var self = this;
    try { this.worker = new Worker(url); } catch (e) { this.setState('unavailable'); return; }
    this.worker.onmessage = function (e) { self.receive(String(e.data)); };
    this.worker.onerror = function () { self.setState('crashed'); };
    this.send('hub');
    this.send('set-param name=tt-size value=' + ttSize());
    this.send('set-param name=variant value=frisian');
    this.send('set-param name=bb-size value=3');
    this.send('init');
    this.enabled = true;
    this.setState('ready');
  };

  ScanEngine.prototype.send = function (cmd) { if (this.worker) this.worker.postMessage(cmd); };

  ScanEngine.prototype.setState = function (state) { this.state = state; this.onUpdate(); };

  ScanEngine.prototype.analyse = function (job) {
    if (!this.enabled) return;
    if (this.running) { this.pending = job; this.send('stop'); return; }
    this.start(job);
  };

  ScanEngine.prototype.start = function (job) {
    this.running = true;
    this.result = null;
    var cmd = 'pos pos=' + START_HUB;
    if (job.movesText) cmd += ' moves="' + job.movesText + '"';
    this.send(cmd);
    this.send('level move-time=' + job.seconds);
    this.send('level depth=' + job.depth);
    this.send('go analyze');
    this.setState('analysing');
  };

  ScanEngine.prototype.stop = function () {
    this.pending = null;
    if (this.running) this.send('stop');
  };

  ScanEngine.prototype.receive = function (text) {
    if (text.indexOf('id name=') === 0) {
      var t = text.substring(8).replace('version=', '');
      var i = t.indexOf('author=');
      this.name = t.substring(0, i >= 0 ? i : t.length).trim();
      this.onUpdate();
      return;
    }
    if (text.indexOf('done') === 0) {
      this.running = false;
      if (this.pending) { var p = this.pending; this.pending = null; this.start(p); }
      else this.setState('done');
      return;
    }
    var m = text.match(EVAL_REGEX);
    if (!m) return;
    this.result = {
      depth: parseInt(m[1], 10),
      score: parseFloat(m[2]),          // men, from the side to move
      nodes: parseInt(m[3], 10),
      pv: (m[5] || '').trim().split(/\s+/).filter(Boolean)
    };
    results.scan = this.result;
    this.onUpdate();
  };

  // ---- Frisian (worker API) -----------------------------------------------
  function FrisianEngine(onUpdate) {
    this.onUpdate = onUpdate;
    this.worker = null;
    this.ready = false;
    this.nextId = 1;
    this.pending = {};
    this.state = 'loading';
  }

  FrisianEngine.prototype.boot = function (url) {
    var self = this;
    this.worker = new Worker(url);
    this.worker.onmessage = function (e) {
      var m = e.data;
      if (m.type === 'ready') {
        geo = m.geo;
        self.ready = true;
        self.state = 'ready';
        self.onUpdate();
        return;
      }
      if (m.type === 'error') { self.state = 'failed'; self.onUpdate(); return; }
      var p = self.pending[m.id];
      if (p) { delete self.pending[m.id]; p(m.result); }
    };
    this.worker.onerror = function () { self.state = 'failed'; self.onUpdate(); };
  };

  // moveList: notation strings from the start; ms = 0 means "position only".
  FrisianEngine.prototype.ask = function (moveList, ms) {
    var self = this;
    return new Promise(function (resolve) {
      var id = self.nextId++;
      self.pending[id] = resolve;
      self.worker.postMessage({ id: id, moves: moveList, ms: ms, book: false });
    });
  };

  // ---- Board --------------------------------------------------------------
  // White's men (squares 31-50) are drawn at the bottom, as in the gh-pages app.
  function buildBoard() {
    boardEl.innerHTML = '';
    var sum = 0;
    for (var s = 31; s <= 50; s++) sum += geo[s - 1][1];
    var flipped = !((sum / 20) > 4.5);
    var grid = [];
    for (var r = 0; r < 10; r++) grid.push(new Array(10).fill(null));
    for (var n = 1; n <= 50; n++) {
      var f = geo[n - 1][0], rk = geo[n - 1][1];
      grid[flipped ? 9 - rk : rk][flipped ? 9 - f : f] = n;
    }
    for (var row = 0; row < 10; row++) {
      for (var col = 0; col < 10; col++) {
        var sq = grid[row][col];
        var cell = document.createElement('div');
        cell.className = 'sq' + (sq ? ' dark' : '');
        cell.style.left = (col * 10) + '%';
        cell.style.top = (row * 10) + '%';
        if (sq) {
          cell.dataset.sq = sq;
          var num = document.createElement('span');
          num.className = 'num';
          num.textContent = sq;
          cell.appendChild(num);
        }
        boardEl.appendChild(cell);
      }
    }
  }

  function drawPosition(pos) {
    shown = pos;
    boardEl.querySelectorAll('.sq.dark').forEach(function (cell) {
      var s = parseInt(cell.dataset.sq, 10);
      var old = cell.querySelector('.piece');
      if (old) old.remove();
      cell.classList.toggle('last', !!(pos.last && (pos.last.from === s || pos.last.to === s)));
      var ch = pos.board.charAt(s - 1);
      if (ch === 'w' || ch === 'b' || ch === 'W' || ch === 'B') {
        var p = document.createElement('div');
        p.className = 'piece ' + ch.toLowerCase() + (ch === 'W' || ch === 'B' ? ' king' : '');
        cell.appendChild(p);
      }
    });
    $('turn').textContent = pos.turn === 'w' ? 'White to move' : 'Black to move';
  }

  // ---- Results ------------------------------------------------------------
  function fmt(score) {
    if (score === null || score === undefined || isNaN(score)) return '-';
    return (score > 0 ? '+' : '') + score.toFixed(2);
  }

  // Scores are from the side to move; the page shows White's view.
  function whiteScore(score) {
    if (score === null || score === undefined || !shown) return null;
    return shown.turn === 'w' ? score : -score;
  }

  function renderEngine(id) {
    var box = $(id === 'scan' ? 'eng-scan' : 'eng-frisian');
    var eng = id === 'scan' ? scan : frisian;
    var r = results[id];
    box.querySelector('[data-state]').textContent = eng ? eng.state : '-';
    box.querySelector('.eng-name').textContent = (eng && eng.name) || (id === 'scan' ? 'Scan 3.1' : 'Frisian engine');
    box.querySelector('[data-depth]').textContent = r && r.depth !== undefined ? r.depth : '-';
    box.querySelector('[data-score]').textContent = r ? fmt(whiteScore(r.score)) : '-';
    box.querySelector('[data-nodes]').textContent = r && r.nodes !== undefined ? r.nodes.toLocaleString() : '-';
    var pvEl = box.querySelector('[data-pv]');
    pvEl.innerHTML = '';
    var line = '';
    if (r) line = (r.pv && r.pv.length) ? r.pv.join(' ') : (r.best ? 'best ' + r.best : '');
    if (line) { var li = document.createElement('li'); li.textContent = line; pvEl.appendChild(li); }
    renderCompare();
  }

  function renderCompare() {
    var s = results.scan ? whiteScore(results.scan.score) : null;
    var f = results.frisian ? whiteScore(results.frisian.score) : null;
    var frisianGone = !frisian || frisian.state === 'failed';
    $('cmp-scan').textContent = s === null ? '-' : fmt(s);
    $('cmp-frisian').textContent = f === null ? (frisianGone ? 'not available' : '-') : fmt(f);
    $('cmp-diff').textContent = (s !== null && f !== null) ? fmt(f - s) : '-';
    var v = s !== null ? s : (f !== null ? f : 0);
    $('evalfill').style.height = (100 / (1 + Math.exp(-0.8 * v))).toFixed(1) + '%';
  }

  // ---- Flow ---------------------------------------------------------------
  function lastMove(n) {
    var parts = n.split(/[-x]/).map(function (x) { return parseInt(x, 10); }).filter(function (x) { return !isNaN(x); });
    return { from: parts[0], to: parts[parts.length - 1] };
  }

  function analyse() {
    var list = String($('moves').value || '').trim().split(/\s+/).filter(Boolean);
    var seconds = Math.max(1, Math.min(120, parseInt($('seconds').value, 10) || 5));
    var depth = Math.max(1, Math.min(30, parseInt($('depth').value, 10) || 30));
    if (!frisian || !frisian.ready) {
      setStatus('The Frisian engine is not loaded, so the board cannot be checked yet.', true);
      return;
    }
    setStatus('Checking the move list…');
    frisian.ask(list, 0).then(function (pos) {
      if (!pos || pos.error) {
        setStatus('Move list rejected: ' + ((pos && pos.error) || 'no answer'), true);
        return;
      }
      drawPosition({ board: pos.board, turn: pos.turn, last: list.length ? lastMove(list[list.length - 1]) : null });
      startSearch(list, seconds, depth);
    });
  }

  function startSearch(list, seconds, depth) {
    results.scan = null;
    results.frisian = null;
    var started = [];
    if (scan && scan.enabled) {
      scan.analyse({ movesText: list.join(' '), seconds: seconds, depth: depth });
      started.push('Scan');
    }
    if (frisian && frisian.ready) {
      frisian.state = 'analysing';
      results.frisian = null;
      frisian.ask(list, seconds * 1000).then(function (r) {
        if (r && !r.error) {
          results.frisian = { depth: r.depth, score: r.score / 100, nodes: r.nodes, best: r.engine };
          frisian.state = 'done';
        } else {
          frisian.state = 'failed';
          setStatus('Frisian engine: ' + ((r && r.error) || 'no answer'), true);
        }
        renderEngine('frisian');
      });
      started.push('Frisian');
    }
    renderEngine('scan');
    renderEngine('frisian');
    setStatus('Analysing ' + (list.length ? list.length + ' moves' : 'the start position') + ' with ' + started.join(' and ') + '. Limit ' + seconds + ' s per engine; Scan also stops at depth ' + depth + '.');
  }

  function showStart() {
    frisian.ask([], 0).then(function (pos) {
      if (pos && !pos.error) drawPosition({ board: pos.board, turn: pos.turn, last: null });
    });
  }

  function init() {
    $('moves').value = '';
    $('seconds').value = '5';
    $('depth').value = '30';

    scan = new ScanEngine(function () { renderEngine('scan'); });
    scan.boot('engines/scan_frisian.wasm.js');

    frisian = new FrisianEngine(function () {
      renderEngine('frisian');
      if (frisian.state === 'failed') setStatus('The Frisian engine failed to load.', true);
    });
    frisian.boot('engines/frisian/worker.js');

    var tries = 0;
    var wait = setInterval(function () {
      tries++;
      if (frisian.ready) {
        clearInterval(wait);
        buildBoard();
        showStart();
        setStatus('Enter moves in notation (for example 31-26 20-25) and press Analyse.');
      } else if (tries > 300) {
        clearInterval(wait);
        setStatus('The Frisian engine did not start.', true);
      }
    }, 200);

    $('btn-go').addEventListener('click', analyse);
    $('btn-stop').addEventListener('click', function () {
      if (scan) scan.stop();
      setStatus('Scan stopped. The Frisian engine cannot be stopped mid-search; it finishes its time limit.');
    });
    $('btn-reset').addEventListener('click', function () {
      $('moves').value = '';
      results.scan = null;
      results.frisian = null;
      renderEngine('scan');
      renderEngine('frisian');
      if (frisian.ready) showStart();
      setStatus('Back to the start position.');
    });
  }

  init();
})();
