import $ from 'jquery';
(window as any).$ = $;
(window as any).jQuery = $;
($ as any).fn.watchers = function () { return this; };
($ as any).fn.powerTip = function () { return this; };

import { app as roundApp } from 'round/main';

const lid: any = ((window as any).lidraughts = (window as any).lidraughts || {});

// ---- Frisian engine worker (engine/worker.js) ------------------------------------------
class FrisianWorker {
  private worker: Worker | null = null;
  private ready: Promise<void>;
  private nextId = 0;
  private waiting: Record<number, (r: any) => void> = {};
  constructor(url: string) {
    this.ready = new Promise<void>(resolve => {
      this.worker = new Worker(url);
      this.worker.onmessage = (e: MessageEvent) => {
        const m = e.data;
        if (m.type === 'ready') { resolve(); return; }
        if (m.type === 'error') return;
        const cb = this.waiting[m.id];
        if (cb) { delete this.waiting[m.id]; cb(m.result); }
      };
    });
  }
  ask(moves: string[], ms: number, fen?: string | null, depth?: number, book?: boolean): Promise<any> {
    return this.ready.then(() => new Promise(resolve => {
      const id = ++this.nextId;
      this.waiting[id] = resolve;
      const msg: any = { id, moves, ms, book: !!book, depth: depth || 0 };
      if (fen) msg.fen = fen;
      this.worker!.postMessage(msg);
    }));
  }
}

// ---- Notation / FEN helpers (as in the analysis page) -------------------------------------------------
const START_FEN = 'W:W31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50:B1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20:H0:F1';
const pad2 = (n: number | string) => (String(n).length < 2 ? '0' + n : String(n));
const sanOf = (n: string) => {
  const cap = n.indexOf('x') >= 0, p = n.split(cap ? 'x' : '-');
  return cap ? p.join('x') : p[0] + '-' + p[p.length - 1];
};
function fenOf(board: string, turn: string, plies: number): string {
  const w: string[] = [], b: string[] = [];
  for (let i = 0; i < board.length; i++) {
    const c = board.charAt(i), n = String(i + 1);
    if (c === 'w') w.push(n); else if (c === 'W') w.push('K' + n);
    else if (c === 'b') b.push(n); else if (c === 'B') b.push('K' + n);
  }
  return (turn === 'w' ? 'W' : 'B') + ':W' + w.join(',') + ':B' + b.join(',') + ':H0:F' + (Math.floor(plies / 2) + 1);
}
function canonFen(text: string): string {
  const parts = text.replace(/\s+/g, '').split(':');
  const turn = parts[0].toUpperCase();
  const w: Array<[number, boolean]> = [], b: Array<[number, boolean]> = [];
  for (const part of parts.slice(1)) {
    const c = part.charAt(0).toUpperCase();
    if (c !== 'W' && c !== 'B') continue;
    for (const tok of part.slice(1).split(',').filter(Boolean)) {
      const king = tok.charAt(0).toUpperCase() === 'K', body = king ? tok.slice(1) : tok;
      const m = /^(\d+)(?:-(\d+))?$/.exec(body);
      if (!m) throw new Error('bad FEN');
      for (let q = +m[1]; q <= (m[2] ? +m[2] : +m[1]); q++) (c === 'W' ? w : b).push([q, king]);
    }
  }
  const side = (l: Array<[number, boolean]>) => l.sort((x, y) => x[0] - y[0]).map(e => (e[1] ? 'K' : '') + e[0]).join(',');
  return turn + ':W' + side(w) + ':B' + side(b) + ':H0:F1';
}
// Round's encoding of the destinations: "from to to to from to ..." as two digit squares.
function destsOf(legal: any[]): { dests: string, destsUci: string[], captLen: number } {
  const byFrom: Record<number, number[]> = {};
  let maxCaps = 0;
  for (const m of legal) {
    (byFrom[m.from] = byFrom[m.from] || []).push(m.to);
    maxCaps = Math.max(maxCaps, (m.caps || []).length);
  }
  const dests = Object.keys(byFrom).map(f => pad2(f) + Array.from(new Set(byFrom[+f])).map(pad2).join('')).join(' ');
  return { dests, destsUci: legal.filter(m => (m.caps || []).length > 0).map(m => pad2(m.from) + pad2(m.to)), captLen: maxCaps };
}
const colorOfTurn = (t: string): 'white' | 'black' => (t === 'w' ? 'white' : 'black');
const other = (c: 'white' | 'black'): 'white' | 'black' => (c === 'white' ? 'black' : 'white');

// ---- Variants: board, rules/engine worker and start position ---------------------------------------
interface Variant {
  id: '10' | '12'; label: string; boardKey: string; size: [number, number]; worker: string;
  startFen: string; book: boolean; analysis: boolean; note?: string;
}
const range = (a: number, b: number) => { const r: number[] = []; for (let i = a; i <= b; i++) r.push(i); return r.join(','); };
const VARIANTS: Record<string, Variant> = {
  '10': { id: '10', label: 'Frisian 10x10', boardKey: '100', size: [10, 10], worker: 'engine/worker.js', startFen: START_FEN, book: true, analysis: true },
  '12': { id: '12', label: 'Frisian 12x12', boardKey: '144', size: [12, 12], worker: 'engine12v2/worker.js',
    startFen: 'W:W' + range(43, 72) + ':B' + range(1, 30) + ':H0:F1', book: false, analysis: true }
};

// ---- Settings ---------------------------------------------------------------------------------------
interface Settings {
  variant: '10' | '12'; depth: number; seconds: number; color: 'white' | 'black' | 'random';
  clockMinutes: number; clockInc: number; book: boolean; randomBook: boolean;
}
const DEFAULTS: Settings = { variant: '10', depth: 10, seconds: 5, color: 'white', clockMinutes: 0, clockInc: 0, book: true, randomBook: false };
function loadSettings(): Settings {
  try { return Object.assign({}, DEFAULTS, JSON.parse(localStorage.getItem('play.settings') || '{}')); } catch (e) { return Object.assign({}, DEFAULTS); }
}
function saveSettings(s: Settings) { try { localStorage.setItem('play.settings', JSON.stringify(s)); } catch (e) { /* ignore */ } }

// ---- The game: a local stand-in for the Lidraughts round server ---------------------------------------------
const STATUS = {
  started: { id: 20, name: 'started' }, aborted: { id: 25, name: 'aborted' }, mate: { id: 30, name: 'mate' },
  resign: { id: 31, name: 'resign' }, stalemate: { id: 32, name: 'stalemate' }, draw: { id: 34, name: 'draw' },
  outoftime: { id: 35, name: 'outoftime' }
};
let bookLines: string[] | null = null;
async function randomBookFen(): Promise<string> {
  if (!bookLines) {
    const t = await fetch('book.txt').then(r => r.text());
    bookLines = t.split('\n').map(l => l.trim()).filter(Boolean);
  }
  return canonFen(bookLines[Math.floor(Math.random() * bookLines.length)]);
}

class LocalGame {
  v: Variant;
  rules: FrisianWorker;
  engine: FrisianWorker;
  id = Math.random().toString(36).slice(2, 10);
  playerId = Math.random().toString(36).slice(2, 6);
  startFen: string | null = null;     // null: the standard start
  plyBase = 0;
  moves: string[] = [];               // notation list from the start
  steps: any[] = [];
  pos: any = null;                    // engine's view of the current position
  color: 'white' | 'black' = 'white';
  status: any = STATUS.started;
  winner?: 'white' | 'black';
  clock: { white: number, black: number, last: number, running: boolean } | null = null;
  thinking = false;
  api: any = null;
  offeredDrawAtPly = -99;

  constructor(public s: Settings) {
    this.v = VARIANTS[s.variant] || VARIANTS['10'];
    this.rules = new FrisianWorker(this.v.worker);
    this.engine = new FrisianWorker(this.v.worker);
    this.color = s.color === 'random' ? (Math.random() < 0.5 ? 'white' : 'black') : s.color;
  }
  async init() {
    if (this.s.randomBook && this.v.book) {
      const fen = await randomBookFen();
      this.startFen = fen === START_FEN ? null : fen;
    }
    this.plyBase = this.startFen && this.startFen.charAt(0) === 'B' ? 1 : 0;
    this.pos = await this.rules.ask([], 0, this.startFen);
    this.steps = [{ ply: this.plyBase, fen: this.startFen || this.v.startFen, san: '', uci: '' }];
    if (this.s.clockMinutes > 0) this.clock = { white: this.s.clockMinutes * 60, black: this.s.clockMinutes * 60, last: 0, running: false };
  }
  get ply() { return this.plyBase + this.moves.length; }
  get turnColor() { return colorOfTurn(this.pos.turn); }
  playing() { return this.status.id === STATUS.started.id; }

  snapshot() {
    const d = destsOf(this.playing() && this.turnColor === this.color ? this.pos.legal : []);
    const speed = this.s.clockMinutes === 0 ? 'correspondence' : (this.s.clockMinutes + this.s.clockInc * 40 < 8 ? 'blitz' : (this.s.clockMinutes + this.s.clockInc * 40 < 25 ? 'rapid' : 'classical'));
    const data: any = {
      game: {
        id: this.id, status: this.status, player: this.turnColor, turns: this.ply, startedAtTurn: this.plyBase, source: 'friend',
        speed, perf: 'frisian', rated: false, winner: this.winner, initialFen: this.startFen || undefined,
        variant: { key: 'frisian', name: this.v.label, short: 'Frisian', gameType: 40, board: { key: this.v.boardKey, name: this.v.size[0] + 'x' + this.v.size[1], size: this.v.size } }
      },
      player: { id: this.playerId, color: this.color, name: 'You', version: 0, onGame: true, isGone: false, ai: null, user: undefined,
        offeringDraw: false, proposingTakeback: false },
      opponent: { color: other(this.color), name: 'Frisian engine', version: 0, onGame: true, isGone: false, ai: this.s.depth,
        offeringDraw: false, proposingTakeback: false },
      takebackable: true, moretimeable: false, userAnalysis: false,
      steps: this.steps.map(s => Object.assign({}, s)),
      possibleMoves: this.playing() && this.turnColor === this.color ? d.dests : undefined,
      captureLength: d.captLen || undefined,
      pref: {
        animationDuration: 250, blindfold: false, clockBar: true, clockSound: false, clockTenths: 1, confirmResign: true, coords: 1,
        coordSystem: 0, destination: true, enablePremove: true, highlight: true, is3d: false, keyboardMove: false, moveEvent: 2, replay: 2,
        draughtsResult: false, showCaptured: true, showKingMoves: true, submitMove: false, resizeHandle: 1, fullCapture: true
      },
      url: { socket: '', round: '/local/round' }
    };
    if (this.playing() && this.turnColor === this.color) data.destsUci = d.destsUci;
    if (this.clock) data.clock = { running: this.clock.running, initial: this.s.clockMinutes * 60, increment: this.s.clockInc,
      white: this.clock.white, black: this.clock.black, emerg: 30, moretime: 0 };
    return data;
  }

  private deliver(t: string, d: any) { if (this.api) this.api.socketReceive(t, d); }

  // clock bookkeeping for the move just made by `mover`
  private tick(mover: 'white' | 'black') {
    if (!this.clock) return undefined;
    const now = Date.now();
    if (this.clock.running) {
      this.clock[mover] = Math.max(0, this.clock[mover] - (now - this.clock.last) / 1000);
      this.clock[mover] += this.s.clockInc;
    } else if (this.ply >= 2) this.clock.running = true;
    this.clock.last = now;
    return { white: this.clock.white, black: this.clock.black, lag: 1 };
  }

  // Apply a move in notation `n` by the side to move; returns the ApiMove for the UI.
  private async applyMove(m: any, mover: 'white' | 'black') {
    this.moves.push(m.n);
    this.pos = await this.rules.ask(this.moves, 0, this.startFen);
    const fen = fenOf(this.pos.board, this.pos.turn, this.moves.length);
    const uci = pad2(m.from) + pad2(m.to);
    const clock = this.tick(mover);
    this.steps.push({ ply: this.ply, fen, san: sanOf(m.n), uci });
    const next = this.turnColor;
    let over = false;
    if (this.pos.over || !this.pos.legal || !this.pos.legal.length) {
      over = true;
      this.status = STATUS.mate; this.winner = mover;     // the side to move has no move left
      if (/draw/i.test(String(this.pos.result || '')) || this.pos.result === 'd' || this.pos.result === 'D') { this.status = STATUS.draw; this.winner = undefined; }
    }
    const d = destsOf(!over && next === this.color ? this.pos.legal : []);
    const o: any = { ply: this.ply, uci, san: sanOf(m.n), fen, dests: !over && next === this.color ? d.dests : undefined,
      destsUci: d.destsUci, captLen: d.captLen || undefined, clock, status: over ? this.status : undefined, winner: this.winner,
      check: false, threefold: false, wDraw: false, bDraw: false, isMove: true };
    this.deliver('move', o);
    if (over) this.finish();
  }

  private finish() {
    if (this.clock) this.clock.running = false;
    this.deliver('endData', { winner: this.winner, status: this.status, boosted: false,
      clock: this.clock ? { wc: Math.round(this.clock.white * 100), bc: Math.round(this.clock.black * 100) } : undefined });
  }
  private end(status: any, winner?: 'white' | 'black') {
    if (!this.playing()) return;
    this.status = status; this.winner = winner;
    this.finish();
  }

  async engineTurn() {
    if (!this.playing() || this.turnColor === this.color || this.thinking) return;
    this.thinking = true;
    const me = other(this.color);
    let ms = this.s.seconds * 1000;
    if (this.clock) ms = Math.max(300, Math.min(ms, (this.clock[me] * 1000) / 15));
    const r = await this.engine.ask(this.moves, ms, this.startFen, this.s.depth, this.s.book && this.v.book);
    this.thinking = false;
    if (!this.playing() || this.turnColor === this.color) return;   // game changed meanwhile (resign, takeback)
    if (!r || r.error || !r.engine) { this.end(STATUS.mate, this.color); return; }
    const m = this.pos.legal.find((x: any) => x.n === r.engine) || this.pos.legal[0];
    await this.applyMove(m, me);
  }

  // Messages from the round UI (what the Lidraughts socket would carry)
  send = (t: string, d?: any, _o?: any) => {
    if (t === 'move' && d && d.u) this.onUserMove(d.u);
    else if (t === 'resign') this.end(STATUS.resign, other(this.color));
    else if (t === 'abort') this.end(STATUS.aborted);
    else if (t === 'flag') this.onFlag(d);
    else if (t === 'draw-yes') this.onDrawOffer();
    else if (t === 'takeback-yes') this.onTakeback();
    else if (t === 'rematch-yes') this.onRematch();
    // moretime, berserk, rep, bye2, ... have no meaning against the computer
  };

  private async onUserMove(u: string) {
    if (!this.playing() || this.turnColor !== this.color || this.thinking) return;
    const from = parseInt(u.slice(0, 2), 10), to = parseInt(u.slice(2, 4), 10);
    const cand = this.pos.legal.filter((m: any) => m.from === from && m.to === to);
    if (!cand.length) { this.deliver('reload', undefined); return; }
    await this.applyMove(cand[0], this.color);
    this.engineTurn();
  }

  private onFlag(color: string) {
    if (!this.clock || !this.playing()) return;
    const left = this.clock[color as 'white' | 'black'] - (this.clock.running && this.turnColor === color ? (Date.now() - this.clock.last) / 1000 : 0);
    if (left <= 0.5) this.end(STATUS.outoftime, other(color as 'white' | 'black'));
  }

  private async onDrawOffer() {
    if (!this.playing()) return;
    this.offeredDrawAtPly = this.ply;
    // The engine accepts when it does not think it is better by more than a quarter of a man.
    const probe = await this.engine.ask(this.moves, 1000, this.startFen, 8, false);
    const sc = probe && !probe.error ? ((probe.turn === 'w' ? 1 : -1) * probe.score) / 100 : 0;   // white's view
    const engineView = this.color === 'white' ? -sc : sc;
    if (this.ply >= 30 && engineView <= 0.25) this.end(STATUS.draw);
    else this.deliver('drawOffer', undefined);
  }

  private async onTakeback() {
    if (!this.playing() || this.thinking || this.moves.length < 1) return;
    // go back to the last position where the user is to move
    const toMove = (n: number): 'white' | 'black' => ((this.plyBase + n) % 2 === 0 ? 'white' : 'black');
    do { this.moves.pop(); this.steps.pop(); } while (this.moves.length && toMove(this.moves.length) !== this.color);
    this.pos = await this.rules.ask(this.moves, 0, this.startFen);
    if (this.clock) this.clock.last = Date.now();
    this.deliver('reload', undefined);
    if (this.turnColor !== this.color) this.engineTurn();
  }

  private onRematch() {
    const s = Object.assign({}, this.s, { color: other(this.color) });
    try { sessionStorage.setItem('play.autostart', JSON.stringify(s)); } catch (e) { /* ignore */ }
    this.deliver('rematchTaken', 'next');
    setTimeout(() => location.reload(), 300);
  }
}

// Answer the round UI's "reload" request (takeback) from the local game.
let current: LocalGame | null = null;
const origAjax = ($ as any).ajax;
($ as any).ajax = function (a: any, b?: any) {
  const o = typeof a === 'string' ? Object.assign({}, b, { url: a }) : a;
  if (o && o.url === '/local/round' && current) {
    const dfd = ($ as any).Deferred();
    const data = current.snapshot();
    setTimeout(() => { if (o.success) o.success(data); dfd.resolve(data); }, 0);
    return dfd.promise();
  }
  return origAjax.apply(this, arguments);
};

// ---- Page ---------------------------------------------------------------------------------------------
function el<T extends HTMLElement>(sel: string): T { return document.querySelector(sel) as T; }

async function startGame(s: Settings) {
  saveSettings(s);
  const g = new LocalGame(s);
  current = g;
  (window as any).lidraughtsGame = g;
  await g.init();
  document.body.classList.add('playing');
  el('#setup').style.display = 'none';
  el('#round-main').style.display = '';
  const data = g.snapshot();
  const li = (window as any).lidraughts;
  li.socket.getVersion = () => 0;
  const element = el('.round__app');
  const api: any = roundApp({
    data, userId: undefined, socketSend: g.send, onChange: () => {}, element,
    crosstableEl: document.createElement('div'), i18n: (window as any).lidraughtsI18n, chat: undefined
  } as any);
  g.api = api;
  (window as any).lidraughtsRound = api;
  el('#game-info').innerHTML =
    '<div class="header"><span class="setup">' + g.v.label + ' · casual</span></div>' +
    '<div class="infos">Opponent: Frisian engine, search depth ' + s.depth + ' (up to ' + s.seconds + ' s per move)<br>' +
    (s.clockMinutes ? 'Clock: ' + s.clockMinutes + '+' + s.clockInc : 'No clock') +
    (g.startFen ? '<br>Opening: random book position' : '') + '</div>';
  setTimeout(() => g.engineTurn(), 700);
}

function buildSetup(s: Settings) {
  const box = el('#setup');
  const depths = [5, 8, 10, 12, 15, 20];
  const sel = (id: string, opts: Array<[string, string]>, cur: string) =>
    '<select id="' + id + '">' + opts.map(o => '<option value="' + o[0] + '"' + (o[0] === cur ? ' selected' : '') + '>' + o[1] + '</option>').join('') + '</select>';
  box.innerHTML =
    '<h2>Play with the computer</h2>' +
    '<div class="form3">' +
    '<div class="form-group"><label class="form-label">Game</label><div class="color-submits" id="variants">' +
    Object.keys(VARIANTS).map(k => '<button type="button" class="button' + (k === s.variant ? ' active' : '') + '" data-variant="' + k + '">' + VARIANTS[k].label + '</button>').join('') + '</div>' +
    '<p id="variant-note" style="margin:8px 0 0;opacity:.8"></p></div>' +
    '<div class="form-group"><label class="form-label">Strength (search depth)</label><div class="levels" id="levels">' +
    depths.map(d => '<button type="button" class="button' + (d === s.depth ? ' active' : '') + '" data-depth="' + d + '">' + d + '</button>').join('') + '</div></div>' +
    '<div class="form-group"><label class="form-label" for="seconds">Maximum thinking time per move</label>' +
    sel('seconds', [['2', '2 seconds'], ['5', '5 seconds'], ['10', '10 seconds'], ['30', '30 seconds']], String(s.seconds)) + '</div>' +
    '<div class="form-group"><label class="form-label" for="clock">Time control</label>' +
    sel('clock', [['0+0', 'Unlimited'], ['3+2', '3+2'], ['5+3', '5+3'], ['10+5', '10+5'], ['15+10', '15+10'], ['30+0', '30+0']], s.clockMinutes + '+' + s.clockInc) + '</div>' +
    '<div class="form-group"><label class="form-label">Play as</label><div class="color-submits" id="colors">' +
    (['white', 'random', 'black'] as const).map(c => '<button type="button" class="button' + (c === s.color ? ' active' : '') + '" data-color="' + c + '">' + c[0].toUpperCase() + c.slice(1) + '</button>').join('') + '</div></div>' +
    '<div class="form-group"><label><input type="checkbox" id="book"' + (s.book ? ' checked' : '') + '> Use the engine\'s opening book</label></div>' +
    '<div class="form-group"><label><input type="checkbox" id="randombook"' + (s.randomBook ? ' checked' : '') + '> Play from a random book position</label></div>' +
    '<div class="form-actions"><button id="start" type="button" class="button button-green">Play</button></div></div>';
  const cur = Object.assign({}, s);
  box.querySelectorAll('#levels button').forEach(b => (b as HTMLElement).onclick = () => {
    cur.depth = +(b as HTMLElement).dataset.depth!;
    box.querySelectorAll('#levels button').forEach(x => x.classList.toggle('active', x === b));
  });
  box.querySelectorAll('#colors button').forEach(b => (b as HTMLElement).onclick = () => {
    cur.color = (b as HTMLElement).dataset.color as any;
    box.querySelectorAll('#colors button').forEach(x => x.classList.toggle('active', x === b));
  });
  const syncVariant = () => {
    const v = VARIANTS[cur.variant];
    el('#variant-note').textContent = v.note || '';
    ['#book', '#randombook'].forEach(sel => { const lab = el(sel).closest('.form-group') as HTMLElement; lab.style.display = v.book ? '' : 'none'; });
  };
  box.querySelectorAll('#variants button').forEach(b => (b as HTMLElement).onclick = () => {
    cur.variant = (b as HTMLElement).dataset.variant as any;
    box.querySelectorAll('#variants button').forEach(x => x.classList.toggle('active', x === b));
    syncVariant();
  });
  syncVariant();
  (el('#start') as HTMLElement).onclick = () => {
    cur.seconds = +(el<HTMLSelectElement>('#seconds').value);
    const [m, i] = el<HTMLSelectElement>('#clock').value.split('+').map(Number);
    cur.clockMinutes = m; cur.clockInc = i;
    cur.book = el<HTMLInputElement>('#book').checked;
    cur.randomBook = el<HTMLInputElement>('#randombook').checked;
    startGame(cur);
  };
}

function boot() {
  let auto: Settings | null = null;
  try { const t = sessionStorage.getItem('play.autostart'); if (t) { auto = JSON.parse(t); sessionStorage.removeItem('play.autostart'); } } catch (e) { /* ignore */ }
  buildSetup(auto || loadSettings());
  el('#round-main').style.display = 'none';
  // "New opponent" and similar links in the round UI lead back to the setup screen
  document.addEventListener('click', e => {
    const a = (e.target as HTMLElement).closest('a[href^="/?hook_like"], a[href="/"]');
    if (a) { e.preventDefault(); location.reload(); }
    // "Analysis" opens the analysis board with this game
    const an = current && (e.target as HTMLElement).closest('a[href^="/' + current.id + '"]');
    if (an && current) {
      e.preventDefault();
      let pdn = '[GameType "40"]\n';
      if (current.startFen) pdn += '[FEN "' + current.startFen + '"]\n';
      pdn += '\n';
      current.moves.forEach((m, i) => { pdn += (i % 2 === (current!.plyBase ? 1 : 0) ? ((i + current!.plyBase) / 2 + 1 | 0) + '. ' : '') + m + ' '; });
      const url = '../analysis/' + (current.v.id === '12' ? '?variant=12' : '') + '#pdn=' + encodeURIComponent(pdn);
      // A blocked pop-up (common on mobile browsers) falls back to the same tab
      let w: Window | null = null;
      try { w = window.open(url, '_blank'); } catch (err) { w = null; }
      if (!w) location.href = url;
    }
  });
  if (auto) startGame(auto);
}
(window as any).lidraughtsPlay = { boot };
