window.QNA.setT2Hide = function setT2Hide(hide) {
  const el = document.getElementById('t2Background');
  if (!el) return;
  if (hide === true || hide === '1' || hide === 'true') {
    el.style.display = 'none';
  } else {
    el.style.display = 'block';
  }
};
