// «عام» infographics that have their own English / LTR edition (v3.10.62).
// Given an Arabic «عام» template id, returns its LTR edition id, or null when the
// template is Arabic-only. Deliberately separate from getCompanionEnglishTemplateId
// (الثوابت): a companion is appended to every Arabic export, an LTR edition is NOT —
// it is a standalone template the editor fills in English.
function getGeneralLtrInfographicId(templateId) {
  if (!templateId || typeof templateId !== 'string') return null;
  var map = {
    'infographic-weekly-briefing': 'infographic-weekly-briefing-en'
  };
  return map[templateId] || null;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getGeneralLtrInfographicId = getGeneralLtrInfographicId;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = getGeneralLtrInfographicId;
}
