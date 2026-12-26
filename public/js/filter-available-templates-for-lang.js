function filterAvailableTemplatesForLang(templateId, langCode, matrix) {
  // QND 2026: Arabic only until its LTR designs are ready — OFF in every other content language, whatever Admin set.
  if (typeof window !== 'undefined' && window.QNA && typeof window.QNA.isQndLtrBlocked === 'function'
    && window.QNA.isQndLtrBlocked(templateId, langCode)) return false;
  if (!matrix || typeof matrix !== 'object') return true;
  const lang = String(langCode || 'ar').toLowerCase();
  const tplId = String(templateId || '').trim();

  if (!matrix[lang]) return true;
  if (typeof matrix[lang][tplId] === 'boolean') {
    return matrix[lang][tplId];
  }
  return true; // Enabled by default
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.filterAvailableTemplatesForLang = filterAvailableTemplatesForLang;
}
