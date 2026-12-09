window.QNA = window.QNA || {};

// Returns HTML markup for a visual "Story size" or "English" pill badge on the card thumbnail.
window.QNA.renderInfographicsStoryBadge = function renderInfographicsStoryBadge(file) {
  if (!file) return '';
  const isStory = typeof window.QNA?.isStoryInfographicItem === 'function'
    ? window.QNA.isStoryInfographicItem(file)
    : false;
  if (isStory) return '<div class="story-size-pill" title="Story size (1080×1920)">Story size</div>';
  // v3.10.27 — exact markers only (was: '_en' anywhere in the name, so '…_energy…' showed "English").
  const isEnglish = typeof window.QNA?.isEnglishEditionFile === 'function' && window.QNA.isEnglishEditionFile(file);
  if (isEnglish) return '<div class="story-size-pill english-size-pill" style="background:#1e5470;" title="English Edition (1080×1080)">English</div>';
  return '';
};
