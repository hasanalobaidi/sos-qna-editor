// t3 wraps to two lines in the PSD sample, so newlines are preserved by the
// white-space: pre-wrap rule on .t3 — never collapse them here.
window.QNA.setT3 = function(text) {
  const formattedText = (window.QNA.wrapExcellencyCallerLineAtLimit)
    ? window.QNA.wrapExcellencyCallerLineAtLimit(text, 35)
    : (text || '');

  const el = document.getElementById('t3');
  if (el) {
    el.textContent = window.QNA.formatExcellencyCallerTitleTwoLines ? window.QNA.formatExcellencyCallerTitleTwoLines(formattedText) : formattedText; // v3.13.89 hook
  }
  if (window.QNA.updateExcellencyCallerPositions) {
    window.QNA.updateExcellencyCallerPositions();
  }
  // A longer title may need to shrink to stay inside the portrait column
  if (window.QNA.fitCallerLines) window.QNA.fitCallerLines();
  if (window.QNA.wrapWideExcellencyCallerTitle) window.QNA.wrapWideExcellencyCallerTitle(el); // v3.13.89 hook
};
