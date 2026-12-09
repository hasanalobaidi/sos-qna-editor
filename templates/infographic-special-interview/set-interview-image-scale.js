// Sizes the speaker portrait inside its arch. 100 = the size the photo had before
// «حجم الصورة» existed, so an unset value renders exactly as it always did.
// The origin is the bottom edge: a background-removed cut-out stays standing on the
// arch's baseline as it grows instead of drifting out of the frame.
export function setInterviewImageScale(value) {
  const image = document.getElementById('speakerImage');
  if (!image) return;
  const percent = Number(value);
  const scale = Number.isFinite(percent) && percent > 0 ? percent / 100 : 1;
  image.style.transformOrigin = 'center bottom';
  image.style.transform = scale === 1 ? '' : 'scale(' + scale + ')';
}
