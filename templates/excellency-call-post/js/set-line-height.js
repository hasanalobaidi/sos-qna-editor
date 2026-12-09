// المسافة بين الأسطر — line spacing for the call text.
// 1.3 is the PSD auto-leading value and the shared default across BOTH call templates,
// so اتصال معاليه and اتصال الأمير start from identical leading.
window.QNA.setLineHeight = function(factor) {
  const headline = document.getElementById('headline');
  if (!headline) return;
  const value = parseFloat(factor);
  const safe = Math.max(1.0, Math.min(2.0, isNaN(value) ? 1.3 : value));
  headline.style.setProperty('--headline-line-height', safe);
  // Changing the leading changes the height, so re-check the protection area
  if (window.QNA.fitHeadlineToBox) window.QNA.fitHeadlineToBox();
};
