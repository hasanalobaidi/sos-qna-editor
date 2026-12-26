import { getHistoryStore } from './get-history-store.js';
import { getSnapshotSignature } from './get-snapshot-signature.js';
import { restoreLayersSnapshot } from './restore-layers-snapshot.js';

// Steps back one action. Returns true if something was undone.
//
// The present goes onto `future` so redo has somewhere to go, then the top of `past`
// becomes the new present.
export async function undoLastAction() {
  const store = getHistoryStore();
  if (store.restoring || !store.past.length) return false;

  if (store.lastSnapshot) {
    store.future.push(store.lastSnapshot);
    if (store.future.length > store.limit) store.future.shift();
  }

  const snapshot = store.past.pop();
  await restoreLayersSnapshot(snapshot);
  // The tracker compares against this; leaving the pre-undo signature would make the
  // first edit after an undo look like no change at all.
  store.lastSnapshot = snapshot;
  store.lastSignature = getSnapshotSignature(snapshot);
  return true;
}
