window.QNA.setT3 = function(text) {
  const el = document.getElementById('t3');
  if (el) {
    el.textContent = window.QNA.formatCallerTitleTwoLines ? window.QNA.formatCallerTitleTwoLines(text || '') : (text || ''); // v3.13.89 hook
  }
  // A longer title may need to shrink to stay inside the portrait column
  if (window.QNA.fitCallerLines) window.QNA.fitCallerLines();
  if (window.QNA.wrapWideCallerTitle) window.QNA.wrapWideCallerTitle(el); // v3.13.89 hook
};
