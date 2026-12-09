// The undo/redo stacks for the current session.
//
// Module-level state, like get-edit-session-store.js on the server: one editor, one
// history. Deliberately NOT on `state`, because `state` is what gets snapshotted —
// putting the history inside the thing being copied is how you snapshot your own
// snapshots.
//
// The model is past / present / future, where the PRESENT is `lastSnapshot`, not the
// live canvas. That distinction matters: the tracker only notices a change AFTER it has
// happened, so the state to push onto `past` is the one held here from before it — not
// what is on screen now. Getting this wrong makes undo restore the state you are already
// in and appear to do nothing.
//
// LIMIT is 20 as asked. `restoring` guards the tracker: rebuilding layers mutates the
// canvas, which would otherwise be recorded as a new user action and trap you in a loop.
const store = {
  past: [],
  future: [],
  lastSnapshot: null,
  // null, NOT '': the signature of an EMPTY canvas is the empty string, so seeding this
  // with '' made the opening state compare equal to itself and never get recorded — you
  // could undo back to one layer but never to a blank canvas.
  lastSignature: null,
  limit: 20,
  restoring: false
};

export function getHistoryStore() {
  return store;
}
