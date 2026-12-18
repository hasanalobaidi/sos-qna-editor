// v3.11.20 — A text clicked on the canvas: its field on the left panel scrolls into view and flashes
// (the field of the unit's leader). Focus stays on the canvas so the arrow keys keep working.
function focusBuilderPanelField(key) {
  const input = document.getElementById('info_field_' + key);
  if (!input) return;
  const frame = input.closest('.qna-tbm-field') || input;
  // scroll only the left panel itself — scrolling the page would move the canvas under the mouse
  let sc = frame.parentElement;
  while (sc && sc !== document.body && !(/(auto|scroll)/.test(getComputedStyle(sc).overflowY) && sc.scrollHeight > sc.clientHeight)) sc = sc.parentElement;
  if (sc && sc !== document.body) {
    const fr = frame.getBoundingClientRect(), cr = sc.getBoundingClientRect();
    if (fr.top < cr.top || fr.bottom > cr.bottom) sc.scrollTo({ top: sc.scrollTop + fr.top - cr.top - 12, behavior: 'smooth' });
  }
  frame.classList.remove('qna-canvas-picked');
  void frame.offsetWidth;
  frame.classList.add('qna-canvas-picked');
  setTimeout(() => frame.classList.remove('qna-canvas-picked'), 1600);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.focusBuilderPanelField = focusBuilderPanelField;
}
if (typeof module !== 'undefined' && module.exports) module.exports = focusBuilderPanelField;
