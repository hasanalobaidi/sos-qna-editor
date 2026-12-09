// Holds activity events raised BEFORE the editor finished starting up.
//
// Why this exists: `activityEnabled` is false until the very end of the startup routine,
// but opening a post from the archive happens DURING startup — the pen icon in the
// archive navigates to /?editCloud=…, so loadArchivedPostIntoEditor runs about 150 lines
// before activity is switched on. logActivity's `if (!activityEnabled) return` then threw
// the event away without a trace, which is why "opened from archive" never reached
// Telegram while every later edit did.
//
// Dropping the event is the wrong response to "not ready yet". Holding it is.
//
// Capped, because anything unbounded that fills before a flush is a leak: if startup
// never completes there is no one to drain this.
(function () {
  const queue = [];
  const LIMIT = 50;

  function getPendingActivityQueue() {
    return { queue, limit: LIMIT };
  }

  if (typeof window !== 'undefined') {
    window.QNA = window.QNA || {};
    window.QNA.getPendingActivityQueue = getPendingActivityQueue;
  }
})();
