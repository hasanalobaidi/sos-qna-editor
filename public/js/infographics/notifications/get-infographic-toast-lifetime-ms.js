// v3.11.03 — how long the «إنفوجرافيك جديد في الأرشيف» toast stays on screen before it hides
// itself. Hasan (2026-10-06): it "show and hide very quickly, let it stay like 30 minutes then
// hide, with the same close button" — it was 10 seconds. The × button still closes it at once.
function getInfographicToastLifetimeMs() {
  return 30 * 60 * 1000;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getInfographicToastLifetimeMs = getInfographicToastLifetimeMs;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = getInfographicToastLifetimeMs;
}
