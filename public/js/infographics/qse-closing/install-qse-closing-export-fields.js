// v3.12.10 — «اغلاق البورصة»: a company picked from the list (or typed as «اسم آخر») lives in its picker,
// not in a text box. attachInfographicExportFields reads the pickers only for 'infographic-stock-closing';
// this wraps it once and does the same for 'infographic-qse-closing', so the export, the archive and the
// editable copy carry the names on screen. Every other template is unchanged. Add-don't-edit rule.
// Load order: after attach-infographic-export-fields.js. One function per file (Rule A1).

function installQseClosingExportFields() {
  if (typeof window === 'undefined') return false;
  window.QNA = window.QNA || {};
  const original = window.QNA.attachInfographicExportFields || window.attachInfographicExportFields;
  if (typeof original !== 'function') {
    console.warn('[QNA] attachInfographicExportFields missing; «اغلاق البورصة» export names not installed');
    return false;
  }
  if (original.qnaQseClosingWrapped) return true;
  const wrapped = function (item, state) {
    const result = original(item, state);
    const templateId = (item && item.template) || (state && state.template) || '';
    if (templateId !== 'infographic-qse-closing' || !item || !item.infographicFields) return result;
    const controllers = window.QNA.stockClosingControllers;
    if (!Array.isArray(controllers)) return result;
    for (const controller of controllers) {
      if (controller && controller.fieldKey && typeof controller.getValue === 'function') {
        item.infographicFields[controller.fieldKey] = controller.getValue();
      }
    }
    return result;
  };
  wrapped.qnaQseClosingWrapped = true;
  window.QNA.attachInfographicExportFields = wrapped;
  window.attachInfographicExportFields = wrapped;
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installQseClosingExportFields = installQseClosingExportFields;
  installQseClosingExportFields();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installQseClosingExportFields;
