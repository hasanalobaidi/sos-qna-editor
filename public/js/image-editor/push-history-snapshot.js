import { getHistoryStore } from './get-history-store.js';
import { captureLayersSnapshot } from './capture-layers-snapshot.js';
import { getSnapshotSignature } from './get-snapshot-signature.js';

// Records that the canvas changed, if it actually did. Returns true when an undo step
// was added.
//
// What goes onto `past` is the PREVIOUS state (`lastSnapshot`), not the current one. The
// tracker only sees a change after it has happened, so the current canvas becomes the new
// present and the state it replaced becomes the undo step.
//
// A new action clears the redo stack — the standard contract: undo three steps, draw
// something, and those three are gone, because a redo that no longer follows from what is
// on screen would be nonsense.
export function pushHistorySnapshot() {
  const store = getHistoryStore();
  if (store.restoring) return false;

  const current = captureLayersSnapshot();
  const signature = getSnapshotSignature(current);
  if (signature === store.lastSignature) return false;

  if (store.lastSnapshot) {
    store.past.push(store.lastSnapshot);
    // Oldest step drops off the bottom once 20 are held.
    if (store.past.length > store.limit) store.past.shift();
  }
  store.lastSnapshot = current;
  store.lastSignature = signature;
  store.future.length = 0;
  return true;
}
