import $ from 'jquery';
(window as any).$ = $;
(window as any).jQuery = $;
// Plugins the analysis view calls (Lidraughts' jQuery extensions; no-ops here).
($ as any).fn.watchers = function () { return this; };
($ as any).fn.powerTip = function () { return this; };
($ as any).fn.typeahead = function () { return this; };

import { start } from 'analyse/main';
import { piotr } from 'draughts';

// ---- Shared helpers: controller access, notation, per-engine evaluation store -----------------------
const lid: any = ((window as any).lidraughts = (window as any).lidraughts || {});
// Variant of this page: ?variant=12 selects Frisian 12x12 (72 squares, one engine: Scan on 72 squares); default is Frisian 10x10.
const IS12 = /[?&]variant=12(&|#|$)/.test(location.search);
const sqList = (a: number, b: number) => { const r: number[] = []; for (let i = a; i <= b; i++) r.push(i); return r.join(','); };
const CFG = IS12
  ? { n: 72, boardKey: '144', size: [12, 12], name: 'Frisian 12x12', worker: 'engines/frisian12/worker.js',
      startFen: 'W:W' + sqList(43, 72) + ':B' + sqList(1, 30) + ':H0:F1' }
  : { n: 50, boardKey: '100', size: [10, 10], name: 'Frisian', worker: 'engines/frisian-fen/worker.js',
      startFen: 'W:W' + sqList(31, 50) + ':B' + sqList(1, 20) + ':H0:F1' };
lid.cfg = CFG;
const getCtrl = (): any => lid.analyseCtrl;
// Notation of a tree node as the engines take it (a single capture is told from a move by its san).
function notationOfNode(n: { uci: string, san: string }): string {
  const parts: string[] = [];
  const uci = n.uci || '';
  for (let i = 0; i + 1 < uci.length; i += 2) parts.push(uci.substr(i, 2).replace(/^0/, ''));
  if (parts.length < 2) return '';
  return ((n.san || '').indexOf('x') >= 0 || parts.length > 2) ? parts.join('x') : parts[0] + '-' + parts[1];
}
// Scan takes moves as in Lidraughts' scanProtocol: a plain move or single capture as a-b, longer captures with all squares.
function scanMove(n: string): string {
  const p = n.split(/[-x]/);
  return p.length > 2 ? p.join('x') : p[0] + '-' + p[p.length - 1];
}
// Root of the game on the board: the standard start, or an imported FEN (then plyBase is 1 if Black moves first).
let rootFen: string | null = null;
let plyBase = 0;
function rootFenForEngine(): string | null { return rootFen; }
const keyOf = (moves: string[]) => (rootFen ? rootFen + '#' : '') + moves.join(' ');
interface Ev { cp: number; depth: number; best: string; fixed: boolean; }   // cp in men from White's view
const store: { scan: Record<string, Ev>, frisian: Record<string, Ev> } = { scan: {}, frisian: {} };
const clampMen = (v: number) => Math.max(-10, Math.min(10, v));
function putEv(engine: 'scan' | 'frisian', key: string, ev: Ev) {
  const old = store[engine][key];
  if (!old || ev.fixed || (!old.fixed && ev.depth >= old.depth)) store[engine][key] = ev;
}

// ---- Frisian engine worker wrapper (engines/frisian-fen/worker.js) ------------------------------
// It takes a move list from the start position and a time limit (ms; 0 = position and legal moves only).
class FrisianWorker {
  private worker: Worker | null = null;
  private ready: Promise<void>;
  private nextId = 0;
  private waiting: Record<number, (r: any) => void> = {};
  failed = false;
  onReady: () => void = () => {};
  constructor(url: string) {
    this.ready = new Promise<void>(resolve => {
      try {
        this.worker = new Worker(url);
        this.worker.onmessage = (e: MessageEvent) => {
          const m = e.data;
          if (m.type === 'ready') { resolve(); this.onReady(); return; }
          if (m.type === 'error') { this.failed = true; return; }
          const cb = this.waiting[m.id];
          if (cb) { delete this.waiting[m.id]; cb(m.result); }
        };
        this.worker.onerror = () => { this.failed = true; };
      } catch (e) { this.failed = true; }
    });
  }
  // fen: start position of the game (default: the page's current root; null: the standard start)
  ask(moves: string[], ms: number, fen?: string | null, depth?: number): Promise<any> {
    const f = fen === undefined ? rootFenForEngine() : fen;
    return this.ready.then(() => new Promise(resolve => {
      const id = ++this.nextId;
      this.waiting[id] = resolve;
      const msg: any = f ? { id, moves, ms, book: false, fen: f } : { id, moves, ms, book: false };
      if (depth) msg.depth = depth;
      this.worker!.postMessage(msg);
    }));
  }
}

// ---- Local stand-in for the Lidraughts server's analysis socket -----------------------------
// The UI asks the server for legal destinations ('anaDests') and for the node a move creates
// ('anaMove'). Here a second Frisian worker supplies the rules, so analysis works on a static page.
const sq2p: Record<string, string> = {};
for (const c in piotr) sq2p[String(parseInt((piotr as any)[c], 10))] = c;
const id2 = (sq: number) => String.fromCharCode(35 + sq - 1);
const pad = (n: string) => (n.length < 2 ? '0' + n : n);

function uciOf(n: string): string { return n.split(/[-x]/).map(pad).join(''); }
function sanOf(n: string): string {
  const cap = n.indexOf('x') >= 0, p = n.split(cap ? 'x' : '-');
  return cap ? p.join('x') : p[0] + '-' + p[p.length - 1];
}

function fenOf(board: string, turn: string, plies: number): string {
  const w: string[] = [], b: string[] = [];
  for (let i = 0; i < board.length; i++) {
    const c = board.charAt(i), n = String(i + 1);
    if (c === 'w') w.push(n); else if (c === 'W') w.push('K' + n);
    else if (c === 'b') b.push(n); else if (c === 'B') b.push('K' + n);
  }
  return (turn === 'w' ? 'W' : 'B') + ':W' + w.join(',') + ':B' + b.join(',') + ':H0:F' + (Math.floor(plies / 2) + 1);
}

function destsOf(legal: any[]): { dests: string, destsUci?: string[] } {
  const byFrom: Record<string, string[]> = {};
  let maxCaps = 0;
  for (const m of legal) {
    (byFrom[m.from] = byFrom[m.from] || []).push(sq2p[String(m.to)]);
    maxCaps = Math.max(maxCaps, (m.caps || []).length);
  }
  const tokens = Object.keys(byFrom).map(f => sq2p[f] + Array.from(new Set(byFrom[f])).join(''));
  const dests = (maxCaps > 0 ? '#' + maxCaps + (tokens.length ? ' ' : '') : '') + tokens.join(' ');
  return maxCaps > 0 ? { dests, destsUci: legal.map(m => uciOf(m.n)) } : { dests };
}

const rules = new FrisianWorker(CFG.worker);
const pathMoves: Record<string, string[]> = { '': [] };   // tree path -> notation list from the start
let receiver: ((type: string, data: any) => void) | null = null;
const queued: Array<[string, any]> = [];
const deliver = (type: string, data: any) => {
  if (receiver) receiver(type, data); else queued.push([type, data]);
};

const localServer = {
  setReceiver(r: (type: string, data: any) => void) { receiver = r; queued.splice(0).forEach(q => r(q[0], q[1])); },
  send(type: string, req: any) {
    if (type === 'anaDests') {
      const moves = pathMoves[req.path];
      if (!moves) { deliver('destsFailure', { path: req.path }); return; }
      rules.ask(moves, 0).then(pos => {
        if (!pos || pos.error) { deliver('destsFailure', { path: req.path }); return; }
        const d = destsOf(pos.over ? [] : pos.legal);
        deliver('dests', { dests: d.dests, destsUci: d.destsUci, path: req.path });
      });
    } else if (type === 'anaMove') {
      const moves = pathMoves[req.path];
      if (!moves) { deliver('stepFailure', {}); return; }
      rules.ask(moves, 0).then(pos => {
        if (!pos || pos.error || pos.over) { deliver('stepFailure', {}); return; }
        const orig = parseInt(req.orig, 10), dest = parseInt(req.dest, 10);
        const cand = pos.legal.filter((m: any) => m.from === orig && m.to === dest && (!req.uci || uciOf(m.n) === req.uci));
        if (!cand.length) { deliver('stepFailure', {}); return; }
        const m = cand[0], next = moves.concat(m.n);
        return rules.ask(next, 0).then(pos2 => {
          if (!pos2 || pos2.error) { deliver('stepFailure', {}); return; }
          const id = id2(orig) + id2(dest), d = destsOf(pos2.over ? [] : pos2.legal);
          pathMoves[req.path + id] = next;
          deliver('node', {
            node: {
              id, ply: plyBase + next.length, fen: fenOf(pos2.board, pos2.turn, next.length), uci: uciOf(m.n), san: sanOf(m.n),
              children: [], dests: d.dests, destsUci: d.destsUci
            },
            path: req.path
          });
        });
      });
    }
  }
};
(window as any).lidraughtsLocalServer = localServer;

// ---- Second engine panel: the Frisian engine next to Scan ---------------------------------------
const FRISIAN_MS = 3000;
const analysisWorker = new FrisianWorker(CFG.worker);
const panel = (() => {
  const el = document.createElement('div');
  el.id = 'frisian-ceval';
  el.className = 'ceval enabled';
  el.innerHTML = '<pearl data-f="score">?</pearl><div class="engine"><span class="name">' + (IS12 ? 'Scan 12x12 (72 squares)' : 'Frisian engine') + '</span><span class="info" data-f="info">loading</span></div>';
  const pv = document.createElement('div');
  pv.id = 'frisian-pv';
  pv.className = 'pv_box';
  pv.innerHTML = '<div class="pv"><span data-f="best"></span></div>';
  // Order: Scan panel, Scan line, Frisian panel, Frisian line. Re-placed after each Lidraughts re-render.
  const place = () => {
    const scanBox = document.querySelector('.analyse__tools .ceval:not(#frisian-ceval)');
    if (!scanBox) return;
    const nx = scanBox.nextElementSibling;
    const scanLine = nx && nx.classList.contains('pv_box') && nx.id !== 'frisian-pv' ? nx : null;
    const anchor = scanLine || scanBox;
    if (anchor.nextElementSibling !== el) anchor.insertAdjacentElement('afterend', el);
    if (el.nextElementSibling !== pv) el.insertAdjacentElement('afterend', pv);
  };
  const go = () => { place(); new MutationObserver(place).observe(document.body, { childList: true, subtree: true }); };
  if (document.body) go(); else document.addEventListener('DOMContentLoaded', go);
  return el;
})();
const setF = (k: string, v: string) => { const e = document.querySelector('#frisian-ceval [data-f="' + k + '"], #frisian-pv [data-f="' + k + '"]'); if (e) e.textContent = v; };
let lastInfo = { depth: '', nodes: '' };
const setInfo = (state: string) => setF('info', state === 'done' ? 'Depth ' + lastInfo.depth + ' · ' + lastInfo.nodes + ' nodes' : state);
void panel;

let frisianBusy = false;
let frisianNext: { moves: string[], path: string } | null = null;
let frisianCur: { key: string, path: string } | null = null;

function frisianRun() {
  if (frisianBusy || !frisianNext) return;
  const { moves, path } = frisianNext;
  frisianNext = null;
  frisianBusy = true;
  setInfo('analysing…');
  const key = keyOf(moves);
  analysisWorker.ask(moves, FRISIAN_MS).then(r => {
    frisianBusy = false;
    if (r && !r.error) {
      const men = ((r.turn === 'w' ? 1 : -1) * r.score) / 100;
      lastInfo = { depth: String(r.depth), nodes: Number(r.nodes).toLocaleString() };
      setF('score', (men > 0 ? '+' : '') + (Math.round(men * 10) / 10));
      setF('best', r.engine ? '1. ' + r.engine : '');
      setInfo('done');
      putEv('frisian', key, { cp: clampMen(men), depth: Number(r.depth), best: r.engine || '', fixed: false });
      frisianCur = { key, path };
      const c = getCtrl();
      if (c && c.path === path) c.setAutoShapes();
    } else {
      setInfo('error: ' + ((r && r.error) || 'no answer'));
    }
    frisianRun(); // run the latest request if one arrived while this search ran
  });
}

lid.frisianAnalyse = (nodes: Array<{ uci: string, san: string }>) => {
  const c = getCtrl();
  frisianNext = { moves: nodes.map(notationOfNode).filter(Boolean), path: c ? c.path : '' };
  frisianRun();
};
// One arrow per engine: autoShape.ts asks for the Frisian engine's best move on a path.
lid.frisianBest = (path: string): string | undefined => {
  const e = frisianCur && frisianCur.path === path ? store.frisian[frisianCur.key] : undefined;
  return e && e.best ? e.best : undefined;
};
analysisWorker.onReady = () => { setInfo('ready'); frisianRun(); };


// ---- Page data (also used when a PDN is imported) ---------------------------------------------------
const START_FEN = CFG.startFen;
lid.makeData = (treeParts: any[], turns: number) => ({
  game: { id: 'synthetic', status: { id: 20, name: 'started' }, player: (plyBase + turns) % 2 ? 'black' : 'white', turns, startedAtTurn: 0,
    source: 'import', speed: 'correspondence', initialFen: treeParts[0].fen,
    variant: { key: 'frisian', name: CFG.name, short: 'Frisian', gameType: '40', board: { key: CFG.boardKey, name: CFG.size[0] + 'x' + CFG.size[1], size: CFG.size } },
    perf: 'correspondence' },
  player: { color: 'white', user: null }, opponent: { color: 'black', user: null },
  orientation: 'white', takebackable: false, moretimeable: false, userAnalysis: true, puzzleEditor: false,
  treeParts, pref: { fullCapture: true, coordSystem: 0 }, url: { socket: '' }
});

// ---- FEN import: any Frisian position can be the root of the game ------------------------------------
interface ParsedFen { turn: 'W' | 'B'; white: Array<[number, boolean]>; black: Array<[number, boolean]>; }
function parseFen(text: string): ParsedFen {
  let t = text.trim();
  const tag = /\[\s*FEN\s+"([^"]*)"\s*\]/i.exec(t);
  if (tag) t = tag[1];
  const parts = t.replace(/\s+/g, '').split(':');
  const turn = (parts[0] || '').toUpperCase();
  if (turn !== 'W' && turn !== 'B') throw new Error('FEN must start with W: or B:');
  const out: ParsedFen = { turn, white: [], black: [] };
  const seen: Record<number, boolean> = {};
  for (const part of parts.slice(1)) {
    const c = part.charAt(0).toUpperCase();
    if (c !== 'W' && c !== 'B') continue;
    for (const tok of part.slice(1).split(',').filter(Boolean)) {
      const king = tok.charAt(0).toUpperCase() === 'K';
      const body = king ? tok.slice(1) : tok;
      const m = /^(\d+)(?:-(\d+))?$/.exec(body);
      if (!m) throw new Error('Bad square in FEN: ' + tok);
      const a = +m[1], b = m[2] ? +m[2] : a;
      for (let q = a; q <= b; q++) {
        if (q < 1 || q > 72 || seen[q]) throw new Error('Bad or repeated square in FEN: ' + q);
        seen[q] = true;
        (c === 'W' ? out.white : out.black).push([q, king]);
      }
    }
  }
  if (!out.white.length && !out.black.length) throw new Error('FEN has no pieces');
  return out;
}
function buildFen(f: ParsedFen): string {
  const side = (l: Array<[number, boolean]>) => l.slice().sort((x, y) => x[0] - y[0]).map(e => (e[1] ? 'K' : '') + e[0]).join(',');
  return f.turn + ':W' + side(f.white) + ':B' + side(f.black) + ':H0:F1';
}
function fenToScan(fen: string): string {
  const f = parseFen(fen), b: string[] = [];
  for (let i = 0; i < 50; i++) b.push('e'); // 10x10 only (Scan hub protocol)
  f.white.forEach(e => { b[e[0] - 1] = e[1] ? 'W' : 'w'; });
  f.black.forEach(e => { b[e[0] - 1] = e[1] ? 'B' : 'b'; });
  return f.turn + b.join('');
}
// Make `fenText` (or the standard start when empty) the root of the game; returns the root position from the engine.
async function setRoot(fenText: string | null): Promise<{ canon: string, pos: any }> {
  const prev = { rootFen, plyBase };
  const parsed = fenText && fenText.trim() ? parseFen(fenText) : null;
  if (parsed && parsed.white.concat(parsed.black).some(e => e[0] > CFG.n)) throw new Error('This position uses squares above ' + CFG.n + ' (a ' + (IS12 ? '10x10' : '12x12') + ' position)');
  const canon = parsed ? buildFen(parsed) : START_FEN;
  rootFen = canon === START_FEN ? null : canon;
  plyBase = parsed && parsed.turn === 'B' ? 1 : 0;
  const pos = await rules.ask([], 0);
  if (!pos || pos.error) {
    rootFen = prev.rootFen; plyBase = prev.plyBase;
    throw new Error('The engine rejected this position' + (pos && pos.error ? ' (' + pos.error + ')' : ''));
  }
  for (const k of Object.keys(pathMoves)) delete pathMoves[k];
  pathMoves[''] = [];
  return { canon, pos };
}
lid.importFen = async (text: string) => {
  const c = getCtrl();
  if (!c) return;
  if (!IS12 && fenMax(text) > 50) { location.href = '?variant=12#fen=' + encodeURIComponent(text); return; }
  const prev = { rootFen, plyBase };
  try {
    const { canon, pos } = await setRoot(text);
    const d = destsOf(pos.over ? [] : pos.legal);
    const root: any = { id: '', ply: plyBase, fen: canon, dests: d.dests };
    if (d.destsUci) root.destsUci = d.destsUci;
    c.reloadData(lid.makeData([root], 0), false);
    c.userJump(c.mainlinePathToPly(c.tree.lastPly()));
    c.startCeval();
    c.setAutoShapes();
    c.redraw();
  } catch (err) {
    rootFen = prev.rootFen; plyBase = prev.plyBase;
    console.log(err);
    c.redirecting = false;
    c.redraw();
    const box = document.getElementById('pg-status');
    if (box) box.textContent = 'FEN import failed: ' + ((err as any) && (err as any).message || err);
  }
};

// ---- PDN import: the page's own "Import PDN" button posts to /analysis/pdn; answer it locally --------
const RESULTS = /^(1-0|0-1|2-0|0-2|1-1|1\/2-1\/2|\*)$/;
function pdnMoves(pdn: string): { moves: string[], fen?: string } {
  const fenTag = /\[\s*FEN\s+"([^"]*)"\s*\]/i.exec(pdn);
  let text = pdn.replace(/\[[^\]]*\]/g, ' ').replace(/\{[^}]*\}/g, ' ').replace(/;[^\n]*/g, ' ');
  for (let i = 0; i < 8; i++) text = text.replace(/\([^()]*\)/g, ' ');   // variations are not imported
  text = text.replace(/\$\d+/g, ' ').replace(/\d+\.(\.\.)?/g, ' ');
  const moves = text.split(/\s+/).filter(t => /^\d+([-x]\d+)+$/.test(t) && !RESULTS.test(t))
    .filter(t => t.split(/[-x]/).every(q => +q >= 1 && +q <= 72));
  return { moves, fen: fenTag ? fenTag[1] : undefined };
}
function fenMax(text?: string): number {
  if (!text) return 0;
  try { const f = parseFen(text); return Math.max(0, ...f.white.concat(f.black).map(e => e[0])); } catch (e) { return 0; }
}
async function pdnToData(pdn: string): Promise<any> {
  const { moves: toks, fen } = pdnMoves(pdn);
  if (!toks.length) throw new Error('No moves found in the PDN');
  const high = toks.some(t => t.split(/[-x]/).some(q => +q > 50)) || fenMax(fen) > 50;
  if (high && !IS12) { location.href = '?variant=12#pdn=' + encodeURIComponent(pdn); throw new Error('This is a 12x12 game, opening the 12x12 board…'); }
  const moves: string[] = [];
  const prevRoot = { rootFen, plyBase };
  let canon = START_FEN, pos: any, path = '';
  try { ({ canon, pos } = await setRoot(fen || null)); } catch (e) { rootFen = prevRoot.rootFen; plyBase = prevRoot.plyBase; throw e; }
  const parts: any[] = [{ id: '', ply: plyBase, fen: canon }];
  for (const tok of toks) {
    if (!pos || pos.error || pos.over) break;
    const sq = tok.split(/[-x]/).map(Number), from = sq[0], to = sq[sq.length - 1];
    let cand = pos.legal.filter((m: any) => m.from === from && m.to === to);
    if (cand.length > 1 && sq.length > 2) {
      const sel = cand.filter((m: any) => sq.slice(1, -1).every(q => m.n.split(/[-x]/).map(Number).indexOf(q) >= 0));
      if (sel.length) cand = sel;
    }
    if (!cand.length) break;
    const m = cand[0];
    moves.push(m.n);
    pos = await rules.ask(moves, 0);
    const id = id2(from) + id2(to);
    path += id;
    pathMoves[path] = moves.slice();
    parts.push({ id, ply: plyBase + moves.length, fen: fenOf(pos.board, pos.turn, moves.length), uci: uciOf(m.n), san: sanOf(m.n) });
  }
  if (parts.length < 2) throw new Error('The first move of the PDN is not legal in the start position');
  const d = destsOf(pos && !pos.over ? pos.legal : []);
  parts[parts.length - 1].dests = d.dests;
  if (d.destsUci) parts[parts.length - 1].destsUci = d.destsUci;
  return lid.makeData(parts, parts.length - 1);
}
const origAjax = ($ as any).ajax;
($ as any).ajax = function (a: any, b?: any) {
  const o = typeof a === 'string' ? Object.assign({}, b, { url: a }) : a;
  if (o && o.url === '/analysis/pdn') {
    const dfd = ($ as any).Deferred();
    pdnToData(String(o.data && o.data.pdn || '')).then(data => {
      if (o.success) o.success(data);
      dfd.resolve(data);
    }, err => {
      console.log(err);
      if (o.error) o.error(err);
      dfd.reject(err);
      const box = document.getElementById('pg-status');
      if (box) box.textContent = 'PDN import failed: ' + (err && err.message || err);
    });
    return dfd.promise();
  }
  if (o && typeof o.url === 'string' && o.url.indexOf('/explorer') === 0 && lid.explorerAjax) return lid.explorerAjax(o);
  return origAjax.apply(this, arguments);
};

// ---- Fixed depth analysis and the two eval graphs --------------------------------------------------
const SCAN_START = 'Wbbbbbbbbbbbbbbbbbbbbeeeeeeeeeewwwwwwwwwwwwwwwwwwww';
const SCAN_INFO = /^info depth=(\d+) mean-depth=\S+ score=(\S+) nodes=(\d+) (?:time=\S+ )?(?:nps=\S+ )?pv="?([0-9\-xX\s]+)"?/;
class ScanFixed {
  private w: Worker;
  private cb: ((line: string) => void) | null = null;
  constructor(url: string) {
    this.w = new Worker(url);
    this.w.onmessage = (e: MessageEvent) => { if (this.cb) this.cb(String(e.data)); };
    ['hub', 'set-param name=tt-size value=22', 'set-param name=variant value=frisian', 'set-param name=bb-size value=3', 'init']
      .forEach(c => this.w.postMessage(c));
  }
  analyse(moves: string[], depth: number): Promise<Ev | null> {
    return new Promise(resolve => {
      let last: Ev | null = null;
      const timer = setTimeout(() => this.w.postMessage('stop'), 120000);
      this.cb = (line: string) => {
        if (line.indexOf('done') === 0) { clearTimeout(timer); this.cb = null; resolve(last); return; }
        const m = SCAN_INFO.exec(line);
        if (!m) return;
        const sc = parseFloat(m[2]) * ((plyBase + moves.length) % 2 ? -1 : 1);
        last = { cp: clampMen(sc), depth: parseInt(m[1], 10), best: m[4].trim().split(/\s+/)[0], fixed: true };
      };
      this.w.postMessage('pos pos=' + (rootFen ? fenToScan(rootFen) : SCAN_START) + (moves.length ? ' moves="' + moves.map(scanMove).join(' ') + '"' : ''));
      this.w.postMessage('level depth=' + depth);
      this.w.postMessage('go analyze');
    });
  }
  stop() { this.w.postMessage('stop'); }
}
// The Frisian engine takes a time limit only, so a depth is reached by searching longer until it reports that depth.
async function frisianToDepth(w: FrisianWorker, moves: string[], depth: number): Promise<Ev | null> {
  let ms = 250, r: any = null;
  if (IS12) {   // the 72-square engine takes a depth limit directly
    r = await w.ask(moves, 120000, undefined, depth);
    if (!r || r.error) return null;
    return { cp: clampMen(((r.turn === 'w' ? 1 : -1) * r.score) / 100), depth: Number(r.depth), best: r.engine || '', fixed: true };
  }
  for (;;) {
    r = await w.ask(moves, ms);
    if (!r || r.error) return null;
    if (r.depth >= depth || r.over || ms >= 32000) break;
    ms *= 2;
  }
  return { cp: clampMen(((r.turn === 'w' ? 1 : -1) * r.score) / 100), depth: Number(r.depth), best: r.engine || '', fixed: true };
}

let scanFixed: ScanFixed | null = null;
let fixedWorker: FrisianWorker | null = null;
let fdToken = 0;
const progress = { scan: [0, 0], frisian: [0, 0], depth: 0, running: false };
const statusEl = () => document.getElementById('pg-status');
function showStatus() {
  const el = statusEl();
  if (!el) return;
  el.textContent = IS12
    ? (progress.running || progress.frisian[1] ? 'Depth ' + progress.depth + ' · Scan 12x12 ' + progress.frisian[0] + '/' + progress.frisian[1] + (progress.running ? '' : ' · finished') : '')
    : progress.running || progress.scan[1]
    ? 'Depth ' + progress.depth + ' · Scan ' + progress.scan[0] + '/' + progress.scan[1] + ' · Frisian ' + progress.frisian[0] + '/' + progress.frisian[1] + (progress.running ? '' : ' · finished')
    : '';
}
lid.fixedDepth = async (path?: string) => {
  const c = getCtrl();
  if (!c) return;
  const inp = document.getElementById('pg-depth') as HTMLInputElement | null;
  const depth = Math.max(1, Math.min(40, parseInt(inp ? inp.value : '12', 10) || 12));
  const list: any[] = c.tree.getNodeList(path || '');
  let last = list[list.length - 1];
  while (last.children && last.children.length) { last = last.children[0]; list.push(last); }
  const first = path ? c.tree.getNodeList(path).length - 1 : 0;
  const jobs: string[][] = [];
  for (let i = first; i < list.length; i++) jobs.push(list.slice(1, i + 1).map(notationOfNode));
  const token = ++fdToken;
  if (scanFixed) scanFixed.stop();
  if (!IS12) scanFixed = scanFixed || new ScanFixed('vendor/scan/scan_frisian.wasm.js');
  fixedWorker = fixedWorker || new FrisianWorker(CFG.worker);
  progress.depth = depth; progress.running = true;
  progress.scan = [0, IS12 ? 0 : jobs.length]; progress.frisian = [0, jobs.length];
  showStatus();
  const run = async (engine: 'scan' | 'frisian') => {
    for (const moves of jobs) {
      if (token !== fdToken) return;
      const key = keyOf(moves);
      const have = store[engine][key];
      if (!(have && have.fixed && have.depth >= depth)) {
        const ev = engine === 'scan' ? await scanFixed!.analyse(moves, depth) : await frisianToDepth(fixedWorker!, moves, depth);
        if (token !== fdToken) return;
        if (ev) putEv(engine, key, ev);
      }
      progress[engine][0]++;
      showStatus();
      renderGraphs(true);
    }
  };
  await Promise.all([IS12 ? Promise.resolve() : run('scan'), run('frisian')]);
  if (token === fdToken) { progress.running = false; showStatus(); }
};
function stopFixed() { fdToken++; progress.running = false; if (scanFixed) scanFixed.stop(); showStatus(); }

const graphCss = document.createElement('style');
graphCss.textContent = `
#port-graphs { margin-top: 12px; font-size: 13px; }
#port-graphs .pg-head { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin-bottom: 6px; }
#port-graphs input { width: 56px; }
#port-graphs .pg-title { display: flex; justify-content: space-between; opacity: .8; margin: 6px 0 2px; }
#port-vgraphs { display: flex; gap: 8px; margin-top: 12px; }
#port-vgraphs > div { flex: 1; min-width: 0; }
#port-vgraphs .pg-title { font-size: 12px; opacity: .8; margin: 0 0 2px; justify-content: center; display: flex; }
#port-vgraphs svg { width: 100%; height: 560px; display: block; background: rgba(127,127,127,.12); border-radius: 4px; cursor: pointer; }
#port-graphs .pg-status { opacity: .8; }
`;
document.head.appendChild(graphCss);

const SVGNS = 'http://www.w3.org/2000/svg';
let graphSig = '';
function mainlineList(): any[] {
  const c = getCtrl();
  const out: any[] = [];
  if (!c) return out;
  let n = c.tree.root;
  out.push(n);
  while (n.children && n.children.length) { n = n.children[0]; out.push(n); }
  return out;
}
function liveScan(n: any): Ev | null {
  const ce = n.ceval;
  if (!ce) return null;
  const cp = ce.win !== undefined && ce.win !== null ? (ce.win > 0 ? 10 : -10) : (ce.cp !== undefined ? clampMen(ce.cp / 100) : null);
  if (cp === null) return null;
  return { cp, depth: ce.depth || 0, best: ce.pvs && ce.pvs[0] && ce.pvs[0].moves ? ce.pvs[0].moves[0] : '', fixed: false };
}
function drawGraph(svg: Element, pts: (Ev | null)[], cur: number, color: string) {
  // Vertical graph: the move number runs down, the eval runs left (Black up) to right (White up).
  const W = 110, H = 600, pad = 10, n = pts.length;
  const y = (i: number) => pad + (n > 1 ? i * (H - 2 * pad) / (n - 1) : 0);
  const x = (v: number) => W / 2 + Math.tanh(v / 3) * (W / 2 - 8);
  let html = '<line y1="0" y2="' + H + '" x1="' + W / 2 + '" x2="' + W / 2 + '" stroke="currentColor" stroke-opacity=".35"/>';
  let d = '', area = '';
  pts.forEach((p, i) => { if (p) { d += (d && pts[i - 1] ? 'L' : 'M') + x(p.cp).toFixed(1) + ' ' + y(i).toFixed(1); } });
  pts.forEach((p, i) => { if (p) area += (area ? 'L' : 'M') + x(p.cp).toFixed(1) + ' ' + y(i).toFixed(1); });
  if (area) html += '<path d="' + area + 'L' + W / 2 + ' ' + y(n - 1).toFixed(1) + 'L' + W / 2 + ' ' + y(0).toFixed(1) + 'Z" fill="' + color + '" fill-opacity=".12"/>';
  if (d) html += '<path d="' + d + '" fill="none" stroke="' + color + '" stroke-width="2"/>';
  pts.forEach((p, i) => {
    if (!p) return;
    html += '<circle cx="' + x(p.cp).toFixed(1) + '" cy="' + y(i).toFixed(1) + '" r="' + (p.fixed ? 3 : 2) + '" fill="' + color + '"><title>ply ' + i + ': ' + (p.cp > 0 ? '+' : '') + p.cp.toFixed(2) + ' at depth ' + p.depth + (p.best ? ', best ' + p.best : '') + '</title></circle>';
  });
  if (cur >= 0 && cur < n) html += '<line y1="' + y(cur).toFixed(1) + '" y2="' + y(cur).toFixed(1) + '" x1="0" x2="' + W + '" stroke="currentColor" stroke-opacity=".7" stroke-dasharray="3 3"/>';
  (svg as any).setAttribute('viewBox', '0 0 ' + W + ' ' + H);
  svg.innerHTML = html;
  (svg as any).__n = n;
}
function renderGraphs(force?: boolean) {
  const c = getCtrl();
  const host = document.getElementById('pg-scan');
  if (!c || !host) return;
  const list = mainlineList();
  const curIdx = Math.max(0, list.findIndex(n => n === c.node));
  const scan: (Ev | null)[] = [], fr: (Ev | null)[] = [];
  const keys: string[] = [];
  list.forEach((n, i) => {
    keys.push(keyOf(list.slice(1, i + 1).map(notationOfNode)));
    scan.push(store.scan[keys[i]] || liveScan(n));
    fr.push(store.frisian[keys[i]] || null);
  });
  const sig = [curIdx, scan.map(e => e ? e.cp + '/' + e.depth : '-').join(','), fr.map(e => e ? e.cp + '/' + e.depth : '-').join(',')].join('|');
  if (sig === graphSig && !force) return;
  graphSig = sig;
  drawGraph(host, scan, curIdx, '#2f6fbf');
  drawGraph(document.getElementById('pg-frisian')!, fr, curIdx, '#2f9f5f');
}
function ensureGraphPanel() {
  const under = document.querySelector('.analyse__underboard');
  const side = document.querySelector('.analyse__side');
  if (!under || !side || document.getElementById('port-graphs')) return;
  const box = document.createElement('div');
  box.id = 'port-graphs';
  box.innerHTML =
    '<div class="pg-head"><label>Fixed depth <input id="pg-depth" type="number" min="1" max="40" value="12"></label>' +
    '<button id="pg-run" class="button button-thin" type="button">Analyse mainline</button><button id="pg-stop" class="button button-thin" type="button">Stop</button>' +
    '<span id="pg-status" class="pg-status"></span></div><div id="pg-explorer" class="pg-status"></div>';
  under.appendChild(box);
  const v = document.createElement('div');
  v.id = 'port-vgraphs';
  v.innerHTML =
    '<div' + (IS12 ? ' style="display:none"' : '') + '><div class="pg-title">Scan</div><svg id="pg-scan" role="img" aria-label="Scan eval graph"></svg></div>' +
    '<div><div class="pg-title">' + (IS12 ? 'Scan 12x12' : 'Frisian') + '</div><svg id="pg-frisian" role="img" aria-label="Frisian engine eval graph"></svg></div>';
  side.appendChild(v);
  (document.getElementById('pg-run') as HTMLElement).onclick = () => lid.fixedDepth('');
  (document.getElementById('pg-stop') as HTMLElement).onclick = stopFixed;
  const click = (e: MouseEvent) => {
    const svg = e.currentTarget as SVGSVGElement, n = (svg as any).__n || 0, c = getCtrl();
    if (!c || n < 1) return;
    const r = svg.getBoundingClientRect();
    const i = Math.max(0, Math.min(n - 1, Math.round(((e.clientY - r.top) / r.height * 600 - 10) / (580 / Math.max(1, n - 1)))));
    c.jumpToIndex(i - 1);
    c.redraw();
  };
  (document.getElementById('pg-scan') as any).onclick = click;
  (document.getElementById('pg-frisian') as any).onclick = click;
  graphSig = '';
  showStatus();
  const ex = document.getElementById('pg-explorer'); if (ex) ex.textContent = bookInfo;
}
setInterval(() => { ensureGraphPanel(); renderGraphs(); }, 500);


// ---- Opening explorer: a local book built from the latest Daily Frisian Arena (fetched from lidraughts.org) ----
interface BookGame { id: string; white: { name: string, rating: number }; black: { name: string, rating: number }; winner?: string; year: string; moves: string[]; }
interface BookMove { uci: string; san: string; white: number; draws: number; black: number; rating: number; n: number; }
const bookWorker = new FrisianWorker(CFG.worker);
const book: Record<string, { moves: Record<string, BookMove>, games: BookGame[] }> = {};
const bookGames: Record<string, BookGame> = {};
let bookPromise: Promise<void> | null = null;
let bookInfo = '';
const fenKey = (f: string) => f.replace(/:H\d+/, '').replace(/:F\d+/, '');
async function loadBook(): Promise<void> {
  const info = (t: string) => { bookInfo = t; const el = document.getElementById('pg-explorer'); if (el) el.textContent = t; };
  info('Explorer: loading the latest Daily Frisian Arena from lidraughts.org…');
  const list = await fetch('https://lidraughts.org/api/tournament', { headers: { Accept: 'application/json' } }).then(r => r.json());
  const arenas = ((list.finished || []) as any[]).concat(list.started || []).filter(t => /daily frisian arena/i.test(t.fullName || ''))
    .sort((a, b) => b.startsAt - a.startsAt);
  if (!arenas.length) throw new Error('no Daily Frisian Arena found');
  const arena = arenas[0];
  const text = await fetch('https://lidraughts.org/api/tournament/' + arena.id + '/games?moves=true&clocks=false&evals=false&opening=false',
    { headers: { Accept: 'application/x-ndjson' } }).then(r => r.text());
  const games: BookGame[] = text.split('\n').filter(l => l.trim()).map(l => JSON.parse(l)).filter(g => g.moves).map(g => ({
    id: g.id, winner: g.winner, year: String(new Date(g.createdAt).getFullYear()), moves: String(g.moves).trim().split(/\s+/),
    white: { name: (g.players.white.user || {}).name || 'Anonymous', rating: g.players.white.rating || 0 },
    black: { name: (g.players.black.user || {}).name || 'Anonymous', rating: g.players.black.rating || 0 }
  }));
  let done = 0;
  for (const g of games) {
    bookGames[g.id] = g;
    const played: string[] = [];
    let pos = await bookWorker.ask([], 0, null);
    for (const tok of g.moves) {
      if (!pos || pos.error || pos.over) break;
      const sq = tok.split(/[-x]/).map(Number), from = sq[0], to = sq[sq.length - 1];
      let cand = pos.legal.filter((m: any) => m.from === from && m.to === to);
      if (cand.length > 1 && sq.length > 2) {
        const sel = cand.filter((m: any) => sq.slice(1, -1).every(q => m.n.split(/[-x]/).map(Number).indexOf(q) >= 0));
        if (sel.length) cand = sel;
      }
      if (!cand.length) break;
      const m = cand[0], key = fenKey(fenOf(pos.board, pos.turn, played.length));
      const entry = book[key] = book[key] || { moves: {}, games: [] };
      const uci = uciOf(m.n);
      const bm = entry.moves[uci] = entry.moves[uci] || { uci, san: sanOf(m.n), white: 0, draws: 0, black: 0, rating: 0, n: 0 };
      if (g.winner === 'white') bm.white++; else if (g.winner === 'black') bm.black++; else bm.draws++;
      bm.rating += (g.white.rating + g.black.rating) / 2; bm.n++;
      if (entry.games.indexOf(g) < 0) entry.games.push(g);
      played.push(m.n);
      pos = await bookWorker.ask(played, 0, null);
    }
    info('Explorer: indexing ' + (++done) + '/' + games.length + ' games…');
  }
  info('Explorer data: ' + arena.fullName + ', ' + new Date(arena.startsAt).toISOString().slice(0, 10) + ', ' + games.length + ' games');
}
// ---- Opening book: static shards of standard-start games of top players (book/shards, keyed by move path) ----
// Node: { c: { combo: [n,w,d,b] }, k: { move: { combo: [n,w,d,b] } } }, combo = "<rating band>|<speed>|<timeout><provisional>".
// Filters (rating, speed, timeouts, provisional ratings) sum the matching combos; one player's games live in book/players/<name>/.
type Combos = Record<string, number[]>;
interface BookNode { c: Combos; k: Record<string, Combos>; }
lid.explorerPlayers = ['BK', 'Folkert-Groenveld', 'JelleWiersma', 'Karimov', 'T3rm1n4t0r', 'WillemSchaap', 'Wolfgang', 'mazovia', 'siebewalinga'];
const shardCache: Record<string, Promise<Record<string, BookNode>>> = {};
const shardName = (path: string[]) => path.length ? path.slice(0, 4).join('_') : '_root';
const BOOK_DEPTH = 30;
function loadShard(dir: string, name: string): Promise<Record<string, BookNode>> {
  const url = 'book/' + dir + '/' + name + '.json';
  return shardCache[url] || (shardCache[url] = fetch(url).then(r => r.ok ? r.json() : {}).catch(() => ({})));
}
async function bookNode(dir: string, path: string[]): Promise<BookNode | null> {
  const sh = await loadShard(dir, shardName(path));
  return sh[path.length ? path.join(' ') : '_root'] || sh[path.length ? path.join(' ') : ''] || null;
}
interface BookFilter { ratings: number[]; speeds: string[]; years: number[]; player: string; noTimeouts: boolean; noProvisional: boolean; plain: boolean; }
const RATING_STARTS = [0, 1400, 1600, 1800, 2000, 2200];
const ALL_YEARS = 8;   // 2019 to 2026
const ALL_SPEEDS = ['bullet', 'blitz', 'rapid', 'classical', 'corr'];
function filterOf(data: any): BookFilter {
  const arr = (v: any) => (Array.isArray(v) ? v : v === undefined || v === '' ? [] : [v]);
  const ratings = arr(data && data['ratings[]']).map(Number), speeds = arr(data && data['speeds[]']).map(String);
  const player = String(data && data.player || '');
  const noTimeouts = String(data && data.noTimeouts) === '1', noProvisional = String(data && data.noProvisional) === '1';
  const years = arr(data && data['years[]']).map(Number);
  const plain = !player && !noTimeouts && !noProvisional && ratings.length >= RATING_STARTS.length && speeds.length >= ALL_SPEEDS.length && years.length >= ALL_YEARS;
  return { ratings, speeds, years, player, noTimeouts, noProvisional, plain };
}
function comboOk(combo: string, f: BookFilter): boolean {
  const p = combo.split('|'), band = p[0], speed = p[1], flags = p[2] || '00';
  if (p[3] && f.years.length < ALL_YEARS && f.years.indexOf(+p[3]) < 0) return false;
  if (f.noTimeouts && flags.charAt(0) === '1') return false;
  if (f.noProvisional && flags.charAt(1) === '1') return false;
  if (speed === 'other' ? f.speeds.length < ALL_SPEEDS.length : f.speeds.indexOf(speed) < 0) return false;
  if (band === 'na') return f.ratings.length >= RATING_STARTS.length;
  const b = +band;
  let bucket = 0;
  for (let i = 0; i < RATING_STARTS.length; i++) if (b >= RATING_STARTS[i]) bucket = i;
  return f.ratings.indexOf(RATING_STARTS[bucket]) >= 0;
}
function sumCombos(c: Combos | undefined, f: BookFilter): number[] {
  const t = [0, 0, 0, 0];
  if (c) for (const k of Object.keys(c)) if (comboOk(k, f)) { for (let i = 0; i < 4; i++) t[i] += c[k][i]; }
  return t;
}
function bookInfoText(f: BookFilter, n: number): string {
  return 'Explorer: ' + (f.player ? 'games of ' + f.player : 'games of top Frisian players') + (f.plain ? '' : ' (filtered)') + ', ' + n.toLocaleString() + ' game' + (n === 1 ? '' : 's') + ' here (book up to ' + BOOK_DEPTH + ' plies)';
}
// Moves played after this line (standard start only) with the results of the matching games; null = outside the book.
async function bookMoves(path: string[], f: BookFilter): Promise<{ moves: any[], total: number } | null> {
  if (rootFen || path.length > BOOK_DEPTH) return null;
  const node = await bookNode(f.player ? 'players/' + f.player : 'shards', path);
  if (!node) return null;
  const total = sumCombos(node.c, f)[0];
  const list = Object.keys(node.k || {}).map(tok => ({ tok, r: sumCombos(node.k[tok], f) })).filter(e => e.r[0] > 0).sort((a, b) => b.r[0] - a.r[0]).slice(0, 12);
  if (!list.length) return { moves: [], total };
  const pos = await rules.ask(path, 0);
  if (!pos || pos.error || pos.over) return null;
  const out: any[] = [];
  for (const e of list) {
    const sq = e.tok.split(/[-x]/).map(Number);
    if (sq.length < 2 || sq.some(isNaN)) continue;   // result tokens such as 0-2 are not moves
    const cand = pos.legal.filter((m: any) => m.from === sq[0] && m.to === sq[sq.length - 1]);
    const m = cand.filter((x: any) => x.n === e.tok)[0] || cand[0];
    if (!m) continue;
    out.push({ uci: uciOf(m.n), san: sanOf(m.n), white: e.r[1], draws: e.r[2], black: e.r[3], averageRating: 0 });
  }
  return { moves: out, total };
}
function arenaAnswer(o: any, dfd: any) {
  bookPromise = bookPromise || loadBook();
  bookPromise.then(() => {
    const fen = String(o.data && o.data.fen || '');
    const e = book[fenKey(fen)];
    const moves = e ? Object.keys(e.moves).map(k => e.moves[k]).sort((a, b) => (b.n - a.n)).map(m => ({
      uci: m.uci, san: m.san, white: m.white, draws: m.draws, black: m.black, averageRating: Math.round(m.rating / m.n) })) : [];
    const topGames = e ? e.games.slice(0, 4).map(g => ({ id: g.id, white: g.white, black: g.black, winner: g.winner, year: g.year })) : [];
    dfd.resolve({ moves, topGames, recentGames: [] });
  }, err => { bookPromise = null; console.log('explorer failed', err); dfd.reject(err); });
}
lid.explorerAjax = (o: any) => {
  const dfd = ($ as any).Deferred();
  if (IS12) { bookInfo = 'Explorer: no opening data for 12x12'; const el = document.getElementById('pg-explorer'); if (el) el.textContent = bookInfo; dfd.resolve({ moves: [], topGames: [], recentGames: [] }); return dfd.promise(); }
  const c = getCtrl();
  const fen = String(o.data && o.data.fen || '');
  // The line on the board must be the one the request is about
  const path: string[] | null = c && c.nodeList && c.node && fenKey(c.node.fen) === fenKey(fen) ? c.nodeList.slice(1).map(notationOfNode) : null;
  const setInfo = (t: string) => { bookInfo = t; const el = document.getElementById('pg-explorer'); if (el) el.textContent = t; };
  const f = filterOf(o.data);
  (path && path.every(Boolean) ? bookMoves(path, f) : Promise.resolve(null)).then(res => {
    if (res) { setInfo(bookInfoText(f, res.total)); dfd.resolve({ moves: res.moves, topGames: [], recentGames: [] }); }
    else if (f.plain) arenaAnswer(o, dfd);
    else { setInfo(bookInfoText(f, 0)); dfd.resolve({ moves: [], topGames: [], recentGames: [] }); }
  }, () => (f.plain ? arenaAnswer(o, dfd) : dfd.resolve({ moves: [], topGames: [], recentGames: [] })));
  return dfd.promise();
};
// Clicking a game in the explorer loads it into the board instead of opening lidraughts.org.
lid.explorerOpenGame = (id: string) => {
  const g = bookGames[id], c = getCtrl();
  if (!g || !c) return;
  let pdn = '';
  g.moves.forEach((m, i) => { pdn += (i % 2 ? '' : (i / 2 + 1) + '. ') + m + ' '; });
  c.changePdn(pdn);
};

(window as any).lidraughtsAnalyse = { start };
