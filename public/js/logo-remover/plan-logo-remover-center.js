// Helium chat — «ضع الشخص وسط الصورة» (pure; v3.14.225, Hasan): the frame that puts request.center (share of the width) in its middle.
// The far side is cut off, and what the photo does not have on the near side is added by AI afterwards. Full height, unless the photo is
// taller than the shape: then crop + keep (shares) decide which part of the height stays.
// Returns { x, y, w, h (the part of the photo that stays, px), sides, split (share of the first side) } or null = it is in the middle already.
function planLogoRemoverCenter(width, height, request) {
  const [a, b] = String(request.aspectRatio || '4:3').split(':').map(Number);
  const ratio = a > 0 && b > 0 ? a / b : 4 / 3;
  let y = 0;
  let h = height;
  const boxes = [request.crop, request.keep].filter(Boolean);
  if (width / height < ratio && boxes.length) {
    const top = Math.min(...boxes.map((box) => box.y)) * height;
    const bottom = Math.max(...boxes.map((box) => box.y + box.h)) * height;
    h = Math.min(height, Math.round(Math.max(bottom - top, width / ratio)));
    y = Math.max(0, Math.min(height - h, Math.round((top + bottom - h) / 2)));
  }
  const full = Math.round(h * ratio);
  const left = Math.round(request.center * width - full / 2); // left edge of the new frame; negative = missing there
  const missing = { left: Math.max(0, -left), right: Math.max(0, left + full - width) };
  if (Math.abs(left) < full * 0.02 && Math.abs(left + full - width) < full * 0.02 && h > height * 0.98) return null;
  ['left', 'right'].forEach((side) => { if (missing[side] < full * 0.01) missing[side] = 0; });
  const x = Math.max(0, left);
  const sides = ['left', 'right'].filter((side) => missing[side]);
  return { x, y, w: Math.min(width, left + full) - x, h, sides, split: sides.length === 2 ? missing.left / (missing.left + missing.right) : 0.5 };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.planLogoRemoverCenter = planLogoRemoverCenter;
}
if (typeof module !== 'undefined' && module.exports) module.exports = planLogoRemoverCenter;
