// Runs the engine off the main thread so the board stays responsive while it thinks.
// Messages in:  { id, moves: [notation...], ms, book }   (ms = 0: only legal moves)
// Messages out: { type: 'ready', geo } | { type: 'error', message } | { id, result }
importScripts('engine.js');

let analyzeBook = null;
let analyzeNoBook = null;
let geometry = null;

createEngine()
  .then((M) => {
    analyzeBook = M.cwrap('analyze', 'string', ['string', 'number']);
    analyzeNoBook = M.cwrap('analyze_nobook', 'string', ['string', 'number']);
    geometry = JSON.parse(M.cwrap('geometry', 'string', [])()).geo;
    postMessage({ type: 'ready', geo: geometry });
  })
  .catch((e) => postMessage({ type: 'error', message: String(e) }));

onmessage = (e) => {
  const { id, moves, ms, book } = e.data;
  if (!analyzeBook) {
    postMessage({ id, result: { error: 'engine not ready' } });
    return;
  }
  const run = book ? analyzeBook : analyzeNoBook;
  try {
    postMessage({ id, result: JSON.parse(run(moves.join(' '), ms)) });
  } catch (err) {
    postMessage({ id, result: { error: String(err) } });
  }
};
