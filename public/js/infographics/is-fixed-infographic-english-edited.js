function isFixedInfographicEnglishEdited(templateId) {
  if (!templateId || typeof templateId !== 'string') return false;
  if (typeof window === 'undefined') return false;
  window.fixedInfographicsEnglishEdited = window.fixedInfographicsEnglishEdited || {};
  return Boolean(window.fixedInfographicsEnglishEdited[templateId]);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.isFixedInfographicEnglishEdited = isFixedInfographicEnglishEdited;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = isFixedInfographicEnglishEdited;
}
