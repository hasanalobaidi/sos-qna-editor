// v3.14.54 — اتصال معاليه: fit the caller lines again once the real web fonts have loaded.
//
// Why: fitCallerLines (the width guard) runs as soon as a line is set. On a cold page load the
// DIN fonts may still be loading, so it measures the wider fallback font, decides the name does not
// fit and shrinks it (32.55px -> 30.55px). Nothing ran it again when the real font arrived, so about
// 1 in 10 fresh loads exported a smaller name (seen on Linux, also on v3.14.51).
//
// How: when the browser reports that fonts finished loading, call fitCallerLines again. It always
// starts from the full PSD size, so a second run only ever undoes a wrong shrink; it never makes a
// line smaller than a correct first run. fitCallerLines then re-aligns the baselines itself.
// Also called from ready() so an export always measures with the real fonts.
window.QNA = window.QNA || {};
window.QNA.refitExcellencyCallerLinesAfterFonts = function() {
  if (typeof window.QNA.fitCallerLines !== 'function') { console.warn('[QNA] refitExcellencyCallerLinesAfterFonts: fitCallerLines missing'); return; }
  const lines = ['t1', 't2', 't3'].map(function(id) { return document.getElementById(id); });
  if (!lines.some(function(el) { return el && el.textContent; })) return;
  window.QNA.fitCallerLines();
};
if (document.fonts && document.fonts.ready) document.fonts.ready.then(function() { window.QNA.refitExcellencyCallerLinesAfterFonts(); });
if (document.fonts && document.fonts.addEventListener) document.fonts.addEventListener('loadingdone', function() { window.QNA.refitExcellencyCallerLinesAfterFonts(); });
