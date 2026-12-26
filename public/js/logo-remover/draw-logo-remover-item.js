// «إزالة شعار قنا» — draws a photo with its patches (or the original only) on a new canvas.
// options: { original, region: { x, y, w, h } px (default: all), width, height (output px), maxSide, colorSpace (default sRGB) }
function drawLogoRemoverItem(item, options) {
  const opts = options || {};
  const region = opts.region || { x: 0, y: 0, w: item.width, h: item.height };
  const scale = opts.maxSide ? Math.min(1, opts.maxSide / Math.max(region.w, region.h)) : 1;
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, opts.width || Math.round(region.w * scale));
  canvas.height = Math.max(1, opts.height || Math.round(region.h * scale));
  const ctx = canvas.getContext('2d', { willReadFrequently: Boolean(opts.region), colorSpace: opts.colorSpace || 'srgb' });
  ctx.imageSmoothingQuality = 'high';
  const sx = canvas.width / region.w;
  const sy = canvas.height / region.h;
  ctx.drawImage(item.image, region.x, region.y, region.w, region.h, 0, 0, canvas.width, canvas.height);
  if (!opts.original) {
    item.patches.forEach((one) => (one.parts || [one]).forEach((patch) => { // an extended photo has one part per added strip
      ctx.drawImage(patch.canvas, (patch.x - region.x) * sx, (patch.y - region.y) * sy, patch.canvas.width * sx, patch.canvas.height * sy);
    }));
  }
  return canvas;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.drawLogoRemoverItem = drawLogoRemoverItem;
}
if (typeof module !== 'undefined' && module.exports) module.exports = drawLogoRemoverItem;
