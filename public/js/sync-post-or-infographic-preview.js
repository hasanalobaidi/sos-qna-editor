function syncPostOrInfographicPreview(templateId) {
  const currentId = templateId || (typeof window !== 'undefined' && window.state && window.state.template) || '';
  const isInfographic = typeof window !== 'undefined' && window.QNA && typeof window.QNA.isInfographicTemplate === 'function'
    ? window.QNA.isInfographicTemplate(currentId)
    : (typeof currentId === 'string' && (currentId.startsWith('infographic-') || currentId === 'infographics'));

  if (isInfographic) {
    if (typeof window !== 'undefined' && typeof window.syncInfographicFrame === 'function') {
      window.syncInfographicFrame();
    }
    return true;
  }
  return false;
}

if (typeof window !== 'undefined') {
  window.syncPostOrInfographicPreview = syncPostOrInfographicPreview;
  window.QNA = window.QNA || {};
  window.QNA.syncPostOrInfographicPreview = syncPostOrInfographicPreview;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { syncPostOrInfographicPreview };
}
