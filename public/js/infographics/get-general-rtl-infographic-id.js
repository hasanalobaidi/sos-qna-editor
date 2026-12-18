// The reverse of getGeneralLtrInfographicId (v3.10.62): given the LTR edition of a
// «عام» infographic, returns the Arabic template id, or null for anything else.
function getGeneralRtlInfographicId(templateId) {
  if (!templateId || typeof templateId !== 'string') return null;
  var map = {
    'infographic-weekly-briefing-en': 'infographic-weekly-briefing'
  };
  return map[templateId] || null;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getGeneralRtlInfographicId = getGeneralRtlInfographicId;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = getGeneralRtlInfographicId;
}
