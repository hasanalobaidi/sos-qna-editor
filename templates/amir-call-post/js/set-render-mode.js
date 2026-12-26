window.QNA.setRenderMode = function(on) {
  const ph = document.getElementById('placeholder');
  if (ph) {
    ph.style.display = on ? 'none' : '';
  }
};
