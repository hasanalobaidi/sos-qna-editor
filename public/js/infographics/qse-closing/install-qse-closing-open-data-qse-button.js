// v3.13.18 — «اغلاق البورصة»: the template-open data fetch (v3.12.53, template-open-data/) presses the official
// Qatar Stock Exchange button (mode «جميع البيانات») instead of the QNA bulletin button when the template opens
// (Hasan, 1 Nov 2026 — QSE is the default; the QNA bulletin fills only the upper numbers). Its guards stay as they are:
// once per opening, nothing when the index already holds stored / archived work, nothing after a template or date switch.
// Wraps getTemplateOpenDataConfig once; «ختام البورصة» and every other template keep their entry unchanged.
// Load order: after template-open-data/get-template-open-data-config.js. One function per file (Rule A1).

function installQseClosingOpenDataQseButton() {
  if (typeof window === 'undefined') return false;
  window.QNA = window.QNA || {};
  const original = window.QNA.getTemplateOpenDataConfig;
  if (typeof original !== 'function') {
    console.warn('[QNA] getTemplateOpenDataConfig missing; «اغلاق البورصة» opens without the QSE fetch');
    return false;
  }
  if (original.qnaQseClosingQseButton) return true;
  const wrapped = function (id) {
    if (id !== 'infographic-qse-closing') return original(id);
    return { button: 'qna-stock-closing-live-btn', field: /^index$/ };
  };
  wrapped.qnaQseClosingQseButton = true;
  window.QNA.getTemplateOpenDataConfig = wrapped;
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installQseClosingOpenDataQseButton = installQseClosingOpenDataQseButton;
  installQseClosingOpenDataQseButton();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installQseClosingOpenDataQseButton;
