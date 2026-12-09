function isEnglishFixedTemplate(templateId) {
  if (!templateId || typeof templateId !== 'string') return false;
  return (
    templateId === 'infographic-metal-prices-en' ||
    templateId === 'infographic-stock-opening-story-en' ||
    templateId === 'infographic-stock-closing-en' ||
    templateId === 'infographic-fuel-prices-en'
  );
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.isEnglishFixedTemplate = isEnglishFixedTemplate;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = isEnglishFixedTemplate;
}
