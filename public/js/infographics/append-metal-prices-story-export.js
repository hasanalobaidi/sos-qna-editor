window.QNA = window.QNA || {};

// Appends the companion Story size (1080x1920) export item when exporting the
// main Instagram infographic-metal-prices template, ensuring both sizes render,
// archive, and download together with identical data.
// One function per file (QNA rule).
window.QNA.appendMetalPricesStoryExport = function appendMetalPricesStoryExport(items, state) {
  if (!Array.isArray(items) || items.length === 0) return items;
  const mainItem = items[0];
  if (!mainItem || mainItem.template !== 'infographic-metal-prices') return items;
  if (items.some(item => item && item.template === 'infographic-metal-prices-story')) return items;

  const baseFilename = mainItem.filename || 'qna_metal_prices';
  const storyFilename = baseFilename.endsWith('_story') ? baseFilename : `${baseFilename}_story`;

  const storyItem = {
    ...mainItem,
    template: 'infographic-metal-prices-story',
    filename: storyFilename,
    isStory: true,
    infographicFields: { ...(mainItem.infographicFields || {}) }
  };

  items.push(storyItem);
  return items;
};
