// Holds the field values of a post being reopened from the archive until the panel that
// displays them exists.
//
// Restoring cannot simply write the values into the store, because reopening a post SETS THE
// TEMPLATE first, and that fires an async meta fetch which rebuilds the panel and clears the
// store — the restore would be undone a moment after it happened, by a race that would look
// intermittent and be blamed on anything but this.
//
// So the values are HELD and the panel consumes them when it renders. That is the same shape as
// `get-pending-activity-queue.js`: "not ready yet" means hold, never discard (v2.71).
//
// One-shot on purpose. The values belong to the post being opened, not to the next post the
// editor starts, and a holder that kept them would refill a blank template with the last
// archived post's text.
const pending = { values: null };

export function getPendingGeneratedFields() {
  return pending;
}
