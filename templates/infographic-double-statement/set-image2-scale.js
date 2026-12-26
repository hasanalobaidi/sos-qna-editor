// Scales the second official's portrait inside its circle (100 = original size).
export function setImage2Scale(value) {
  const img = document.getElementById('speakerImage2');
  if (!img) return;
  const percent = Number(value);
  const scale = Number.isFinite(percent) && percent > 0 ? percent / 100 : 1;
  // bottom origin: the cut-out stays standing on the collar as it grows.
  img.style.transformOrigin = 'center bottom';
  img.style.transform = scale === 1 ? '' : 'scale(' + scale + ')';
}
