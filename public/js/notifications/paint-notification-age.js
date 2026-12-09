window.QNA = window.QNA || {};

// v3.11.07 — writes one toast age line: `justNow` in the first minute, then
// «<prefix> منذ ١٥ دقيقة». Returns false once the line is no longer on the page (toast closed),
// so the caller can stop its timer.
window.QNA.paintNotificationAge = function paintNotificationAge(el, sinceIso, prefix, justNow) {
  if (!el || !el.isConnected) return false;
  const ago = typeof window.QNA.formatArabicElapsedTime === 'function' ? window.QNA.formatArabicElapsedTime(sinceIso) : '';
  el.textContent = ago ? `${prefix} ${ago}` : justNow;
  return true;
};
