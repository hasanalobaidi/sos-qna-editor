window.QNA.setT2 = function(text) {
  const formattedText = (window.QNA.wrapExcellencyCallerLineAtLimit)
    ? window.QNA.wrapExcellencyCallerLineAtLimit(text, 35)
    : (text || '');

  const el = document.getElementById('t2');
  if (el) {
    el.textContent = formattedText;
  }
  if (window.QNA.updateExcellencyCallerPositions) {
    window.QNA.updateExcellencyCallerPositions();
  }
  // A longer title may need to shrink to stay inside the portrait column
  if (window.QNA.fitCallerLines) window.QNA.fitCallerLines();
};
