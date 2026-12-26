window.QNA = window.QNA || {};

// v3.11.07 — keeps a toast's age line current (paint-notification-age.js), refreshed every 20 s,
// counted from the server's time stamp of the event. Stops by itself when the toast is closed.
// Call it AFTER the toast is on the page. Returns the interval id.
window.QNA.startNotificationAgeTimer = function startNotificationAgeTimer(el, sinceIso, prefix, justNow) {
  if (!el || typeof window.QNA.paintNotificationAge !== 'function') {
    console.warn('[QNA] notification age line or painter missing');
    return null;
  }
  const at = sinceIso || new Date().toISOString();
  window.QNA.paintNotificationAge(el, at, prefix, justNow);
  const timer = setInterval(function () {
    if (!window.QNA.paintNotificationAge(el, at, prefix, justNow)) clearInterval(timer);
  }, 20000);
  return timer;
};
