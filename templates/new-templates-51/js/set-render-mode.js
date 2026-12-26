window.QNA.setRenderMode = function setRenderMode(on) {
  document.getElementById('canvas').classList.toggle('is-rendering', !!on);
  document.getElementById('placeholder').style.display = on ? 'none' : '';
};
