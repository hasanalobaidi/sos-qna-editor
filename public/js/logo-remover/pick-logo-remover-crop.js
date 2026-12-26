// «إزالة شعار قنا» — which part of the photo goes to Nano Banana (pure, no DOM).
// box = shares { x, y, w, h } of a width × height photo. Returns px: { area (box + a small margin), crop (area + surroundings),
// aspectRatio (nearest one the model supports), imageSize, sendWidth, sendHeight }. The crop is resized to that exact ratio and back.
// wholePhoto: the crop is the full photo, at 2K.
function pickLogoRemoverCrop(box, width, height, padShare, wholePhoto) {
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
  const pad = padShare === undefined ? 0.08 : padShare;
  const padX = Math.max(4, box.w * width * pad);
  const padY = Math.max(4, box.h * height * pad);
  const x0 = Math.floor(clamp(box.x * width - padX, 0, width - 1));
  const y0 = Math.floor(clamp(box.y * height - padY, 0, height - 1));
  const x1 = Math.ceil(clamp((box.x + box.w) * width + padX, x0 + 1, width));
  const y1 = Math.ceil(clamp((box.y + box.h) * height + padY, y0 + 1, height));
  const area = { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
  let w = Math.min(width, Math.max(area.w * 2.2, area.h * 1.3, 512));
  let h = Math.min(height, Math.max(area.h * 2.2, area.w * 1.3, 512));
  if (w / h > 16 / 9) h = Math.min(height, w * 9 / 16);
  if (h / w > 16 / 9) w = Math.min(width, h * 9 / 16);
  w = Math.round(w);
  h = Math.round(h);
  if (wholePhoto) { w = width; h = height; }
  const crop = {
    x: Math.round(clamp(area.x + area.w / 2 - w / 2, 0, width - w)),
    y: Math.round(clamp(area.y + area.h / 2 - h / 2, 0, height - h)),
    w, h
  };
  const ratios = [['1:1', 1], ['4:3', 4 / 3], ['3:4', 3 / 4], ['3:2', 1.5], ['2:3', 2 / 3], ['16:9', 16 / 9], ['9:16', 9 / 16]];
  const best = ratios.reduce((a, b) => (Math.abs(Math.log(b[1] / (w / h))) < Math.abs(Math.log(a[1] / (w / h))) ? b : a));
  const imageSize = wholePhoto || Math.max(w, h) > 1200 ? '2K' : '1K';
  const side = imageSize === '2K' ? 2048 : 1024;
  return { area, crop, aspectRatio: best[0], imageSize, sendWidth: Math.round(side * Math.sqrt(best[1])), sendHeight: Math.round(side / Math.sqrt(best[1])) };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.pickLogoRemoverCrop = pickLogoRemoverCrop;
}
if (typeof module !== 'undefined' && module.exports) module.exports = pickLogoRemoverCrop;
