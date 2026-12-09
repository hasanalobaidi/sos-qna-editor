// v3.11.48 — In the canvas selection bar of an image (portrait or lower photo): «📷 الصورة» (on click) opens that image's file
// picker (the same input as the panel — upload, PSD / PDF / EPS, background removal all as before). Removed for
// texts / objects and when several are selected.
function ensureBuilderCanvasImageButton(box, target, many) {
  if (!box) return null;
  const bar = box.querySelector('.qna-cs__bar');
  if (!bar) return null;
  let btn = bar.querySelector('button[data-act="image"]');
  const isImage = target && (target.kind === 'portrait' || target.kind === 'photo') && !many;
  if (!isImage) { if (btn) btn.remove(); return null; }
  if (!btn) {
    btn = box.ownerDocument.createElement('button');
    btn.type = 'button';
    btn.dataset.act = 'image';
    btn.textContent = '📷 الصورة';
    btn.title = 'اختيار / تغيير الصورة';
    // the file picker opens on the button's own click (a picker opened from the canvas mousedown is refused)
    btn.addEventListener('click', (e) => { e.preventDefault(); window.QNA.openBuilderCanvasImagePicker?.(window.QNA.builderCanvasSelection); });
    bar.querySelector('.qna-cs__name')?.after(btn);
  }
  return btn;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.ensureBuilderCanvasImageButton = ensureBuilderCanvasImageButton;
}
if (typeof module !== 'undefined' && module.exports) module.exports = ensureBuilderCanvasImageButton;
