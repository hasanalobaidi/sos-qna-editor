// v3.10.63 — keeps the protection-area note (refresh-infographic-safe-area-warning.js) up to
// date: after any typing or slider move in the infographic panel, and whenever the preview
// frame (re)loads — e.g. a template switch, a language switch or an archive reopen.
// The check runs a moment later so the template has laid out the new text first.
function installInfographicSafeAreaWatch() {
  if (typeof document === 'undefined' || window.QNA?.safeAreaWatchInstalled) return;
  window.QNA = window.QNA || {};
  window.QNA.safeAreaWatchInstalled = true;
  let timer = null;
  const later = (ms) => {
    clearTimeout(timer);
    timer = setTimeout(() => window.QNA?.refreshInfographicSafeAreaWarning?.(), ms);
  };
  document.addEventListener('input', event => {
    const t = event.target;
    if (t && t.closest && (t.closest('#weeklyBriefingInputsSection') || t.closest('#generalInfographicsSection'))) later(120);
  }, true);
  const frame = document.getElementById('previewFrame');
  if (frame) {
    frame.addEventListener('load', async () => {
      try { await frame.contentWindow?.QNA?.ready?.(); } catch (_) { /* fonts/images still loading */ }
      later(300);
    });
  } else {
    console.warn('[QNA] installInfographicSafeAreaWatch: #previewFrame missing');
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installInfographicSafeAreaWatch = installInfographicSafeAreaWatch;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', installInfographicSafeAreaWatch);
  else installInfographicSafeAreaWatch();
}
