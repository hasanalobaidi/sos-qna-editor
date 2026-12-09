// v3.14.55 — «الأمير ومعاليه والعائلة الحاكمة» (amir-post, العنابي): a TALL picture is shown whole.
//
// Before: the frame was always 1002px wide (× picture-size slider) and its height came from the
// picture, capped at 900px by the editor so the headline keeps its room. A portrait picture hit
// the cap and `object-fit: cover` cut its top and bottom away.
//
// Now: when the picture is taller than the full-height frame, the frame becomes NARROWER, exactly
// as wide as the picture needs at the FULL frame height (900px × «حجم الصورة»), centred. At full
// height nothing is cropped and the headline room is unchanged.
// «ارتفاع الإطار» does NOT change that width (Hasan, 17 Nov): lowering the frame height keeps the
// narrowed width and crops the picture top and bottom, like the normal frame. «حجم الصورة» is the
// slider that shrinks the whole picture.
// A normal (landscape) picture keeps the default 1002px width — this function then only undoes
// an earlier narrowing.
//
// Main post only: the secondary post has its own fixed centred layout.
// Called at the end of setPhotoFrame, setImagePosition (also runs when a picture finishes loading)
// and when the picture is removed.
window.QNA = window.QNA || {};
window.QNA.fitAmirFrameWidthToTallImage = function() {
  const wrap = document.getElementById('photoWrap');
  const photo = document.getElementById('userPhoto');
  if (!wrap || !photo) { console.warn('[QNA] fitAmirFrameWidthToTallImage: #photoWrap or #userPhoto missing'); return; }
  // The default width the frame would have WITHOUT this fix: 1002 × the picture-size slider
  // (same formula as setPhotoFrame). Read from the slider value, never from --photo-width,
  // because --photo-width may already be the narrowed value.
  const hasHeight = wrap.style.getPropertyValue('--photo-height') !== '';
  const scale = Math.max(0.1, (parseFloat(window.QNA.currentPicScale) || 100) / 100);
  const baseWidth = hasHeight ? Math.round(1002 * scale) : 1002;
  const restore = function() {
    if (wrap.dataset.tallImageFit !== '1') return;
    delete wrap.dataset.tallImageFit;
    if (hasHeight) {
      wrap.style.setProperty('--photo-width', baseWidth + 'px');
      wrap.style.setProperty('--photo-left', Math.round((1080 - baseWidth) / 2) + 'px');
    } else {
      wrap.style.removeProperty('--photo-width');
      wrap.style.removeProperty('--photo-left');
    }
  };
  const imgW = photo.naturalWidth;
  const imgH = photo.naturalHeight;
  if (window.isSecondary || wrap.classList.contains('no-image') || !imgW || !imgH) { restore(); return; }
  // v3.14.56: «عرض الإطار الافتراضي» is on → keep the default width (setFrameDefaultWidth).
  if (window.QNA.frameDefaultWidth) { restore(); return; }
  // Full frame height = the editor's cap for this template (meta.json heightMax / photoHeightMax
  // 900) × «حجم الصورة». The width comes from THIS height, not from the current «ارتفاع الإطار».
  const fullHeight = 900 * scale;
  // Even width, rounded UP: never narrower than the picture (no side gaps), at most 1px wider
  // (cover then trims under a pixel of height, invisible under the 4px border).
  const pictureWidth = 2 * Math.ceil((fullHeight * imgW / imgH) / 2);
  // Minimum width (Hasan, 17 Nov): 65% of the 1080px post = 702px (× «حجم الصورة»). A narrower
  // picture gets this width and is cropped a little top/bottom instead of becoming a thin strip.
  const minWidth = 2 * Math.round((1080 * 0.65 * scale) / 2);
  const fitWidth = Math.max(pictureWidth, minWidth);
  if (fitWidth >= baseWidth) { restore(); return; }
  wrap.dataset.tallImageFit = '1';
  wrap.style.setProperty('--photo-width', fitWidth + 'px');
  wrap.style.setProperty('--photo-left', Math.round((1080 - fitWidth) / 2) + 'px');
  // setImagePosition shifts a wide picture with translateY. Here the frame is never narrower than
  // the picture's shape (current height <= full height), so that shift would only open a gap;
  // «موضع الصورة» still pans up/down through object-position when the height is lowered.
  photo.style.transform = '';
};
// This file loads after the page's own script, so a picture can already have finished loading
// (its onload ran before this function existed). Run once now, and on every later load.
window.QNA.fitAmirFrameWidthToTallImage();
if (document.getElementById('userPhoto')) document.getElementById('userPhoto').addEventListener('load', window.QNA.fitAmirFrameWidthToTallImage);
