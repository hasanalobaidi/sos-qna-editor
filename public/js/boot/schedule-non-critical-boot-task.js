// Schedules non-critical startup work after initial paint/idle so critical UI controls and preview load first.
window.QNA = window.QNA || {};

window.QNA.scheduleNonCriticalBootTask = function scheduleNonCriticalBootTask(taskFn, timeoutMs) {
  if (typeof taskFn !== 'function') return;
  var waitMs = typeof timeoutMs === 'number' && timeoutMs > 0 ? timeoutMs : 1500;
  if (typeof window.requestIdleCallback === 'function') {
    window.requestIdleCallback(function () {
      try { taskFn(); } catch (err) { console.warn('[QNA] deferred boot task error:', err); }
    }, { timeout: waitMs });
    return;
  }
  window.setTimeout(function () {
    try { taskFn(); } catch (err) { console.warn('[QNA] deferred boot task error:', err); }
  }, 180);
};
