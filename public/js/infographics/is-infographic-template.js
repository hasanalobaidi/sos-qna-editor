function isInfographicTemplate(templateId) {
  const id = templateId || (typeof window !== 'undefined' && window.state && window.state.template) || '';
  return typeof id === 'string' && (id.startsWith('infographic-') || id === 'infographics');
}

if (typeof window !== 'undefined') {
  window.isInfographicTemplate = isInfographicTemplate;
  if (!window.QNA) window.QNA = {};
  window.QNA.isInfographicTemplate = isInfographicTemplate;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { isInfographicTemplate };
}
