window.QNA = window.QNA || {};
window.QNA.isReviewFieldVisible = function isReviewFieldVisible(id) {
  const element = document.getElementById(id);
  return !!element && !element.disabled && element.getClientRects().length > 0 && getComputedStyle(element).visibility !== 'hidden';
};
