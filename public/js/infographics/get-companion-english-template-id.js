function getCompanionEnglishTemplateId(templateId) {
  if (!templateId || typeof templateId !== 'string') return null;
  var map = {
    'infographic-metal-prices': 'infographic-metal-prices-en',
    'infographic-stock-opening': 'infographic-stock-opening-story-en',
    'infographic-stock-closing': 'infographic-stock-closing-en',
    'infographic-fuel-prices': 'infographic-fuel-prices-en'
  };
  return map[templateId] || null;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getCompanionEnglishTemplateId = getCompanionEnglishTemplateId;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = getCompanionEnglishTemplateId;
}
