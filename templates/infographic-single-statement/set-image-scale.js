// Sizes the portrait inside the collar. 100 = the size the photo had before
// «حجم الصورة» existed, so an unset value renders exactly as it always did.
//
// Writes a CSS custom property rather than style.transform, because «موضع الصورة»
// owns the vertical offset on the same element; style.css composes the two with
// a bottom origin, so the cut-out stays standing on the collar as it grows.
export function setImageScale(value) {
  const img = document.getElementById('speakerImage');
  if (!img) return;
  const percent = Number(value);
  const scale = Number.isFinite(percent) && percent > 0 ? percent / 100 : 1;
  img.style.setProperty('--qna-scale', String(scale));
}
