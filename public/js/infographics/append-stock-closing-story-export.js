window.QNA = window.QNA || {};

// Appends the companion Story size (1080x1920) export item when exporting the
// main Instagram infographic-stock-closing template, ensuring both sizes render,
// archive, and download together with identical data.
window.QNA.appendStockClosingStoryExport = function appendStockClosingStoryExport(items, state) {
  if (!Array.isArray(items) || items.length === 0) return items;
  const mainItem = items[0];
  if (!mainItem || mainItem.template !== 'infographic-stock-closing') return items;
  if (items.some(item => item && item.template === 'infographic-stock-closing-story')) return items;

  const baseFilename = mainItem.filename || 'qna_stock_closing';
  const storyFilename = baseFilename.endsWith('_story') ? baseFilename : `${baseFilename}_story`;

  const storyItem = {
    ...mainItem,
    template: 'infographic-stock-closing-story',
    filename: storyFilename,
    isStory: true,
    infographicFields: { ...(mainItem.infographicFields || {}) }
  };

  items.push(storyItem);
  return items;
};
