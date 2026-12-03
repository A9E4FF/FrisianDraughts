// Runs the Dameo engine (WebAssembly) off the page's main thread.
// Messages in: {id, type: 'analyze', board, side, ms, depth} or {id, type: 'apply', board, side, notation}
// Messages out: {id, result} where result is the engine's JSON string or the new board string.
importScripts('engine.js');

let enginePromise = createDameoEngine();

self.onmessage = async (ev) => {
  const msg = ev.data;
  const m = await enginePromise;
  try {
    if (msg.type === 'analyze') {
      const ptr = m.ccall('analyze', 'number', ['string', 'number', 'number', 'number'],
        [msg.board, msg.side, msg.ms, msg.depth || 64]);
      self.postMessage({ id: msg.id, result: m.UTF8ToString(ptr) });
    } else if (msg.type === 'apply') {
      const board = m.ccall('apply_move', 'string', ['string', 'number', 'string'],
        [msg.board, msg.side, msg.notation]);
      self.postMessage({ id: msg.id, result: board });
    } else {
      self.postMessage({ id: msg.id, error: 'unknown message' });
    }
  } catch (e) {
    self.postMessage({ id: msg.id, error: String(e) });
  }
};
