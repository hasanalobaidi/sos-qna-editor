// v3.12.08 — «القوالب الجديدة»: which group (اليومي / الأسبوعي / الشهري) holds this template id?
// Exact id match only. Returns { category, template } or null.
// One function per file (Rule A1).

function findFixedNewTemplate(templateId) {
  if (!templateId) return null;
  const categories = (window.QNA && window.QNA.fixedNewTemplatesCategories) || [];
  for (const category of categories) {
    const template = (category.templates || []).find(t => t.id === templateId);
    if (template) return { category, template };
  }
  return null;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.findFixedNewTemplate = findFixedNewTemplate;
}
if (typeof module !== 'undefined' && module.exports) module.exports = findFixedNewTemplate;
