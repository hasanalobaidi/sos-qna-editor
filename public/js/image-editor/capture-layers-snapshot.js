import { state } from './state.js';

// Takes a restorable copy of the current page's layers.
//
// SHALLOW clone per layer, minus the DOM references. That is deliberate rather than a
// JSON round-trip: `src` on an image layer is a base64 data URL that can run to megabytes,
// and JSON.stringify would write a fresh copy of it into every one of the 20 snapshots.
// A shallow copy keeps the SAME string reference — JavaScript strings are immutable and
// shared — so twenty snapshots of a 2 MB logo cost one 2 MB string, not forty.
//
// `el` and `textEl` are dropped because they are live DOM nodes: they are circular, they
// cannot be meaningfully "restored", and the rebuild creates fresh ones anyway.
export function captureLayersSnapshot() {
  return state.layers.map(layer => {
    const copy = {};
    for (const [key, value] of Object.entries(layer)) {
      if (key === 'el' || key === 'textEl') continue;
      copy[key] = value;
    }
    return copy;
  });
}
