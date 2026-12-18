// Only regular builder photo frames; actual portraits keep their existing circle/cutout controls.
function renderBuilderPhotoControls(parts) {
  if (window.state?.template !== 'infographic-builder') return;
  const QNA = window.QNA || {};
  if (typeof QNA.renderBuilderPortraitOffsetX !== 'function') { console.warn('[QNA] regular image X control helper missing'); return; }
  for (const part of parts || []) for (const im of part?.images || []) {
    if (im.kind !== 'photo') continue;
    const input = document.getElementById('info_image_' + im.key);
    const box = input?.closest('.dropzone')?.parentElement;
    if (!box) { console.warn('[QNA] regular image controls missing', im.key); continue; }
    box.classList.add('qna-builder-regular-image');
    // Reuse the same X offset slider/value pipeline as the circle, without portrait-style options.
    QNA.renderBuilderPortraitOffsetX?.(im.key);
  }
}
if (typeof window !== 'undefined') { window.QNA ||= {}; window.QNA.renderBuilderPhotoControls = renderBuilderPhotoControls; }
