window.QNA.setHeadline = function(text) {
  const headline = document.getElementById('headline');
  if (headline) {
    headline.textContent = text || '';
  }
};
