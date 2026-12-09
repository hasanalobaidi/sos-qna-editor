// Shifts the speaker portrait up or down inside the أنابي shape of الإحاطة الأسبوعية.
//
// Writes a CSS custom property rather than style.transform, because «حجم الصورة»
// owns the scale on the same element — the stylesheet composes the two:
//   transform: translateY(var(--qna-offset-y)) scale(var(--qna-scale));
// The translate is applied AFTER the scale, so the nudge is a plain pixel distance
// that does not grow with the zoom.
//
// The crop does not move: the lower half of the shape stays the picture frame, so
// shifting the photo down simply feeds more of it past the base of the half circle.
export function setWeeklyImageOffsetY(value) {
  const image = document.getElementById('speakerImage');
  if (!image) return;
  const px = Number(value);
  image.style.setProperty('--qna-offset-y', (Number.isFinite(px) ? px : 0) + 'px');
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.setImageOffsetY = setWeeklyImageOffsetY;
  if (window.QNA._imageOffsetY !== undefined) setWeeklyImageOffsetY(window.QNA._imageOffsetY);
}
