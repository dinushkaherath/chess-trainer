/*
 * engine-worker.js — Web Worker wrapper for the Chess Trainer engine.
 * Original implementation, MIT License.
 *
 * Usage (from the page):
 *   var worker = new Worker('js/engine-worker.js');
 *   worker.postMessage({ id: 1, type: 'search', fen: fen,
 *                        options: { depth: 3, multiPv: 3, skill: 5 } });
 *   worker.onmessage = function (e) { ... e.data ... };
 *
 * Protocol:
 *   -> { id, type: 'ping' }
 *   <- { id, type: 'pong' }
 *   -> { id, type: 'search', fen, options }   // options as in engine.search
 *   <- { id, type: 'result', bestmove, lines, depth, nodes, timeMs,
 *        chosenIndex }
 *   <- { id, type: 'error', message }          // e.g. invalid FEN
 *
 * Note: search runs synchronously inside the worker, so a 'search' message
 * cannot be cancelled mid-flight; bound it with options.movetimeMs and
 * ignore stale ids on the page side if the position changes.
 */
'use strict';

if (typeof importScripts === 'function') {
  importScripts('chess.js', 'engine.js');

  self.onmessage = function (event) {
    var msg = event.data || {};
    var id = msg.id;
    try {
      if (msg.type === 'ping') {
        self.postMessage({ id: id, type: 'pong' });
      } else if (msg.type === 'search') {
        var result = self.ChessEngine.search(msg.fen, msg.options || {});
        self.postMessage({
          id: id,
          type: 'result',
          bestmove: result.bestmove,
          lines: result.lines,
          depth: result.depth,
          nodes: result.nodes,
          timeMs: result.timeMs,
          chosenIndex: result.chosenIndex
        });
      } else {
        self.postMessage({
          id: id,
          type: 'error',
          message: 'Unknown message type: ' + msg.type
        });
      }
    } catch (err) {
      self.postMessage({
        id: id,
        type: 'error',
        message: String(err && err.message ? err.message : err)
      });
    }
  };
}
