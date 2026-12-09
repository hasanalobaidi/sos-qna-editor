// Shifts the portrait up or down inside the collar, in pixels. 0 = untouched.
//
// Applied after the scale (style.css composes the transform), so the nudge is a
// plain pixel distance that does not grow with the zoom: 40px is 40px at 100% and
// at 250%.
export function setImageOffset(value) {
  const img = document.getElementById('speakerImage');
  if (!img) return;
  const px = Number(value);
  img.style.setProperty('--qna-offset-y', (Number.isFinite(px) ? px : 0) + 'px');
}
