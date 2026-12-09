window.QNA.setHeadlineSize = function setHeadlineSize(pt) {
  const headline = document.getElementById('headline');
  const value = parseFloat(pt);
  const safe = Math.max(11, Math.min(15, isNaN(value) ? 13 : value));
  headline.style.setProperty('--headline-font-size', (54 * (safe / 13)) + 'px');
  
  if (typeof window.QNA.setHeadline === 'function' && window.QNA.currentHeadlineText !== undefined) {
    window.QNA.setHeadline(window.QNA.currentHeadlineText);
  }
};
