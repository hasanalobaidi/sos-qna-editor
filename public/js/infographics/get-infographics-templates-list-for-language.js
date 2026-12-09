// v3.10.62 — the «عام» template list, as seen in the current content language.
// In an LTR content language every «عام» template that has an LTR edition is listed by
// that edition (same place in the list, English name), so a click opens the English
// template directly and the active card is highlighted. Arabic content: the list is
// exactly what getInfographicsTemplatesList returns.
//
// Installed below by replacing window.getInfographicsTemplatesList (and its QNA alias);
// the original stays reachable as window.QNA.getArabicInfographicsTemplatesList.
function getInfographicsTemplatesListForLanguage(sectionName) {
  var Q = window.QNA || {};
  var base = Q.getArabicInfographicsTemplatesList;
  if (typeof base !== 'function') {
    console.warn('[QNA] getInfographicsTemplatesListForLanguage: base list missing');
    return [];
  }
  var list = base(sectionName);
  var lang = typeof Q.getContentLanguage === 'function' ? Q.getContentLanguage() : 'ar';
  var isLtr = typeof Q.isLtrContent === 'function' ? Q.isLtrContent(lang) : lang === 'en';
  if (!isLtr || typeof Q.getGeneralLtrInfographicId !== 'function') return list;
  var englishNames = {
    'infographic-weekly-briefing-en': { nameAr: 'Weekly Briefing (English)', descAr: 'Weekly briefing — English / LTR edition' }
  };
  return list.map(function (tpl) {
    var ltrId = Q.getGeneralLtrInfographicId(tpl.id);
    if (!ltrId) return tpl;
    return Object.assign({}, tpl, { id: ltrId }, englishNames[ltrId] || {});
  });
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  if (typeof window.getInfographicsTemplatesList === 'function'
    && window.getInfographicsTemplatesList !== getInfographicsTemplatesListForLanguage) {
    window.QNA.getArabicInfographicsTemplatesList = window.getInfographicsTemplatesList;
    window.getInfographicsTemplatesList = getInfographicsTemplatesListForLanguage;
    window.QNA.getInfographicsTemplatesList = getInfographicsTemplatesListForLanguage;
  } else if (typeof window.getInfographicsTemplatesList !== 'function') {
    console.warn('[QNA] get-infographics-templates-list-for-language.js loaded before get-infographics-templates-list.js');
  }
}
