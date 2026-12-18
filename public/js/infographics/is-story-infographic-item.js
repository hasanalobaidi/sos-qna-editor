window.QNA = window.QNA || {};

// Returns true if the infographic archive item represents a 1080x1920 Story size design.
window.QNA.isStoryInfographicItem = function isStoryInfographicItem(file) {
  if (!file) return false;
  const meta = file.metadata || {};
  if (meta.isStory === true || meta.isStory === 'true') return true;
  if (typeof meta.template === 'string' && meta.template.endsWith('-story')) return true;
  const name = String(file.name || meta.filename || '');
  if (name.includes('_story') || name.endsWith('-story')) return true;
  return false;
};
