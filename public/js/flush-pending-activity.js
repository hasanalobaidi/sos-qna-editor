// Sends everything that was raised before the editor was ready, in the order it happened.
//
// Called once, immediately after activityEnabled becomes true. The queue is drained
// before sending so a handler that logs something new cannot re-enter this and send the
// same event twice.
//
// The identity payload is attached by logActivity at SEND time, not at call time, so a
// queued event still carries the editor's name and email — which are themselves only
// known once startup has resolved the profile. Flushing late is what makes that work.
(function () {
  function flushPendingActivity(send) {
    if (typeof send !== 'function') return 0;
    const store = window.QNA && typeof window.QNA.getPendingActivityQueue === 'function'
      ? window.QNA.getPendingActivityQueue()
      : null;
    if (!store || !store.queue.length) return 0;

    const pending = store.queue.splice(0, store.queue.length);
    for (const item of pending) {
      try {
        send(item.action, item.data, item.opts);
      } catch (error) {
        // One bad event must not strand the rest of the queue.
        console.warn('could not flush activity:', item.action, error);
      }
    }
    return pending.length;
  }

  if (typeof window !== 'undefined') {
    window.QNA = window.QNA || {};
    window.QNA.flushPendingActivity = flushPendingActivity;
  }
})();
