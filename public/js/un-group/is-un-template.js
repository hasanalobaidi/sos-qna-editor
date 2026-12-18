// Checks whether a given template ID belongs to the UN templates group.
window.QNA = window.QNA || {};
window.QNA.isUnTemplate = function(templateId) {
  return typeof templateId === 'string' && templateId.startsWith('un-');
};
