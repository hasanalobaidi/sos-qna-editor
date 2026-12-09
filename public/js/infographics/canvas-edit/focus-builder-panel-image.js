// v3.11.48 — An image clicked on the canvas (portrait or lower photo): its options on the panel — the uploader, size,
// vertical / horizontal position, style, frame, frame colour — scroll into view and flash. Focus stays on the canvas.
function focusBuilderPanelImage(key) {
  const input = document.getElementById('info_image_' + key);
  if (!input) return false;
  const zone = document.querySelector('label.dropzone[for="' + CSS.escape(input.id) + '"]') || input.parentElement;
  const box = (zone && zone.parentElement) || zone;
  const label = document.querySelector('label[for="' + CSS.escape(input.id) + '"]:not(.dropzone)') || box;
  let sc = box.parentElement;
  while (sc && sc !== document.body && !(/(auto|scroll)/.test(getComputedStyle(sc).overflowY) && sc.scrollHeight > sc.clientHeight)) sc = sc.parentElement;
  if (sc && sc !== document.body) {
    const fr = label.getBoundingClientRect(), cr = sc.getBoundingClientRect();
    if (fr.top < cr.top || fr.bottom > cr.bottom) sc.scrollTo({ top: sc.scrollTop + fr.top - cr.top - 12, behavior: 'smooth' });
  }
  for (const el of [label, box]) {
    el.classList.remove('qna-canvas-picked');
    void el.offsetWidth;
    el.classList.add('qna-canvas-picked');
    setTimeout(() => el.classList.remove('qna-canvas-picked'), 1600);
  }
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.focusBuilderPanelImage = focusBuilderPanelImage;
}
if (typeof module !== 'undefined' && module.exports) module.exports = focusBuilderPanelImage;
