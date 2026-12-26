window.QNA.setT2 = function setT2(text) {
  const t2 = document.getElementById('t2Background');
  const span = t2.querySelector('span') || document.createElement('span');
  if (!span.parentNode) {
    t2.innerHTML = '';
    t2.appendChild(span);
  }
  span.className = 't2-text';
  // The placeholder label follows the content language; a subtitle the editor
  // actually typed is never replaced.
  const defaultText = window.QNA.getT2DefaultText
    ? window.QNA.getT2DefaultText()
    : 'التمهيدي';
  span.textContent = (text == null || String(text).trim() === '') ? defaultText : text;
  t2.style.display = span.textContent.trim() ? 'block' : 'none';
  
  window.QNA.adjustT2FontSize();
};

window.QNA.adjustT2FontSize = function adjustT2FontSize() {
  const el = document.getElementById('t2Background');
  if (!el || el.style.display === 'none') return;
  const span = el.querySelector('.t2-text');
  if (!span) return;
  
  // Start with the base font size (default 45)
  let fontSize = window.QNA.t2BaseFontSize || 45;
  el.style.setProperty('--t2-font-size', fontSize + 'px');
  
  const maxWidth = 860;
  const minFontSize = 14;
  const padding = 60; // 30px left + 30px right padding
  
  let textWidth = span.getBoundingClientRect().width + padding;
  
  // Loop to reduce font size if total text width exceeds max width
  while (textWidth > maxWidth && fontSize > minFontSize) {
    fontSize -= 1;
    el.style.setProperty('--t2-font-size', fontSize + 'px');
    textWidth = span.getBoundingClientRect().width + padding;
  }
  window.QNA.center51Texts();
};
