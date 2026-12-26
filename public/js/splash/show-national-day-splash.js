window.QNA = window.QNA || {};

// National Day splash (Hasan, 2026-12-01): Doha skyline, fireworks, QNA logo, «أنتم ذخر الوطن».
// mode 'open'   = when the editor opens (once per tab, 10–20 Dec);
// mode 'idle'   = after 5 minutes idle, instead of the magic QNA logos (10–20 Dec);
// mode 'button' = the sidebar «QND 2026» button (any day).
// The last two are called from install-magic-qna-cursor-trail.js. The splash stays on screen until the
// user moves the mouse / clicks / types / scrolls / touches, then fades out over 3 s (editor usable at once).
// Returns true when the splash is shown (or already on screen), false otherwise.
window.QNA.showNationalDaySplash = function showNationalDaySplash(mode) {
  const old = document.getElementById('qna-nd-splash');
  if (old && !old.classList.contains('qnd-end')) return true;
  let inIframe = true;
  try { inIframe = window.self !== window.top; } catch (_) {}
  let show = false;
  if (mode === 'button') {
    show = !inIframe;
  } else {
    let seen = false;
    try { seen = mode !== 'idle' && sessionStorage.getItem('qnaNationalDaySplashSeen') === '1'; } catch (_) {}
    // v3.14.165 — opening splash at most once every 2 hours in this browser (all tabs: archives open new tabs).
    if (mode === 'open' && !seen && window.QNA.wasNationalDaySplashShownRecently) seen = window.QNA.wasNationalDaySplashShownRecently(2 * 60 * 60 * 1000);
    show = window.QNA.shouldShowNationalDaySplash({
      nowMs: Date.now(), search: location.search, inIframe, webdriver: navigator.webdriver === true, alreadySeen: seen,
    });
  }
  if (!show || !document.body) return false;
  if (mode === 'open') { try { sessionStorage.setItem('qnaNationalDaySplashSeen', '1'); } catch (_) {} }
  try { localStorage.setItem('qnaNationalDaySplashShownAt', String(Date.now())); } catch (_) {} // v3.14.165: shared by all tabs
  if (old) old.remove(); // a splash still fading out is replaced by the new one

  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const { root, canvas } = window.QNA.buildNationalDaySplash();
  const stop = reduced ? () => {} : window.QNA.runSplashFireworks(canvas, 60); // fireworks repeat for 60 s, then the scene stays still
  const shownAt = Date.now();
  // ignore movement at first: page still loading (open/idle), or the hand that just clicked the button
  const graceMs = mode === 'button' ? 4000 : 1500;
  // a click (Hasan, 2026-12-01: «one click is enough») closes it at once — no waiting time for clicks
  const EVENTS = ['mousemove', 'keydown', 'wheel', 'scroll', 'touchstart', 'pointerdown'];
  let done = false;
  function onActivity(e) {
    const isClick = e && e.type === 'pointerdown';
    if (done || (!isClick && Date.now() - shownAt < graceMs)) return;
    done = true;
    EVENTS.forEach((ev) => window.removeEventListener(ev, onActivity, true));
    root.classList.add('qnd-end');
    if (isClick) { // the closing click must not press anything in the editor underneath
      root.classList.add('qnd-catch-click');
      setTimeout(() => root.classList.remove('qnd-catch-click'), 450);
    }
    setTimeout(() => { stop(); root.remove(); }, 3050);
  }
  EVENTS.forEach((ev) => window.addEventListener(ev, onActivity, { capture: true, passive: true }));
  return true;
};

if (document.body) window.QNA.showNationalDaySplash('open');
