// v3.11.31 — Wiring only: wraps window.findInfographicBackground so the colour plates ('color-…') are
// found by id or url (apply, archive reopen, editable copy). They are NOT added to the backgrounds
// dropdown (the swatches choose them). Everything else goes to the original, unchanged.
function installInfographicBackgroundColorsLookup() {
  const original = window.findInfographicBackground;
  if (typeof original !== 'function') { console.warn('[QNA] background colours: findInfographicBackground missing'); return; }
  if (original.qnaColorsWrapped) return;
  const wrapped = function findInfographicBackgroundWithColors(idOrUrl) {
    if (idOrUrl && String(idOrUrl).startsWith('color-') || String(idOrUrl || '').startsWith('data:image/svg+xml')) {
      const colors = window.QNA.getInfographicBackgroundColors();
      const match = colors.find((c) => c.id !== 'clean' && (c.id === idOrUrl || c.url === idOrUrl));
      if (match) return match;
    }
    return original.apply(this, arguments);
  };
  wrapped.qnaColorsWrapped = true;
  window.findInfographicBackground = wrapped;
  window.QNA = window.QNA || {};
  window.QNA.findInfographicBackground = wrapped;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installInfographicBackgroundColorsLookup = installInfographicBackgroundColorsLookup;
  installInfographicBackgroundColorsLookup();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installInfographicBackgroundColorsLookup;
