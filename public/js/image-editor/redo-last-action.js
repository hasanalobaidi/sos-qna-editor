import { getHistoryStore } from './get-history-store.js';
import { getSnapshotSignature } from './get-snapshot-signature.js';
import { restoreLayersSnapshot } from './restore-layers-snapshot.js';

// Steps forward one undone action. Returns true if something was redone.
//
// Mirror image of undo: the present goes back onto `past`, so a redo can itself be undone.
export async function redoLastAction() {
  const store = getHistoryStore();
  if (store.restoring || !store.future.length) return false;

  if (store.lastSnapshot) {
    store.past.push(store.lastSnapshot);
    if (store.past.length > store.limit) store.past.shift();
  }

  const snapshot = store.future.pop();
  await restoreLayersSnapshot(snapshot);
  store.lastSnapshot = snapshot;
  store.lastSignature = getSnapshotSignature(snapshot);
  return true;
}
