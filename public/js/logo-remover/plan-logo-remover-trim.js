// Helium chat — which part of a photo stays when big empty areas (sky, wall, ceiling, ground, street) are cut off (pure; v3.14.223, Hasan).
// request: { aspectRatio, crop, keep, sides } — crop = the frame Helium proposes, keep = everything important, both shares { x, y, w, h }.
// The frame always contains keep and grows inside the real photo towards the ratio, so as little as possible has to be added by AI.
// Returns { x, y, w, h (px), done (the ratio is reached) } or null = nothing worth cutting.
function planLogoRemoverTrim(width, height, request) {
  const { crop, keep } = request;
  if (!crop || !keep) return null;
  const [a, b] = String(request.aspectRatio || '4:3').split(':').map(Number);
  const ratio = a > 0 && b > 0 ? a / b : 4 / 3;
  const x0 = Math.max(0, Math.floor(Math.min(crop.x, keep.x) * width));
  const y0 = Math.max(0, Math.floor(Math.min(crop.y, keep.y) * height));
  const x1 = Math.min(width, Math.ceil(Math.max(crop.x + crop.w, keep.x + keep.w) * width));
  const y1 = Math.min(height, Math.ceil(Math.max(crop.y + crop.h, keep.y + keep.h) * height));
  if (!(x1 > x0 && y1 > y0)) return null;
  // smallest frame of the ratio around it, not smaller than the post is wide (1080 px)
  const wide = Math.max(x1 - x0, (y1 - y0) * ratio, Math.min(width, 1080));
  let w = Math.min(width, Math.round(wide));
  let h = Math.min(height, Math.round(wide / ratio));
  // only cut (sides = []): when the ratio leaves most of the empty area in, the shape may differ from it
  if (request.sides && !request.sides.length && w * h > width * height * 0.75) {
    w = Math.max(x1 - x0, Math.min(width, 1080));
    h = y1 - y0;
  }
  if (w * h > width * height * 0.92) return null;
  const place = (from, to, size, full) => Math.max(0, Math.min(full - size, Math.round((from + to - size) / 2)));
  return { x: place(x0, x1, w, width), y: place(y0, y1, h, height), w, h, done: Math.abs(Math.log(w / h / ratio)) < 0.01 };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.planLogoRemoverTrim = planLogoRemoverTrim;
}
if (typeof module !== 'undefined' && module.exports) module.exports = planLogoRemoverTrim;
