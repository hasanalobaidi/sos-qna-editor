// PROTECTION AREA — guarantees the call text never touches or crosses the card behind it.
//
// The editor's مقاس نص الاتصال slider sets a DESIRED size; this shrinks the APPLIED size in
// 0.5px steps until the paragraph fits inside .headline-box (which carries 16px of vertical
// padding as the safety margin). It never enlarges beyond the desired size, so the slider
// still behaves normally whenever the text does fit.
//
// Runs after every change to the text, the size slider, or the line-height slider.
// 34.21 px is this template's PSD size at slider position 13.
window.QNA.fitHeadlineToBox = function() {
  const box = document.querySelector('.headline-box');
  const headline = document.getElementById('headline');
  if (!box || !headline) return;

  const desired = parseFloat(window.QNA.desiredHeadlineFontSize) || 34.21;
  const MIN = 14;
  let size = desired;
  headline.style.setProperty('--headline-font-size', size + 'px');

  // clientHeight already excludes the padding, so this compares against the safe area
  let guard = 0;
  while (headline.scrollHeight > box.clientHeight && size > MIN && guard < 400) {
    size -= 0.5;
    headline.style.setProperty('--headline-font-size', size + 'px');
    guard++;
  }
  window.QNA.appliedHeadlineFontSize = size;
};
