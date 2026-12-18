window.QNA = window.QNA || {};
// New November template only: one shared data snapshot, two export sizes (never secondary).
window.QNA.appendQseIndexStoryExport = function appendQseIndexStoryExport(items) {
  if (!Array.isArray(items)) { console.warn('[QNA] Opening Story export items missing'); return items; }
  let main = null;
  for (const item of items) {
    if (item && item.template === 'infographic-qse-index-story') return items;
    if (item && item.template === 'infographic-qse-index' && !item.secondary && !main) main = item;
  }
  if (!main) return items;
  const baseName = String(main.filename || 'qna_qse_index').replace(/_(story|en)$/, '');
  items.push({ ...main, template: 'infographic-qse-index-story',
    filename: baseName + '_story', isStory: true, secondary: false,
    infographicFields: { ...(main.infographicFields || {}) } });
  return items;
};
