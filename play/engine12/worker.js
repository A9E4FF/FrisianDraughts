// Frisian draughts on a 12x12 board (72 squares): rules and a small search, in plain JavaScript.
// Rules follow frisian12/frisian_ref.py of the Frisian 12x12 project (reference move generator).
// This is a placeholder engine with the same message API as the 10x10 worker, so the real 12x12 engine
// can replace it later without changing the page.
// Messages in:  { id, moves: [notation...], ms, depth, fen? }   (ms = 0: only the position and its legal moves)
// Messages out: { type: 'ready' } | { id, result }
'use strict';
var N = 12, H = N / 2, SQ = N * H, MAN = 1000, KING = 1999;
var STEPS = [[-1, -1], [-1, 1], [1, -1], [1, 1], [-2, 0], [2, 0], [0, -2], [0, 2]];
var rc = [], RAY = [];
(function () {
  var i, d, r, c, k, x, ray, nr, nc;
  for (i = 0; i < SQ; i++) { r = Math.floor(i / H); k = i % H; rc.push([r, 2 * k + (r % 2 === 0 ? 1 : 0)]); }
  function inside(r, c) { return r >= 0 && r < N && c >= 0 && c < N && (r + c) % 2 === 1; }
  function idxOf(r, c) { return r * H + (c >> 1); }
  for (i = 0; i < SQ; i++) {
    RAY.push([]);
    for (d = 0; d < 8; d++) {
      ray = []; nr = rc[i][0] + STEPS[d][0]; nc = rc[i][1] + STEPS[d][1];
      while (inside(nr, nc)) { ray.push(idxOf(nr, nc)); nr += STEPS[d][0]; nc += STEPS[d][1]; }
      RAY[i].push(ray);
    }
  }
})();
// piece codes: 1 white man, 2 white king, -1 black man, -2 black king; side: 1 white, -1 black
function startPos() {
  var b = new Int8Array(SQ), rows = N / 2 - 1, i;
  for (i = 0; i < SQ; i++) { if (rc[i][0] < rows) b[i] = -1; else if (rc[i][0] >= N - rows) b[i] = 1; }
  return { b: b, side: 1, sw: -1, cw: 0, sb: -1, cb: 0 };   // streak: square and count per side
}
function hasMen(b, side) { for (var i = 0; i < SQ; i++) if (b[i] === side) return true; return false; }

// ---- captures ----
function captures(p) {
  var side = p.side, out = {}, i;
  function rec(king, start, at, work, taken, value, ncap) {
    var found = false, d, ray, j, over, v, land;
    if (king) {
      for (d = 0; d < 8; d++) {
        ray = RAY[at][d]; j = 0;
        while (j < ray.length && work[ray[j]] === 0) j++;
        if (j >= ray.length) continue;
        over = ray[j];
        if (work[over] * side > 0 || taken.indexOf(over) >= 0) continue;
        v = value + (Math.abs(work[over]) === 2 ? KING : MAN);
        for (land = j + 1; land < ray.length && work[ray[land]] === 0; land++) {
          found = true;
          rec(true, start, ray[land], work, taken.concat([over]), v, ncap + 1);
        }
      }
    } else {
      for (d = 0; d < 8; d++) {
        ray = RAY[at][d];
        if (ray.length < 2) continue;
        over = ray[0];
        if (work[over] === 0 || work[over] * side > 0 || taken.indexOf(over) >= 0) continue;
        if (work[ray[1]] !== 0) continue;
        found = true;
        v = value + (Math.abs(work[over]) === 2 ? KING : MAN);
        rec(false, start, ray[1], work, taken.concat([over]), v, ncap + 1);
      }
    }
    if (!found && ncap > 0) {
      var t = taken.slice().sort(function (a, b) { return a - b; });
      out[value + '|' + (king ? 1 : 0) + '|' + start + '|' + at + '|' + t.join(',')] = { value: value, king: king, from: start, to: at, caps: t };
    }
  }
  for (i = 0; i < SQ; i++) {
    if (p.b[i] * side <= 0) continue;
    var work = new Int8Array(p.b); work[i] = 0;
    rec(Math.abs(p.b[i]) === 2, i, i, work, [], 0, 0);
  }
  var all = Object.keys(out).map(function (k) { return out[k]; });
  if (!all.length) return [];
  var best = Math.max.apply(null, all.map(function (s) { return s.value; }));
  var bs = all.filter(function (s) { return s.value === best; });
  if (bs.some(function (s) { return s.king; })) bs = bs.filter(function (s) { return s.king; });
  var seen = {}, res = [];
  bs.forEach(function (s) {
    var k = s.from + '>' + s.to + '(' + s.caps.join(',') + ')';
    if (!seen[k]) { seen[k] = 1; res.push({ from: s.from, to: s.to, caps: s.caps }); }
  });
  return res;
}
function quiet(p) {
  var side = p.side, res = [], i, d, ray, j, fwd = side === 1 ? -1 : 1;
  var stSq = side === 1 ? p.sw : p.sb, stCnt = side === 1 ? p.cw : p.cb;
  for (i = 0; i < SQ; i++) {
    if (p.b[i] * side <= 0) continue;
    if (Math.abs(p.b[i]) === 1) {
      for (d = 0; d < 4; d++) {
        if (STEPS[d][0] !== fwd) continue;
        ray = RAY[i][d];
        if (ray.length && p.b[ray[0]] === 0) res.push({ from: i, to: ray[0], caps: [] });
      }
    } else {
      if (stSq === i && stCnt >= 3 && hasMen(p.b, side)) continue;
      for (d = 0; d < 4; d++) {
        ray = RAY[i][d];
        for (j = 0; j < ray.length && p.b[ray[j]] === 0; j++) res.push({ from: i, to: ray[j], caps: [] });
      }
    }
  }
  return res;
}
function legal(p) { var c = captures(p); return c.length ? c : quiet(p); }
function sortMoves(ms) {
  return ms.sort(function (a, b) { return a.from - b.from || a.to - b.to || (a.caps.join() < b.caps.join() ? -1 : 1); });
}
function apply(p, m) {
  var side = p.side, opp = -side, b = new Int8Array(p.b), piece = b[m.from], wasKing = Math.abs(piece) === 2, i;
  b[m.from] = 0;
  for (i = 0; i < m.caps.length; i++) b[m.caps[i]] = 0;
  var endRow = rc[m.to][0];
  if (!wasKing && ((side === 1 && endRow === 0) || (side === -1 && endRow === N - 1))) piece = 2 * side;
  b[m.to] = piece;
  var q = { b: b, side: opp, sw: -1, cw: 0, sb: -1, cb: 0 };
  var oldSq = side === 1 ? p.sw : p.sb, oldCnt = side === 1 ? p.cw : p.cb;
  var mine = [-1, 0];
  if (!m.caps.length && wasKing && hasMen(b, side)) mine = [m.to, oldSq === m.from ? oldCnt + 1 : 1];
  var oppSq = side === 1 ? p.sb : p.sw, oppCnt = side === 1 ? p.cb : p.cw;
  var theirs = [oppSq, oppCnt];
  if (oppSq >= 0 && !(hasMen(b, opp) && b[oppSq] === 2 * opp)) theirs = [-1, 0];
  if (side === 1) { q.sw = mine[0]; q.cw = mine[1]; q.sb = theirs[0]; q.cb = theirs[1]; }
  else { q.sb = mine[0]; q.cb = mine[1]; q.sw = theirs[0]; q.cw = theirs[1]; }
  return q;
}
function perft(p, depth) {
  if (depth === 0) return 1;
  var ms = legal(p);
  if (depth === 1) return ms.length;
  var n = 0;
  for (var i = 0; i < ms.length; i++) n += perft(apply(p, ms[i]), depth - 1);
  return n;
}

// ---- notation, FEN, API ----
function notation(m) { return m.caps.length ? (m.from + 1) + 'x' + (m.to + 1) : (m.from + 1) + '-' + (m.to + 1); }
function dedupe(ms) {
  var seen = {}, out = [];
  sortMoves(ms).forEach(function (m) { var n = notation(m); if (!seen[n]) { seen[n] = 1; out.push(m); } });
  return out;
}
function parseFen(text) {
  var parts = String(text).replace(/\s+/g, '').split(':'), p = startPos(), i, k;
  p.b = new Int8Array(SQ);
  p.side = parts[0].toUpperCase() === 'B' ? -1 : 1;
  for (k = 1; k < parts.length; k++) {
    var c = parts[k].charAt(0).toUpperCase();
    if (c !== 'W' && c !== 'B') continue;
    var toks = parts[k].slice(1).split(',').filter(Boolean);
    for (i = 0; i < toks.length; i++) {
      var king = toks[i].charAt(0).toUpperCase() === 'K', body = king ? toks[i].slice(1) : toks[i];
      var m = /^(\d+)(?:-(\d+))?$/.exec(body);
      if (!m) throw new Error('bad FEN');
      for (var q = +m[1]; q <= (m[2] ? +m[2] : +m[1]); q++) {
        if (q < 1 || q > SQ) throw new Error('bad FEN');
        p.b[q - 1] = (c === 'W' ? 1 : -1) * (king ? 2 : 1);
      }
    }
  }
  return p;
}
function boardString(p) {
  var s = '', i, v;
  for (i = 0; i < SQ; i++) { v = p.b[i]; s += v === 0 ? '.' : (v === 1 ? 'w' : v === 2 ? 'W' : v === -1 ? 'b' : 'B'); }
  return s;
}
function replay(moves, fen) {
  var p = fen ? parseFen(fen) : startPos(), i;
  for (i = 0; i < moves.length; i++) {
    var sq = moves[i].split(/[-x]/).map(Number), from = sq[0] - 1, to = sq[sq.length - 1] - 1;
    var cand = legal(p).filter(function (m) { return m.from === from && m.to === to; });
    if (!cand.length) throw new Error('illegal move ' + moves[i]);
    sortMoves(cand);
    p = apply(p, cand[0]);
  }
  return p;
}

// ---- search ----
function evaluate(p) {   // in hundredths of a man from the side to move
  var s = 0, i, v, r;
  for (i = 0; i < SQ; i++) {
    v = p.b[i];
    if (!v) continue;
    r = rc[i][0];
    if (v === 1) s += 100 + (N - 1 - r) * 2;
    else if (v === -1) s -= 100 + r * 2;
    else if (v === 2) s += 190;
    else s -= 190;
  }
  return p.side === 1 ? s : -s;
}
var nodes = 0, deadline = 0, stopped = false;
function negamax(p, depth, alpha, beta, ply) {
  if ((++nodes & 1023) === 0 && Date.now() > deadline) stopped = true;
  if (stopped) return 0;
  var ms = legal(p);
  if (!ms.length) return -30000 + ply;
  if (depth <= 0 && !(ms[0].caps.length)) return evaluate(p);
  ms = dedupe(ms);
  if (ms[0].caps.length === 0) ms.sort(function (a, b) { return (Math.abs(p.b[b.from]) - Math.abs(p.b[a.from])); });
  var best = -Infinity, i, v;
  for (i = 0; i < ms.length; i++) {
    v = -negamax(apply(p, ms[i]), depth - 1, -beta, -alpha, ply + 1);
    if (stopped) return 0;
    if (v > best) best = v;
    if (v > alpha) alpha = v;
    if (alpha >= beta) break;
  }
  return best;
}
function search(p, maxDepth, ms) {
  var moves = dedupe(legal(p)), best = moves[0], score = 0, done = 0, d, i, v, alpha;
  nodes = 0; stopped = false; deadline = Date.now() + ms;
  if (moves.length === 1) return { move: best, score: 0, depth: 0, nodes: 0 };
  for (d = 1; d <= maxDepth; d++) {
    var cur = null, curScore = -Infinity;
    alpha = -Infinity;
    for (i = 0; i < moves.length; i++) {
      v = -negamax(apply(p, moves[i]), d - 1, -Infinity, -alpha, 1);
      if (stopped) break;
      if (v > curScore) { curScore = v; cur = moves[i]; }
      if (v > alpha) alpha = v;
    }
    if (stopped) break;
    best = cur; score = curScore; done = d;
    // search the best move first at the next depth
    moves.splice(moves.indexOf(cur), 1); moves.unshift(cur);
    if (Math.abs(score) > 20000) break;
  }
  return { move: best, score: score, depth: done, nodes: nodes };
}

function analyze(msg) {
  var p = replay(msg.moves || [], msg.fen), ms = dedupe(legal(p));
  var res = {
    board: boardString(p), turn: p.side === 1 ? 'w' : 'b', over: ms.length === 0,
    result: ms.length === 0 ? (p.side === 1 ? 'black' : 'white') : '',
    legal: ms.map(function (m) { return { n: notation(m), from: m.from + 1, to: m.to + 1, caps: m.caps.map(function (x) { return x + 1; }) }; })
  };
  if (msg.ms > 0 && ms.length) {
    var r = search(p, msg.depth > 0 ? msg.depth : 64, msg.ms);
    res.engine = notation(r.move); res.score = r.score; res.depth = r.depth; res.nodes = r.nodes;
  }
  return res;
}

if (typeof self !== 'undefined' && typeof importScripts === 'function') {
  onmessage = function (e) {
    var m = e.data;
    try { postMessage({ id: m.id, result: analyze(m) }); }
    catch (err) { postMessage({ id: m.id, result: { error: String(err.message || err) } }); }
  };
  postMessage({ type: 'ready' });
}
if (typeof module !== 'undefined') module.exports = { startPos: startPos, legal: legal, apply: apply, perft: perft, rc: rc, notation: notation, analyze: analyze, captures: captures, quiet: quiet };
