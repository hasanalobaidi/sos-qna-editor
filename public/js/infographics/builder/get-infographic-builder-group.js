// v3.10.97 — Current builder group: 'statements' («تصريحات / حوارات», with portraits) or 'general'
// («موضوعات عامة», no portraits).
function getInfographicBuilderGroup() {
  const fromValues = window.state && window.state.template === 'infographic-builder' && window.infographicValues
    ? window.infographicValues.builderGroup : null;
  const saved = window.infographicValuesByTemplate && window.infographicValuesByTemplate['infographic-builder'];
  const group = fromValues || (saved && saved.builderGroup) || '';
  return group === 'general' ? 'general' : 'statements';
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getInfographicBuilderGroup = getInfographicBuilderGroup;
}
if (typeof module !== 'undefined' && module.exports) module.exports = getInfographicBuilderGroup;
