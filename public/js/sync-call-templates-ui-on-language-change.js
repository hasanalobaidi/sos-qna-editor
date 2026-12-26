// Single-function module: synchronizes and restores call templates editor UI
// whenever the UI language or content language changes, preventing generic translations
// from overwriting call-specific labels and inputs.
window.QNA = window.QNA || {};
window.QNA.syncCallTemplatesUiOnLanguageChange = function(state, uiLang, contentLang) {
  try {
    if (!state || !state.template) return;
    const templateId = state.template;
    const isAmir = templateId === 'amir-call-post';
    const isExcellency = templateId === 'excellency-call-post';
    const isPhone = templateId === 'phone-call-post';

    if (!isAmir && !isExcellency && !isPhone) return;

    if (window.QNA.applyTemplateBodyAttribute) {
      window.QNA.applyTemplateBodyAttribute(templateId);
    }

    const currentUiLang = uiLang || (window.QNA.getUiLanguage ? window.QNA.getUiLanguage() : 'ar');
    const currentContentLang = contentLang || (window.QNA.getContentLanguage ? window.QNA.getContentLanguage() : 'ar');

    if (isAmir && typeof window.QNA.applyAmirCallEditorUi === 'function') {
      window.QNA.applyAmirCallEditorUi(state, window.activeTemplateMeta || {}, currentUiLang);
    } else if (isExcellency && typeof window.QNA.applyExcellencyEditorUi === 'function') {
      window.QNA.applyExcellencyEditorUi(state, window.activeTemplateMeta || {}, currentUiLang);
    }

    if (isAmir && typeof window.QNA.applyAmirCallOfficialPositionVisibility === 'function') {
      window.QNA.applyAmirCallOfficialPositionVisibility(templateId, currentContentLang);
    }
  } catch (err) {
    if (window.console && console.warn) {
      console.warn('syncCallTemplatesUiOnLanguageChange error:', err);
    }
  }
};
