function switchFixedInfographicLanguage(state, targetLang) {
  if (!state || !state.template || typeof window === 'undefined') return;
  var Q = window.QNA || {};
  var tpl = state.template;
  var lang = (targetLang || 'ar').toLowerCase();

  if (lang === 'en') {
    var enId = (typeof Q.getCompanionEnglishTemplateId === 'function')
      ? Q.getCompanionEnglishTemplateId(tpl)
      : null;
    if (enId && enId !== tpl) {
      if (typeof Q.syncFixedInfographicFieldsOnLanguageSwitch === 'function') {
        Q.syncFixedInfographicFieldsOnLanguageSwitch(tpl, enId);
      }
      if (typeof window.selectGeneralInfographic === 'function') {
        window.selectGeneralInfographic(enId);
      }
    }
  } else if (lang === 'ar') {
    var arId = (typeof Q.getBaseArabicTemplateId === 'function')
      ? Q.getBaseArabicTemplateId(tpl)
      : null;
    if (arId && arId !== tpl) {
      if (typeof Q.syncFixedInfographicFieldsOnLanguageSwitch === 'function') {
        Q.syncFixedInfographicFieldsOnLanguageSwitch(tpl, arId);
      }
      if (typeof window.selectGeneralInfographic === 'function') {
        window.selectGeneralInfographic(arId);
      }
    }
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.switchFixedInfographicLanguage = switchFixedInfographicLanguage;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = switchFixedInfographicLanguage;
}
