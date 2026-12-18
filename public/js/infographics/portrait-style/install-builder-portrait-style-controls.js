// v3.11.45 — Wiring only: wraps QNA.renderInfographicBuilderPanels so the portrait style values exist before the
// panels / preview are drawn (ensure-builder-portrait-style-values.js) and the «نمط الصورة» controls are added under
// the portrait inputs afterwards (render-builder-portrait-style-controls.js). Posts and other infographics: untouched.
function installBuilderPortraitStyleControls() {
  const QNA = (window.QNA = window.QNA || {});
  const original = QNA.renderInfographicBuilderPanels;
  if (typeof original !== 'function' || original.qnaPortraitStyleWrapped) return false;
  const wrapped = async function () {
    let portraits = [];
    if (window.state && window.state.template === 'infographic-builder' && typeof QNA.ensureInfographicBuilderValues === 'function') {
      try { portraits = QNA.ensureBuilderPortraitStyleValues(await QNA.ensureInfographicBuilderValues()); } catch (e) { console.warn('[QNA] portrait style defaults', e); }
    }
    const result = await original.apply(this, arguments);
    if (portraits.length && window.state && window.state.template === 'infographic-builder') {
      try { QNA.renderBuilderPortraitStyleControls(portraits); } catch (e) { console.warn('[QNA] portrait style controls', e); }
    }
    return result;
  };
  wrapped.qnaPortraitStyleWrapped = true;
  QNA.renderInfographicBuilderPanels = wrapped;
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installBuilderPortraitStyleControls = installBuilderPortraitStyleControls;
  installBuilderPortraitStyleControls();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installBuilderPortraitStyleControls;
