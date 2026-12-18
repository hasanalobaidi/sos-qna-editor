// v3.12.16 — «أسعار أهم العملات»: wraps attachInfographicExportFields once so the export, the archive and the
// editable copy keep the auto-filled prices even if a sidebar box is stale (the protection «أسعار العملات»
// already has). Chains with the qse-closing wrapper (its flag is carried over). Add-don't-edit rule.
// Load order: after attach-infographic-export-fields.js and qse-closing/install-qse-closing-export-fields.js.
// The wrapper itself is built by make-currencies-daily-export-fields-wrapper.js. One function per file (Rule A1).

function installCurrenciesDailyExportFields() {
  if (typeof window === 'undefined') return false;
  window.QNA = window.QNA || {};
  const original = window.QNA.attachInfographicExportFields || window.attachInfographicExportFields;
  if (typeof original !== 'function') {
    console.warn('[QNA] attachInfographicExportFields missing; «أسعار أهم العملات» export protection not installed');
    return false;
  }
  if (original.qnaCurrenciesDailyWrapped) return true;
  if (typeof window.QNA.makeCurrenciesDailyExportFieldsWrapper !== 'function') {
    console.warn('[QNA] makeCurrenciesDailyExportFieldsWrapper missing — load it before install-currencies-daily-export-fields.js');
    return false;
  }
  const wrapped = window.QNA.makeCurrenciesDailyExportFieldsWrapper(original);
  wrapped.qnaCurrenciesDailyWrapped = true;
  wrapped.qnaQseClosingWrapped = !!original.qnaQseClosingWrapped;
  window.QNA.attachInfographicExportFields = wrapped;
  window.attachInfographicExportFields = wrapped;
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installCurrenciesDailyExportFields = installCurrenciesDailyExportFields;
  installCurrenciesDailyExportFields();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installCurrenciesDailyExportFields;
