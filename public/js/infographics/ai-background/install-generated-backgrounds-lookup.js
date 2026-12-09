// v3.10.70 — Wiring only: wraps window.getInfographicBackgrounds so the saved AI plates are listed
// after the built-in ones. The original list function is called unchanged; the dropdown and
// findInfographicBackground() then know the AI plates without being edited. Loads the saved
// list once on start. Load right after get-infographic-backgrounds.js and fetch-generated-backgrounds.js.
function installGeneratedBackgroundsLookup() {
  const original = window.getInfographicBackgrounds;
  if (typeof original !== 'function') { console.warn('[QNA] ai-background: getInfographicBackgrounds missing'); return; }
  if (original.qnaGeneratedWrapped) return;
  const wrapped = function getInfographicBackgroundsWithGenerated() {
    const base = original.apply(this, arguments) || [];
    const extra = (window.QNA && window.QNA.generatedInfographicBackgrounds) || [];
    const known = new Set(base.map((item) => item.id));
    return base.concat(extra.filter((item) => item && !known.has(item.id)));
  };
  wrapped.qnaGeneratedWrapped = true;
  window.getInfographicBackgrounds = wrapped;
  window.QNA = window.QNA || {};
  window.QNA.getInfographicBackgrounds = wrapped;
  if (typeof window.QNA.fetchGeneratedBackgrounds === 'function') {
    window.QNA.fetchGeneratedBackgrounds().catch((error) => console.warn('[QNA] ai-background list not loaded', error));
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installGeneratedBackgroundsLookup = installGeneratedBackgroundsLookup;
  installGeneratedBackgroundsLookup();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installGeneratedBackgroundsLookup;
