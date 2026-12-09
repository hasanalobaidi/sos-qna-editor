// v3.11.66 — Hasan (2026-10-20): do not accept more header logos than fit the infographic width (with the protection
// margins) — show a warning instead. Wiring only: wraps window.QNA.writeInfographicBuilderExtraLogos (original
// unchanged). A change that adds / widens logos and no longer fits is undone (previous list written back, rows redrawn)
// and the warning shows. Removing logos is always allowed; opening a saved infographic never passes through here.
function installBuilderLogoWidthGuard() {
  window.QNA = window.QNA || {};
  const original = window.QNA.writeInfographicBuilderExtraLogos;
  if (typeof original !== 'function') { console.warn('[QNA] logo width guard: writer missing'); return; }
  if (original.qnaWidthGuard) return;
  const count = (json) => { try { return (JSON.parse(json || '[]') || []).length; } catch (_) { return 0; } };
  const wrapped = function writeInfographicBuilderExtraLogosWithinWidth() {
    const before = (window.infographicValues && window.infographicValues.extraLogos) || '';
    const result = original.apply(this, arguments);
    const after = (window.infographicValues && window.infographicValues.extraLogos) || '';
    if (after === before || count(after) === 0 || count(after) < count(before)) return result;
    window.QNA.checkBuilderLogoWidth().then((scale) => {
      if (scale >= 1) return;
      original.call(this, count(before) ? JSON.parse(before) : []);
      window.QNA.showBuilderLogoWidthWarning?.();
      const logoBox = document.getElementById('infographicBuilderLogoBox');
      if (logoBox && typeof window.QNA.renderInfographicBuilderExtraLogos === 'function') {
        Promise.resolve(window.QNA.renderInfographicBuilderExtraLogos(logoBox))
          .then(() => { window.QNA.arrangeBuilderLogoControls?.(); window.QNA.showBuilderLogoWidthWarning?.(); })
          .catch((error) => console.warn('[QNA] logo rows redraw failed', error));
      }
    }).catch((error) => console.warn('[QNA] logo width guard failed', error));
    return result;
  };
  wrapped.qnaWidthGuard = true;
  window.QNA.writeInfographicBuilderExtraLogos = wrapped;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installBuilderLogoWidthGuard = installBuilderLogoWidthGuard;
  installBuilderLogoWidthGuard();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installBuilderLogoWidthGuard;
