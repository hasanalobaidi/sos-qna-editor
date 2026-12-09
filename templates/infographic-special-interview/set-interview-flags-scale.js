// Sizes the second image (الصورة الثانية) inside its frame. 100 = untouched.
// Centre origin: this slot holds a free-standing picture rather than a cut-out
// figure, so it should grow about its middle.
export function setInterviewFlagsScale(value) {
  const image = document.querySelector('.flags img');
  if (!image) return;
  const percent = Number(value);
  const scale = Number.isFinite(percent) && percent > 0 ? percent / 100 : 1;
  image.style.transformOrigin = 'center center';
  image.style.transform = scale === 1 ? '' : 'scale(' + scale + ')';
}
