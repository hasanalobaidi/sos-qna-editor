window.QNA = window.QNA || {};
// November closing: Story follows the Instagram snapshot, including manual company edits (never secondary).
window.QNA.appendQseClosingStoryExport = function appendQseClosingStoryExport(items) {
  if (!Array.isArray(items)) { console.warn('[QNA] Closing Story export items missing'); return items; }
  let main = null;
  for (const item of items) {
    if (item && item.template === 'infographic-qse-closing-story') return items;
    if (item && item.template === 'infographic-qse-closing' && !item.secondary && !main) main = item;
  }
  if (!main) return items;
  const baseName = String(main.filename || 'qna_qse_closing').replace(/_(story|en)$/, '');
  items.push({ ...main, template: 'infographic-qse-closing-story',
    filename: baseName + '_story', isStory: true, secondary: false,
    infographicFields: { ...(main.infographicFields || {}) } });
  return items;
};
