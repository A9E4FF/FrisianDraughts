// Frisian draughts front end. The engine runs in worker.js; this file only draws the board
// and turns clicks into engine notation ("32-28", "19x30x41", ...).
(function () {
  'use strict';

  var $ = function (id) { return document.getElementById(id); };
  var boardEl = $('board');
  var chip = $('chip');
  var statusLine = $('statusLine');
  var statusSub = $('statusSub');
  var evalFill = $('evalFill');
  var evalText = $('evalText');
  var movesEl = $('moves');
  var overlay = $('overlay');
  var ovList = $('ovList');

  var SETTINGS_KEY = 'frisian-draughts-settings';
  var settings = { side: 'w', seconds: 5, depth: 10, book: true, nums: true, flip: false };

  try {
    var saved = JSON.parse(localStorage.getItem(SETTINGS_KEY) || 'null');
    if (saved) Object.assign(settings, saved);
  } catch (e) { /* private mode or blocked storage: use defaults */ }

  function saveSettings() {
    try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings)); } catch (e) { /* ignore */ }
  }

  var state = {
    ready: false,
    geo: null,         // [file, rank] for standard squares 1..50 (engine coordinates)
    cells: {},         // standard square -> cell element
    moves: [],         // notation strings from the start position
    history: [],       // { n, by: 'you' | 'engine', side, from, to, score, depth }
    pos: null,         // latest answer from the engine: board, turn, legal, over, result
    sel: null,         // selected square (standard number) for the human
    targets: {},       // destination square -> true
    last: null,        // { from, to } of the last move
    busy: false,
    evalWhite: null,   // evaluation in men from White's point of view
    startFen: null,   // start position (Lidraughts FEN) when not the standard start
    startLabel: ''    // e.g. 'Book position 1234' shown in the status line
  };

  // ---------- worker ----------

  var worker = new Worker('worker.js');
  var nextId = 1;
  var pending = {};

  worker.onmessage = function (e) {
    var m = e.data;
    if (m.type === 'ready') {
      state.geo = m.geo;
      state.ready = true;
      chip.className = 'chip ok';
      chip.textContent = 'Engine ready';
      buildBoard();
      newGame();
      return;
    }
    if (m.type === 'error') {
      chip.className = 'chip err';
      chip.textContent = 'Engine failed';
      setStatus('The engine could not start', m.message);
      return;
    }
    var p = pending[m.id];
    if (p) { delete pending[m.id]; p(m.result); }
  };

  worker.onerror = function (e) {
    chip.className = 'chip err';
    chip.textContent = 'Engine failed';
    setStatus('The engine could not start', e.message || 'Check your connection and reload.');
  };

  function ask(moves, ms, book, depth) {
    return new Promise(function (resolve) {
      var id = nextId++;
      pending[id] = resolve;
      worker.postMessage({ id: id, moves: moves, ms: ms, book: book, depth: depth || 0, fen: state.startFen || undefined });
    });
  }

  // ---------- board ----------

  // White at the bottom by default; the engine's rank 0 is not always at the top, so decide
  // from where white's starting men (squares 31..50) sit.
  function orientation() {
    var sum = 0, n = 0;
    for (var s = 31; s <= 50; s++) { sum += state.geo[s - 1][1]; n++; }
    var whiteHigh = (sum / n) > 4.5;           // white's men sit at high ranks
    var flipped = !whiteHigh;                  // then we draw rank 9 at the bottom instead
    if (settings.side === 'b') flipped = !flipped; // black at the bottom when you play black
    if (settings.flip) flipped = !flipped;
    return flipped;
  }

  function buildBoard() {
    boardEl.innerHTML = '';
    state.cells = {};
    var grid = [];
    for (var r = 0; r < 10; r++) { grid.push(new Array(10).fill(null)); }

    var flipped = orientation();
    for (var s = 1; s <= 50; s++) {
      var f = state.geo[s - 1][0];
      var rk = state.geo[s - 1][1];
      var row = flipped ? 9 - rk : rk;
      var col = flipped ? 9 - f : f;
      grid[row][col] = s;
    }

    for (var r2 = 0; r2 < 10; r2++) {
      for (var c = 0; c < 10; c++) {
        var sq = grid[r2][c];
        var cell = document.createElement('div');
        cell.className = 'cell' + (sq ? ' dark' : '') + (settings.nums ? '' : ' hide-num');
        if (sq) {
          cell.setAttribute('role', 'gridcell');
          cell.setAttribute('aria-label', 'Square ' + sq);
          cell.dataset.sq = sq;
          var num = document.createElement('span');
          num.className = 'num';
          num.textContent = sq;
          cell.appendChild(num);
          state.cells[sq] = cell;
          cell.addEventListener('click', onSquare(sq));
        }
        boardEl.appendChild(cell);
      }
    }
  }

  function onSquare(sq) {
    return function () { clickSquare(sq); };
  }

  var PIECES = { w: ['w', false], W: ['w', true], b: ['b', false], B: ['b', true] };

  function render() {
    if (!state.ready) return;
    var board = state.pos ? state.pos.board : null;

    for (var s = 1; s <= 50; s++) {
      var cell = state.cells[s];
      var sc = cell.className.replace(/\b(sel|target|last)\b/g, '').trim();
      var classes = sc.split(/\s+/);
      if (state.sel === s) classes.push('sel');
      if (state.targets[s]) classes.push('target');
      if (state.last && (state.last.from === s || state.last.to === s)) classes.push('last');
      cell.className = classes.join(' ');

      var old = cell.querySelector('.piece');
      if (old) old.remove();
      if (board) {
        var ch = board.charAt(s - 1);
        if (PIECES[ch]) {
          var p = document.createElement('div');
          p.className = 'piece ' + PIECES[ch][0] + (PIECES[ch][1] ? ' king' : '');
          cell.appendChild(p);
        }
      }
    }
    renderStatus();
    renderMoves();
  }

  // ---------- random opening book positions ----------

  var bookLines = null;

  function loadBook() {
    if (bookLines) return Promise.resolve(bookLines);
    return fetch('book.txt')
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.text(); })
      .then(function (t) {
        bookLines = t.split('\n').map(function (l) { return l.trim(); }).filter(function (l) { return l.length > 0; });
        return bookLines;
      });
  }

  async function randomBookStart() {
    if (state.busy || !state.ready) return;
    var lines;
    try { lines = await loadBook(); } catch (e) {
      setStatus('The opening book could not be loaded', String(e.message || e));
      return;
    }
    var k = Math.floor(Math.random() * lines.length);
    newGame(lines[k], 'Book position ' + (k + 1) + ' of ' + lines.length);
  }

  // ---------- game flow ----------

  function humanSide() { return settings.side; }

  function isHumanTurn() {
    return state.pos && !state.pos.over && state.pos.turn === humanSide();
  }

  function setStatus(main, sub) {
    statusLine.textContent = main;
    statusSub.textContent = sub || '';
  }

  function sideName(s) { return s === 'w' ? 'White' : 'Black'; }

  function renderStatus() {
    if (!state.ready) return;
    var pos = state.pos;
    chip.className = 'chip ok';

    if (state.busy) {
      chip.className = 'chip busy';
      chip.textContent = 'Engine thinking…';
    } else {
      chip.textContent = 'Engine ready';
    }

    if (!pos) { setStatus('Starting…', ''); return; }

    if (pos.over) {
      var res = pos.result;
      var msg = res === 1 ? 'White wins' : res === -1 ? 'Black wins' : 'Draw';
      var how = res === 0 ? 'Drawn position or repetition.' : 'The side to move has no legal move or no pieces.';
      setStatus('Game over: ' + msg, how + ' Start a new game to play again.');
    } else if (state.busy) {
      setStatus('Engine is thinking', sideName(pos.turn) + ' to move. Search depth ' + settings.depth + ', up to ' + settings.seconds + ' s.');
    } else if (isHumanTurn()) {
      var hasCapture = pos.legal.some(function (m) { return m.caps.length > 0; });
      setStatus('Your move', sideName(pos.turn) + (hasCapture ? ' · a capture is mandatory' : '') + (state.startLabel ? ' · ' + state.startLabel : ''));
    } else {
      setStatus('Engine to move', sideName(pos.turn) + ' to move.');
    }

    if (state.evalWhite !== null) {
      var clamped = Math.max(-3, Math.min(3, state.evalWhite));
      var pct = 50 + (clamped / 3) * 50;
      evalFill.style.left = Math.min(pct, 50) + '%';
      evalFill.style.width = Math.abs(pct - 50) + '%';
      evalFill.style.background = state.evalWhite >= 0 ? 'var(--accent)' : '#8a6418';
      var v = state.evalWhite;
      evalText.textContent = 'Evaluation: ' + (v >= 0 ? '+' : '') + v.toFixed(2);
    } else {
      evalFill.style.width = '0%';
      evalText.textContent = 'Evaluation: –';
    }
  }

  function renderMoves() {
    movesEl.innerHTML = '';
    if (state.history.length === 0) {
      var li = document.createElement('li');
      li.className = 'empty';
      li.textContent = 'No moves yet.';
      movesEl.appendChild(li);
      return;
    }
    for (var i = 0; i < state.history.length; i += 2) {
      var no = document.createElement('span');
      no.className = 'no';
      no.textContent = (i / 2 + 1) + '.';
      movesEl.appendChild(no);
      for (var k = i; k < i + 2; k++) {
        var h = state.history[k];
        var cell = document.createElement('span');
        cell.className = 'mv' + (h && h.by === 'engine' ? ' engine' : '');
        cell.textContent = h ? h.n : '';
        if (h && h.by === 'you') cell.className += ' you';
        movesEl.appendChild(cell);
      }
    }
    movesEl.scrollTop = movesEl.scrollHeight;
  }

  function parseSquares(n) {
    var nums = (n.match(/\d+/g) || []).map(Number);
    return { from: nums[0], to: nums[1] };
  }

  async function refresh() {
    var r = await ask(state.moves, 0, true);
    if (r.error) { setStatus('Something went wrong', r.error); return false; }
    state.pos = r;
    return true;
  }

  async function engineMove() {
    state.busy = true;
    renderStatus();
    var r = await ask(state.moves, settings.seconds * 1000, settings.book, Number(settings.depth));
    state.busy = false;

    if (r.error || !r.engine) {
      setStatus('The engine could not find a move', r.error || '');
      return;
    }

    var side = state.pos.turn;
    var sq = parseSquares(r.engine);
    state.moves.push(r.engine);
    state.history.push({ n: r.engine, by: 'engine', side: side, from: sq.from, to: sq.to, score: r.score, depth: r.depth });
    state.last = { from: sq.from, to: sq.to };
    state.evalWhite = (side === 'w' ? r.score : -r.score) / 100;
    state.sel = null;
    state.targets = {};
    await refresh();
  }

  async function afterHumanMove() {
    await refresh();
    if (state.pos && !state.pos.over && state.pos.turn !== humanSide()) {
      await engineMove();
    }
    render();
  }

  async function playHuman(m) {
    if (state.busy || !isHumanTurn()) return;
    var sq = parseSquares(m.n);
    state.moves.push(m.n);
    state.history.push({ n: m.n, by: 'you', side: humanSide(), from: sq.from, to: sq.to });
    state.last = { from: sq.from, to: sq.to };
    state.sel = null;
    state.targets = {};
    state.evalWhite = null;
    render();
    await afterHumanMove();
  }

  function clickSquare(sq) {
    if (state.busy || !isHumanTurn()) return;
    var legal = state.pos.legal;

    if (state.sel) {
      var cands = legal.filter(function (m) { return m.from === state.sel && m.to === sq; });
      if (cands.length === 1) { playHuman(cands[0]); return; }
      if (cands.length > 1) { chooseRoute(cands); return; }
    }

    var own = legal.filter(function (m) { return m.from === sq; });
    if (own.length) {
      state.sel = sq;
      state.targets = {};
      own.forEach(function (m) { state.targets[m.to] = true; });
    } else {
      state.sel = null;
      state.targets = {};
    }
    render();
  }

  function chooseRoute(cands) {
    ovList.innerHTML = '';
    cands.forEach(function (m) {
      var b = document.createElement('button');
      b.className = 'btn';
      b.textContent = m.n;
      b.addEventListener('click', function () {
        overlay.classList.remove('show');
        overlay.setAttribute('aria-hidden', 'true');
        playHuman(m);
      });
      ovList.appendChild(b);
    });
    overlay.classList.add('show');
    overlay.setAttribute('aria-hidden', 'false');
    var first = ovList.querySelector('button');
    if (first) first.focus();
  }

  $('ovCancel').addEventListener('click', function () {
    overlay.classList.remove('show');
    overlay.setAttribute('aria-hidden', 'true');
  });

  async function newGame(fen, label) {
    if (!state.ready) return;
    state.busy = false;
    state.startFen = fen || null;
    state.startLabel = label || '';
    state.moves = [];
    state.history = [];
    state.last = null;
    state.sel = null;
    state.targets = {};
    state.evalWhite = null;
    state.pos = null;
    overlay.classList.remove('show');
    buildBoard();
    var ok = await refresh();
    render();
    if (ok && !state.pos.over && state.pos.turn !== humanSide()) {
      await engineMove();
    }
    render();
  }

  function undo() {
    if (state.busy || !state.ready) return;
    var idx = -1;
    for (var i = state.history.length - 1; i >= 0; i--) {
      if (state.history[i].by === 'you') { idx = i; break; }
    }
    if (idx < 0) return;
    state.history = state.history.slice(0, idx);
    state.moves = state.moves.slice(0, idx);
    state.last = state.history.length ? { from: state.history[idx - 1].from, to: state.history[idx - 1].to } : null;
    state.sel = null;
    state.targets = {};
    state.evalWhite = null;
    refresh().then(render);
  }

  // ---------- controls ----------

  $('newGame').addEventListener('click', function () { newGame(); });
  $('randomBook').addEventListener('click', randomBookStart);
  $('undo').addEventListener('click', undo);
  $('flip').addEventListener('click', function () {
    settings.flip = !settings.flip;
    saveSettings();
    buildBoard();
    render();
  });

  var sideBtns = document.querySelectorAll('[data-side]');
  function syncSide() {
    sideBtns.forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.side === settings.side));
    });
  }
  sideBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      settings.side = b.dataset.side;
      saveSettings();
      syncSide();
      newGame(state.startFen, state.startLabel);
    });
  });

  $('time').value = String(settings.seconds);
  $('time').addEventListener('change', function () {
    settings.seconds = Number(this.value);
    saveSettings();
  });

  $('depth').value = String(settings.depth);
  $('depth').addEventListener('change', function () {
    settings.depth = Number(this.value);
    saveSettings();
  });

  $('book').checked = !!settings.book;
  $('book').addEventListener('change', function () {
    settings.book = this.checked;
    saveSettings();
  });

  $('nums').checked = !!settings.nums;
  $('nums').addEventListener('change', function () {
    settings.nums = this.checked;
    saveSettings();
    document.querySelectorAll('.cell').forEach(function (c) {
      c.classList.toggle('hide-num', !settings.nums);
    });
  });

  syncSide();
  setStatus('Loading the engine', 'The first start downloads about 13 MB; later visits are faster.');
  renderMoves();
})();
