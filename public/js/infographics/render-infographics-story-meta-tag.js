window.QNA = window.QNA || {};

// Returns HTML markup for a "Story size" tag within the card metadata row if the item is a Story.
window.QNA.renderInfographicsStoryMetaTag = function renderInfographicsStoryMetaTag(file) {
  if (!file) return '';
  const isStory = typeof window.QNA?.isStoryInfographicItem === 'function'
    ? window.QNA.isStoryInfographicItem(file)
    : false;
  if (!isStory) return '';
  return '<span class="story-size-tag" title="مقاس ستوري 1080×1920">Story size</span>';
};
