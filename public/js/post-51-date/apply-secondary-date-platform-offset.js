window.QNA = window.QNA || {};
window.QNA.applySecondaryDatePlatformOffset = function applySecondaryDatePlatformOffset() {
  const root = document.documentElement;
  if (!root || typeof window.QNA.getSecondaryDateTextOffset !== 'function') { console.warn('[QNA] Secondary date platform helper/root missing'); return; }
  root.style.setProperty('--qna-51-secondary-date-text-offset', window.QNA.getSecondaryDateTextOffset('new-templates-51', true) + 'px');
};
window.QNA.applySecondaryDatePlatformOffset();
