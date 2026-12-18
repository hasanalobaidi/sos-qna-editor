// v3.12.10 — «اغلاق البورصة»: the company boxes get the SAME pickers as «ختام البورصة»
// (installStockClosingDropdowns: the official QSE list + «اسم آخر»). renderInfographicTextFields adds them
// only for 'infographic-stock-closing'; this wraps it once and adds them for 'infographic-qse-closing'.
// Every other template is rendered by the function it wraps, unchanged. Add-don't-edit rule.
// Load order: after render-infographic-text-fields.js. One function per file (Rule A1).

function installQseClosingCompanyPickers() {
  if (typeof window === 'undefined') return false;
  const original = window.renderInfographicTextFields;
  if (typeof original !== 'function') {
    console.warn('[QNA] renderInfographicTextFields missing; «اغلاق البورصة» company pickers not installed');
    return false;
  }
  if (original.qnaQseClosingWrapped) return true;
  const wrapped = function (container, meta) {
    const result = original.apply(this, arguments);
    if (meta && meta.name === 'infographic-qse-closing' && container) {
      if (window.QNA && typeof window.QNA.installStockClosingDropdowns === 'function') window.QNA.installStockClosingDropdowns(container);
      else console.warn('[QNA] installStockClosingDropdowns missing');
    }
    return result;
  };
  for (const key of Object.keys(original)) wrapped[key] = original[key];
  wrapped.qnaQseClosingWrapped = true;
  window.renderInfographicTextFields = wrapped;
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installQseClosingCompanyPickers = installQseClosingCompanyPickers;
  installQseClosingCompanyPickers();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installQseClosingCompanyPickers;
