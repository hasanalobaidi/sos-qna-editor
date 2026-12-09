// The editor slider works in "pt" units (11-15, default 13). 13 maps to this template's
// PSD size of 34.21px.
//
// The slider sets the DESIRED size only. fit-headline-to-box.js decides the size actually
// applied, shrinking it if the paragraph would otherwise cross the card behind it.
window.QNA.setHeadlineSize = function(pt) {
  const headline = document.getElementById('headline');
  if (!headline) return;
  const value = parseFloat(pt);
  const safe = Math.max(11, Math.min(15, isNaN(value) ? 13 : value));
  window.QNA.desiredHeadlineFontSize = 34.21 * (safe / 13);
  if (window.QNA.fitHeadlineToBox) {
    window.QNA.fitHeadlineToBox();
  } else {
    headline.style.setProperty('--headline-font-size', window.QNA.desiredHeadlineFontSize + 'px');
  }
};
