// Two-engine analysis board for Frisian draughts.
// Engine protocol and square mapping are ported from Lidraughts (ui/ceval/src/scanProtocol.ts, AGPL-3.0)
// and the Scan 3.1 hub protocol (scan/protocol.txt in this repository).

(function () {
  'use strict';

  // ---- Configuration ------------------------------------------------------
  var START_FEN = 'W:W31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50:B1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20';
  var HASH_MB = 32; // per engine, kept small for two engines in one tab
  var ENGINES = [
    { id: 'scan', nameEl: 'eng-scan', url: 'engines/scan_frisian.wasm.js', required: true },
    // The Frisian engine's WebAssembly worker has to live in this repository (same origin).
    // It is not in the repo yet, so this slot stays disabled until the build is added.
    { id: 'frisian', nameEl: 'eng-frisian', url: 'engines/frisian/frisian.wasm.js', required: false }
  ];

  // Square geometry from Lidraughts scanProtocol.ts: index n-1 is Scan square n.
  var FIELD_X = [1, 2, 3, 4, 5, 1, 2, 3, 4, 5, 1, 2, 3, 4, 5, 1, 2, 3, 4, 5, 1, 2, 3, 4, 5, 1, 2, 3, 4, 5, 1, 2, 3, 4, 5, 1, 2, 3, 4, 5, 1, 2, 3, 4, 5, 1, 2, 3, 4, 5];
  var FIELD_Y = [1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 4, 4, 4, 4, 4, 5, 5, 5, 5, 5, 6, 6, 6, 6, 6, 7, 7, 7, 7, 7, 8, 8, 8, 8, 8, 9, 9, 9, 9, 9, 10, 10, 10, 10, 10];

  var EVAL_REGEX = new RegExp(''
    + /^info depth=(\d+) mean-depth=\S+ /.source
    + /score=(\S+) nodes=(\d+) /.source
    + /(?:time=(\S+) )?(?:nps=\S+ )?/.source
    + /pv=\"?([0-9\-xX\s]+)\"?/.source);

  // Display: White's men (squares 31-50, rows Y=6..10) are drawn at the bottom.
  // Playable squares: odd rows use even columns (0,2,4,...), even rows use odd columns.
  // This orientation is inferred from the square geometry and should be checked against
  // the engine's own move output.
  function squareCell(n) {
    var x = FIELD_X[n - 1], y = FIELD_Y[n - 1];
    var col = (y % 2 === 1) ? 2 * x - 2 : 2 * x - 1;
    var row = y - 1; // White (squares 31-50, Y=6..10) at the bottom; 0 = top row
    return { col: col, row: row };
  }

  // ---- Position handling --------------------------------------------------
  // Parses a Lidraughts-style FEN "W:W1,K33:B31,40" into { side, pieces }.
  function parseFen(fen) {
    var parts = String(fen || '').trim().split(':');
    var side = (parts[0] || 'W').slice(0, 1).toUpperCase();
    if (side !== 'W' && side !== 'B') throw new Error('FEN must start with W or B');
    var pieces = {};
    for (var i = 1; i < parts.length; i++) {
      var part = parts[i];
      if (part.length < 2) continue;
      var color = part.slice(0, 1);
      if (color !== 'W' && color !== 'B') continue;
      var list = part.slice(1).split(',');
      for (var k = 0; k < list.length; k++) {
        var tok = list[k];
        if (!tok) continue;
        var p = tok.slice(0, 1);
        if (p === 'G' || p === 'P') continue;
        if (p === 'K') {
          pieces[parseInt(tok.slice(1), 10)] = { c: color, king: true };
        } else {
          pieces[parseInt(tok, 10)] = { c: color, king: false };
        }
      }
    }
    return { side: side, pieces: pieces };
  }

  // Converts to the hub position string, as Lidraughts' scanFen does (50 squares).
  function hubPosition(pos) {
    var s = pos.side;
    for (var n = 1; n <= 50; n++) {
      var pc = pos.pieces[n];
      if (!pc) s += 'e';
      else if (pc.king) s += pc.c;                 // 'W' or 'B'
      else s += pc.c.toLowerCase();                // 'w' or 'b'
    }
    return s;
  }

  // ---- Engine wrapper -----------------------------------------------------
  function Engine(cfg, ui, onUpdate) {
    this.cfg = cfg;
    this.ui = ui;
    this.onUpdate = onUpdate;
    this.worker = null;
    this.running = false;
    this.pending = null;     // {hubPos, depth} waiting for 'done'
    this.name = null;
    this.result = null;      // {depth, cp, nodes, pv}
    this.enabled = false;
  }

  Engine.prototype.boot = function () {
    var self = this;
    try {
      this.worker = new Worker(this.cfg.url);
    } catch (e) {
      this.setState('unavailable');
      return;
    }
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

  Engine.prototype.send = function (cmd) {
    if (this.worker) this.worker.postMessage(cmd);
  };

  Engine.prototype.setState = function (state) {
    this.state = state;
    this.onUpdate(this);
  };

  Engine.prototype.analyse = function (hubPos, depth) {
    if (!this.enabled) return;
    if (this.running) {
      // Stop the current search first, then start the new one on 'done'.
      this.pending = { hubPos: hubPos, depth: depth };
      this.send('stop');
      return;
    }
    this.start(hubPos, depth);
  };

  Engine.prototype.start = function (hubPos, depth) {
    this.running = true;
    this.result = null;
    this.send('pos pos=' + hubPos);
    this.send('level depth=' + depth);
    this.send('go analyze');
    this.setState('analysing');
  };

  Engine.prototype.stop = function () {
    this.pending = null;
    if (this.running) this.send('stop');
  };

  Engine.prototype.receive = function (text) {
    if (text.indexOf('id name=') === 0) {
      var nameText = text.substring(8).replace('version=', '');
      this.name = nameText.substring(0, nameText.indexOf('author=') >= 0 ? nameText.indexOf('author=') : nameText.length).trim();
      this.onUpdate(this);
      return;
    }
    if (text.indexOf('done') === 0) {
      this.running = false;
      if (this.pending) {
        var p = this.pending;
        this.pending = null;
        this.start(p.hubPos, p.depth);
      } else {
        this.setState('done');
      }
      return;
    }
    var m = text.match(EVAL_REGEX);
    if (!m) return;
    this.result = {
      depth: parseInt(m[1], 10),
      score: parseFloat(m[2]),          // pawns, from the side to move
      nodes: parseInt(m[3], 10),
      pv: (m[5] || '').trim().split(/\s+/).filter(Boolean)
    };
    this.onUpdate(this);
  };

  function ttSize() {
    return Math.floor(Math.log(HASH_MB * 1024 * 1024 / 16) / Math.log(2));
  }

  // ---- UI -----------------------------------------------------------------
  var $ = function (id) { return document.getElementById(id); };
  var boardEl = $('board');
  var statusEl = $('status');
  var currentPos = null;
  var currentFen = '';

  function setStatus(msg, isErr) {
    statusEl.textContent = msg || '';
    statusEl.className = 'status' + (isErr ? ' err' : '');
  }

  function drawBoard(pos) {
    boardEl.innerHTML = '';
    for (var n = 1; n <= 50; n++) {
      var c = squareCell(n);
      var sq = document.createElement('div');
      sq.className = 'sq dark';
      sq.style.left = (c.col * 10) + '%';
      sq.style.top = (c.row * 10) + '%';
      var num = document.createElement('span');
      num.className = 'num';
      num.textContent = n;
      sq.appendChild(num);
      var pc = pos.pieces[n];
      if (pc) {
        var p = document.createElement('div');
        p.className = 'piece ' + pc.c.toLowerCase() + (pc.king ? ' king' : '');
        sq.appendChild(p);
      }
      boardEl.appendChild(sq);
    }
  }

  function fmtScore(score) {
    if (score === undefined || score === null || isNaN(score)) return '-';
    var s = score > 0 ? '+' : '';
    return s + score.toFixed(2);
  }

  // Convert the side-to-move score to White's view.
  function whiteScore(engine) {
    if (!engine.result || !currentPos) return null;
    return currentPos.side === 'W' ? engine.result.score : -engine.result.score;
  }

  function renderEngine(engine) {
    var box = $(engine.cfg.nameEl);
    if (!box) return;
    var state = box.querySelector('[data-state]');
    var depthEl = box.querySelector('[data-depth]');
    var scoreEl = box.querySelector('[data-score]');
    var nodesEl = box.querySelector('[data-nodes]');
    var pvEl = box.querySelector('[data-pv]');
    var nameEl = box.querySelector('.eng-name');

    if (engine.name && nameEl) nameEl.textContent = engine.name;
    if (state) state.textContent = engine.state || 'idle';
    var r = engine.result;
    depthEl.textContent = r ? r.depth : '-';
    scoreEl.textContent = r ? fmtScore(whiteScore(engine)) : '-';
    nodesEl.textContent = r ? r.nodes.toLocaleString() : '-';
    pvEl.innerHTML = '';
    if (r && r.pv.length) {
      var li = document.createElement('li');
      li.textContent = r.pv.join(' ');
      pvEl.appendChild(li);
    }
    renderCompare();
    renderEvalBar();
  }

  function renderCompare() {
    var s = engines.scan, f = engines.frisian;
    var sw = s ? whiteScore(s) : null;
    var fw = (f && f.enabled) ? whiteScore(f) : null;
    $('cmp-scan').textContent = sw === null ? '-' : fmtScore(sw);
    $('cmp-frisian').textContent = fw === null ? (f && !f.enabled ? 'not installed' : '-') : fmtScore(fw);
    $('cmp-diff').textContent = (sw !== null && fw !== null) ? fmtScore(fw - sw) : '-';
  }

  function renderEvalBar() {
    var s = engines.scan && whiteScore(engines.scan);
    var f = engines.frisian && whiteScore(engines.frisian);
    var v = (s !== null && s !== undefined && !isNaN(s)) ? s : ((f !== null && f !== undefined && !isNaN(f)) ? f : 0);
    var pct = 100 / (1 + Math.exp(-0.8 * v));
    $('evalfill').style.height = pct.toFixed(1) + '%';
  }

  // ---- Wiring -------------------------------------------------------------
  var engines = {};

  function setPosition(fen) {
    var pos = parseFen(fen);
    currentPos = pos;
    currentFen = fen;
    drawBoard(pos);
    return pos;
  }

  function init() {
    $('fen').value = START_FEN;
    setPosition(START_FEN);

    ENGINES.forEach(function (cfg) {
      var eng = new Engine(cfg, null, renderEngine);
      engines[cfg.id] = eng;
      var box = $(cfg.nameEl);
      if (box) {
        var st = box.querySelector('[data-state]');
        if (st) st.textContent = 'loading';
      }
    });

    // Boot Scan (required) and probe the Frisian worker (optional).
    engines.scan.boot();
    fetch(ENGINES[1].url, { method: 'HEAD' }).then(function (res) {
      if (res.ok) {
        engines.frisian.boot();
      } else {
        engines.frisian.enabled = false;
        engines.frisian.setState('not installed');
      }
    }, function () {
      engines.frisian.enabled = false;
      engines.frisian.setState('not installed');
    });

    $('btn-set').addEventListener('click', function () {
      try {
        setPosition($('fen').value.trim());
        setStatus('Position set.');
      } catch (e) {
        setStatus(e.message, true);
      }
    });

    $('btn-go').addEventListener('click', function () {
      var pos;
      try {
        pos = setPosition($('fen').value.trim());
      } catch (e) {
        setStatus(e.message, true);
        return;
      }
      var depth = Math.max(1, Math.min(30, parseInt($('depth').value, 10) || 14));
      var hub = hubPosition(pos);
      var started = [];
      Object.keys(engines).forEach(function (id) {
        var eng = engines[id];
        if (eng.enabled) { eng.analyse(hub, depth); started.push(id); }
      });
      setStatus('Analysing to depth ' + depth + ' with: ' + started.join(', ') + '.');
    });

    $('btn-stop').addEventListener('click', function () {
      Object.keys(engines).forEach(function (id) { engines[id].stop(); });
      setStatus('Stopped.');
    });
  }

  init();
})();
