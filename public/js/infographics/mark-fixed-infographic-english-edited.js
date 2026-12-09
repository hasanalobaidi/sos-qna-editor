function markFixedInfographicEnglishEdited(templateId, fieldKey) {
  if (!templateId || typeof templateId !== 'string') return;
  if (typeof window === 'undefined') return;
  var isEn = (window.QNA && typeof window.QNA.isEnglishFixedTemplate === 'function')
    ? window.QNA.isEnglishFixedTemplate(templateId)
    : /-(?:en|story-en)$/.test(templateId);
  if (!isEn) return;
  window.fixedInfographicsEnglishEdited = window.fixedInfographicsEnglishEdited || {};
  window.fixedInfographicsEnglishEdited[templateId] = true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.markFixedInfographicEnglishEdited = markFixedInfographicEnglishEdited;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = markFixedInfographicEnglishEdited;
}
