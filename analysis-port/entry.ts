import $ from 'jquery';
(window as any).$ = $;
(window as any).jQuery = $;
// Plugins the analysis view calls (Lidraughts' jQuery extensions; no-ops here).
($ as any).fn.watchers = function () { return this; };
($ as any).fn.powerTip = function () { return this; };
($ as any).fn.typeahead = function () { return this; };

import { start } from 'analyse/main';
import { piotr } from 'draughts';

// ---- Frisian engine worker wrapper (engines/frisian/worker.js) ------------------------------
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
  ask(moves: string[], ms: number): Promise<any> {
    return this.ready.then(() => new Promise(resolve => {
      const id = ++this.nextId;
      this.waiting[id] = resolve;
      this.worker!.postMessage({ id, moves, ms, book: false });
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
  return p[0] + (cap ? 'x' : '-') + p[p.length - 1];
}

function fenOf(board: string, turn: string, plies: number): string {
  const w: string[] = [], b: string[] = [];
  for (let i = 0; i < 50; i++) {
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

const rules = new FrisianWorker('engines/frisian/worker.js');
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
              id, ply: next.length, fen: fenOf(pos2.board, pos2.turn, next.length), uci: uciOf(m.n), san: sanOf(m.n),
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
const analysisWorker = new FrisianWorker('engines/frisian/worker.js');
const panel = (() => {
  const el = document.createElement('div');
  el.id = 'frisian-ceval';
  el.className = 'ceval enabled';
  el.innerHTML = '<pearl data-f="score">?</pearl><div class="engine"><span class="name">Frisian engine</span><span class="info" data-f="info">loading</span></div>';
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
let frisianNext: string[] | null = null;

function frisianRun() {
  if (frisianBusy || !frisianNext) return;
  const moves = frisianNext;
  frisianNext = null;
  frisianBusy = true;
  setInfo('analysing…');
  analysisWorker.ask(moves, FRISIAN_MS).then(r => {
    frisianBusy = false;
    if (r && !r.error) {
      const men = ((r.turn === 'w' ? 1 : -1) * r.score) / 100;
      lastInfo = { depth: String(r.depth), nodes: Number(r.nodes).toLocaleString() };
      setF('score', (men > 0 ? '+' : '') + (Math.round(men * 10) / 10));
      setF('best', r.engine ? '1. ' + r.engine : '');
      setInfo('done');
    } else {
      setInfo('error: ' + ((r && r.error) || 'no answer'));
    }
    frisianRun(); // run the latest request if one arrived while this search ran
  });
}

(window as any).lidraughts = (window as any).lidraughts || {};
// Called by the (patched) controller whenever the engines start on a node; uci list from the root.
(window as any).lidraughts.frisianAnalyse = (nodes: Array<{ uci: string, san: string }>) => {
  frisianNext = nodes.map(n => {
    const parts: string[] = [];
    for (let i = 0; i + 1 < n.uci.length; i += 2) parts.push(n.uci.substr(i, 2).replace(/^0/, ''));
    if (parts.length < 2) return '';
    // A single capture has the same uci as a plain move; the san tells them apart (as in Lidraughts' scanProtocol).
    return (n.san.indexOf('x') >= 0 || parts.length > 2) ? parts.join('x') : parts[0] + '-' + parts[1];
  }).filter(Boolean);
  frisianRun();
};
analysisWorker.onReady = () => { setInfo('ready'); frisianRun(); };

(window as any).lidraughtsAnalyse = { start };
