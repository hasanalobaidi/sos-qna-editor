function isBackgroundEligibleTemplate(templateId, meta) {
  const id = templateId || meta?.id || meta?.name || (typeof window !== 'undefined' && window.state && window.state.template) || '';
  if (!id || !id.startsWith('infographic-')) return false;

  // Explicitly excluded from sports as required
  if (id === 'infographic-match-state' || id === 'infographic-sport-standings') return false;
  if (meta && (meta.section === 'الرياضة' || meta.section === 'رياضة' || meta.category === 'sports')) return false;
  if (meta && meta.supportsBackgrounds === false) return false;

  // Available in templates that support backgrounds (single statement, double statement, lower image report)
  return meta?.supportsBackgrounds === true ||
         id === 'infographic-single-statement' ||
         id === 'infographic-double-statement' ||
         id === 'infographic-lower-image-report';
}

if (typeof window !== 'undefined') {
  window.isBackgroundEligibleTemplate = isBackgroundEligibleTemplate;
  if (!window.QNA) window.QNA = {};
  window.QNA.isBackgroundEligibleTemplate = isBackgroundEligibleTemplate;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = isBackgroundEligibleTemplate;
}
