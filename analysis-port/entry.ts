import $ from 'jquery';
(window as any).$ = $;
(window as any).jQuery = $;
// Plugins the analysis view calls (Lidraughts' jQuery extensions; no-ops here).
($ as any).fn.watchers = function () { return this; };
($ as any).fn.powerTip = function () { return this; };
($ as any).fn.typeahead = function () { return this; };

import { start } from 'analyse/main';

// ---- Second engine: the Frisian browser build (engines/frisian/worker.js) -------------------
// It takes a move list from the start position and a time limit, and returns one result.
// Moves in Lidraughts uci form ("3227", "193041") become Scan notation ("32-27", "19x30x41").
const FRISIAN_MS = 3000;
const panel = (() => {
  const el = document.createElement('div');
  el.id = 'frisian-panel';
  el.style.cssText = 'position:fixed;left:0;right:0;bottom:0;z-index:50;background:#2a2723;color:#eee;font:13px system-ui,sans-serif;padding:6px 12px;display:flex;gap:16px;align-items:center;';
  el.innerHTML = '<b>Frisian engine</b><span data-f="state">loading</span><span>depth <b data-f="depth">-</b></span><span>score <b data-f="score">-</b></span><span>best <b data-f="best">-</b></span><span>nodes <b data-f="nodes">-</b></span>';
  if (document.body) document.body.appendChild(el);
  else document.addEventListener('DOMContentLoaded', () => document.body.appendChild(el));
  return el;
})();
const setF = (k: string, v: string) => { const e = panel.querySelector('[data-f="' + k + '"]'); if (e) e.textContent = v; };

function toNotation(uci: string): string {
  const parts: string[] = [];
  for (let i = 0; i + 1 < uci.length; i += 2) parts.push(uci.substr(i, 2).replace(/^0/, ''));
  if (!parts.length) return '';
  return parts.length > 2 ? parts.join('x') : parts[0] + '-' + parts[parts.length - 1];
}

let frisianWorker: Worker | null = null;
let frisianReady = false;
let frisianBusy = false;
let frisianNext: string[] | null = null;
let frisianId = 0;
let frisianWaiting: Record<number, (r: any) => void> = {};
let frisianSide = 'W';

function frisianAsk(moves: string[], ms: number): Promise<any> {
  return new Promise(resolve => {
    const id = ++frisianId;
    frisianWaiting[id] = resolve;
    frisianWorker!.postMessage({ id, moves, ms, book: false });
  });
}

function frisianRun() {
  if (!frisianReady || frisianBusy || !frisianNext) return;
  const moves = frisianNext;
  frisianNext = null;
  frisianBusy = true;
  setF('state', 'analysing');
  frisianAsk(moves, FRISIAN_MS).then(r => {
    frisianBusy = false;
    if (r && !r.error) {
      const white = (r.turn === 'w') ? 1 : -1;
      setF('state', 'done');
      setF('depth', String(r.depth));
      setF('score', ((white * r.score) / 100 >= 0 ? '+' : '') + ((white * r.score) / 100).toFixed(2));
      setF('best', r.engine || '-');
      setF('nodes', Number(r.nodes).toLocaleString());
    } else {
      setF('state', 'error: ' + ((r && r.error) || 'no answer'));
    }
    frisianRun(); // run the latest request if one arrived while this search ran
  });
}

(window as any).lidraughts = (window as any).lidraughts || {};
(window as any).lidraughts.frisianAnalyse = (uciList: string[]) => {
  frisianNext = uciList.map(toNotation).filter(Boolean);
  frisianRun();
};

try {
  frisianWorker = new Worker('engines/frisian/worker.js');
  frisianWorker.onmessage = (e: MessageEvent) => {
    const m = e.data;
    if (m.type === 'ready') { frisianReady = true; setF('state', 'ready'); frisianRun(); return; }
    if (m.type === 'error') { setF('state', 'failed'); return; }
    const cb = frisianWaiting[m.id];
    if (cb) { delete frisianWaiting[m.id]; cb(m.result); }
  };
  frisianWorker.onerror = () => setF('state', 'failed');
} catch (e) {
  setF('state', 'unavailable');
}

(window as any).lidraughtsAnalyse = { start };
