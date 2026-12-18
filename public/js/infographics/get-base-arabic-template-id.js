function getBaseArabicTemplateId(templateId) {
  if (!templateId || typeof templateId !== 'string') return null;
  var map = {
    'infographic-metal-prices-en': 'infographic-metal-prices',
    'infographic-stock-opening-story-en': 'infographic-stock-opening',
    'infographic-stock-closing-en': 'infographic-stock-closing',
    'infographic-fuel-prices-en': 'infographic-fuel-prices',
    // v3.14.152 — the English view of «أسعار المعادن في الأسبوع» keeps the الثوابت menu on its Arabic entry. Its switch
    // back to Arabic and its export are handled by metals-weekly-en/ (it is NOT an isEnglishFixedTemplate twin).
    'infographic-metals-weekly-en': 'infographic-metals-weekly',
    // v3.14.188 — same for the English view of «التداولات العقارية الأسبوعية» (realestate-weekly-en/).
    'infographic-realestate-weekly-en': 'infographic-realestate-weekly'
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
