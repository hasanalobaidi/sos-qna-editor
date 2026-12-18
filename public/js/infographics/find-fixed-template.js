if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
}

function findFixedTemplate(templateId) {
  if (!templateId) return null;
  const baseId = (window.QNA && typeof window.QNA.getBaseArabicTemplateId === 'function')
    ? (window.QNA.getBaseArabicTemplateId(templateId) || templateId)
    : templateId;
  const categories = (window.QNA && typeof window.QNA.getFixedCategories === 'function')
    ? window.QNA.getFixedCategories()
    : ((window.QNA && window.QNA.fixedInfographicsCategories) || []);
  for (const category of categories) {
    const template = (category.templates || []).find(t => t.id === baseId);
    if (template) return { category, template };
  }
  return null;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.findFixedTemplate = findFixedTemplate;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { findFixedTemplate };
}
