// Runs the engine off the main thread so the board stays responsive while it thinks.
// Messages in:  { id, moves: [notation...], ms, book, fen?, depth? }   (ms = 0: only legal moves)
// Messages out: { type: 'ready', geo } | { type: 'error', message } | { id, result }
importScripts('engine.js');

let analyzeBook = null;
let analyzeNoBook = null;
let geometry = null;
let analyzeFen = null;
let setDepth = null;

createEngine()
  .then((M) => {
    analyzeBook = M.cwrap('analyze', 'string', ['string', 'number']);
    analyzeNoBook = M.cwrap('analyze_nobook', 'string', ['string', 'number']);
    analyzeFen = M.cwrap('analyze_fen', 'string', ['string', 'string', 'number']);
    setDepth = M.cwrap('set_depth', null, ['number']);
    geometry = JSON.parse(M.cwrap('geometry', 'string', [])()).geo;
    postMessage({ type: 'ready', geo: geometry });
  })
  .catch((e) => postMessage({ type: 'error', message: String(e) }));

onmessage = (e) => {
  const { id, moves, ms, book, fen, depth } = e.data;
  if (!analyzeBook) {
    postMessage({ id, result: { error: 'engine not ready' } });
    return;
  }
  try {
    setDepth(depth || 0); // 0 = no depth limit
    // fen (optional): Lidraughts-style start position; moves are then applied to it
    const text = fen
      ? analyzeFen(fen, moves.join(' '), ms)
      : (book ? analyzeBook : analyzeNoBook)(moves.join(' '), ms);
    postMessage({ id, result: JSON.parse(text) });
  } catch (err) {
    postMessage({ id, result: { error: String(err) } });
  }
};
