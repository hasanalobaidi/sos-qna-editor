window.QNA.setDate = function setDate(text) {
  document.getElementById('dateBox').textContent = text || '';
  // English dates are longer than Arabic ones and the pill has a fixed width,
  // so the text is fitted after every change rather than left to be clipped.
  if (typeof window.QNA.fitDateText === 'function') window.QNA.fitDateText();
};
