// v3.11.24 — Saves the QNA footer choice ('auto' | 'anabi' | 'white') like any infographic value (export,
// archive, editable copy keep it) and redraws the preview.
function setBuilderFooterColor(mode) {
  const v = (window.infographicValues ||= {});
  v.footerColor = mode === 'anabi' || mode === 'white' ? mode : 'auto';
  const id = window.state?.template;
  if (id) {
    window.infographicValuesByTemplate ||= {};
    window.infographicValuesByTemplate[id] ||= {};
    window.infographicValuesByTemplate[id].footerColor = v.footerColor;
  }
  window.QNA?.pushInfographicBuilderValuesToFrame?.();
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.setBuilderFooterColor = setBuilderFooterColor;
}
if (typeof module !== 'undefined' && module.exports) module.exports = setBuilderFooterColor;
