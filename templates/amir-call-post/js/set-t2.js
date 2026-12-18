window.QNA.setT2 = function(text) {
  const formattedText = (window.QNA.wrapCallerLineAtLimit)
    ? window.QNA.wrapCallerLineAtLimit(text, 35)
    : (text || '');

  const el = document.getElementById('t2');
  if (el) {
    el.textContent = formattedText;
  }
  // A longer name may need to shrink to stay inside the portrait column
  if (window.QNA.fitCallerLines) window.QNA.fitCallerLines();
};
