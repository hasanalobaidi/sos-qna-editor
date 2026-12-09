import { getUploadPhotoHintText } from './get-upload-photo-hint-text.js';

// v3.14.98 — A note «اضغط هنا لرفع الصورة / الصور» over the photo frame of a generated template while the frame
// still shows the grey sample photo (New Post Template, Doha Forum). It is a DOM element laid over the preview
// canvas, so it is never part of an export; clicking it opens the editor's photo picker (#fileInput).
// `slot` = { x, y, width, height, empty } in canvas px (canvas.qnaImageSlot from compose-generated-post-canvas.js).
export function renderUploadPhotoHint(stage, slot, lang) {
  const old = stage.querySelector('.qna-upload-photo-hint');
  if (old) old.remove();
  if (!slot || !slot.empty || !(slot.width > 0)) return;
  // Never in an export page (the server renders with renderMode=1).
  if (typeof location !== 'undefined' && /[?&]renderMode=1\b/.test(location.search)) return;
  stage.style.position = stage.style.position || 'relative';
  const hint = document.createElement('button');
  hint.type = 'button';
  hint.className = 'qna-upload-photo-hint';
  hint.textContent = getUploadPhotoHintText(lang);
  hint.dir = /^ar/i.test(String(lang || 'ar')) ? 'rtl' : 'ltr';
  hint.style.cssText = [
    'position:absolute', `left:${slot.x + slot.width / 2}px`, `top:${slot.y + slot.height / 2}px`,
    'transform:translate(-50%,-50%)', 'padding:22px 44px', 'border-radius:60px', 'border:3px solid #8A1538',
    'background:rgba(255,255,255,0.94)', 'color:#8A1538', "font:600 40px 'DINNextArabic-Medium','DINNextArabic-Bold',sans-serif",
    'white-space:nowrap', 'cursor:pointer', 'box-shadow:0 6px 24px rgba(0,0,0,0.12)', 'z-index:5'
  ].join(';');
  hint.addEventListener('click', event => {
    event.stopPropagation();
    try {
      const input = window.parent && window.parent.document && window.parent.document.getElementById('fileInput');
      if (input) input.click();
    } catch (_) { /* preview opened on its own */ }
  });
  hint.addEventListener('pointerdown', event => event.stopPropagation());
  hint.addEventListener('mousedown', event => event.stopPropagation());
  stage.appendChild(hint);
  // Long wording (German, Russian) on a narrow frame: shrink until it fits inside 90 % of the frame.
  let size = 40;
  while (hint.offsetWidth > slot.width * 0.9 && size > 20) {
    size -= 2;
    hint.style.fontSize = `${size}px`;
    hint.style.padding = `${Math.round(size * 0.55)}px ${Math.round(size * 1.1)}px`;
  }
}
