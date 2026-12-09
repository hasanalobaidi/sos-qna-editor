// Sizes the speaker portrait inside the أنابي shape of الإحاطة الأسبوعية.
//
// 100 = the size the photo had before «حجم الصورة» existed, so an unset value
// renders exactly as it always did. The origin is the TOP edge on purpose: the
// shape is only 154px tall, so a portrait contained in it comes out full-length
// and tiny and has to be scaled up. Growing from the top keeps the head where it
// is - never cut - and pushes the lower body down past the base of the half
// circle, which is where the lower-half frame cuts it.
//
// Writes a CSS custom property rather than style.transform, because «موضع الصورة»
// owns the vertical offset on the same element; the stylesheet composes the two.
//
// This template is a single self-contained HTML file with an inline window.QNA, so
// the function attaches itself and then re-applies any value that arrived before
// this module finished loading (window.QNA._imageScale).
export function setWeeklyImageScale(value) {
  const image = document.getElementById('speakerImage');
  if (!image) return;
  const percent = Number(value);
  const scale = Number.isFinite(percent) && percent > 0 ? percent / 100 : 1;
  image.style.setProperty('--qna-scale', String(scale));
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.setImageScale = setWeeklyImageScale;
  if (window.QNA._imageScale !== undefined) setWeeklyImageScale(window.QNA._imageScale);
}
