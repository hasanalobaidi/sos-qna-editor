window.QNA.setHeadlineSize = function(pt) {
  const headline = document.getElementById('headline');
  if (!headline) return;
  const value = parseFloat(pt);
  const safe = Math.max(11, Math.min(15, isNaN(value) ? 13 : value));
  headline.style.setProperty('--headline-font-size', (38 * (safe / 13)) + 'px');
};
