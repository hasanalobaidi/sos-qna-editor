function getBaseArabicTemplateId(templateId) {
  if (!templateId || typeof templateId !== 'string') return null;
  var map = {
    'infographic-metal-prices-en': 'infographic-metal-prices',
    'infographic-stock-opening-story-en': 'infographic-stock-opening',
    'infographic-stock-closing-en': 'infographic-stock-closing',
    'infographic-fuel-prices-en': 'infographic-fuel-prices'
  };
  return map[templateId] || null;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getBaseArabicTemplateId = getBaseArabicTemplateId;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = getBaseArabicTemplateId;
}
