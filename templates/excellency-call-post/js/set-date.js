window.QNA.setDate = function(text) {
  const dateEl = document.getElementById('date');
  if (dateEl) {
    dateEl.textContent = text || '';
  }
};
