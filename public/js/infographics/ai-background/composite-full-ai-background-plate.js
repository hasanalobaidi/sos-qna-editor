// «صورة كاملة» plate and the «ارتفاع الصورة» slider after generation.
// v3.10.90 (Hasan): the slider must NOT crop or reduce the background — it controls the generated picture
// VERTICALLY ONLY. The picture always keeps its full size (cover, 1080 wide, nothing blurred at the sides).
// The model drew the subject `genBand` of the height (measured); the slider value `band` sets where the
// subject starts:
//   bottom → band lower than genBand moves the picture DOWN by (genBand − band) × height (at most 35 % of the
//            subject height); it never moves up
//            (that would leave empty space below), so a value above genBand keeps the picture as drawn;
//   top    → the same upwards;
//   middle → the picture stays as drawn.
// The strip the move opens (above for «أسفل», below for «أعلى») is the picture's OWN clean colour: its edge
// rows are stretched over it and the picture's edge fades into them — no line, no foreign colour.
// options: { sceneSrc, band, genBand, position, saturation?, width?, height?, type?, quality? }
// (backdropHex / textureSrc are accepted for compatibility and not used.) Resolves to a data URL.
async function compositeFullAiBackgroundPlate(options) {
  const opts = options || {};
  const QNA = window.QNA || {};
  const W = opts.width || 1080;
  const H = opts.height || 1350;
  const scene = await QNA.loadImageElement(opts.sceneSrc);
  const nw = scene.naturalWidth;
  const nh = scene.naturalHeight;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingQuality = 'high';

  const genBand = Math.max(0.1, Math.min(0.95, Number(opts.genBand) || Number(opts.band) || 1 / 3));
  const band = Math.max(0.1, Math.min(0.95, Number(opts.band) || genBand));
  const position = opts.position === 'top' || opts.position === 'middle' ? opts.position : 'bottom';
  const cover = Math.max(W / nw, H / nh);
  const dw = nw * cover;
  const dh = nh * cover;
  const x = (W - dw) / 2;
  const baseY = (H - dh) / 2;
  // Vertical move only; never towards the anchored edge (no empty space there).
  // Capped at 35 % of the subject's own height, so only foreground (water, ground) can leave the frame —
  // the main subject is never pushed out.
  const shift = position === 'middle' ? 0 : Math.min(genBand * H * 0.35, Math.max(0, (genBand - band) * H));
  const y = position === 'bottom' ? baseY + shift : (position === 'top' ? baseY - shift : baseY);
  const saturation = Math.max(0, Math.min(2, Number(opts.saturation) >= 0 ? Number(opts.saturation) : 1));
  const saturate = saturation !== 1 ? `saturate(${saturation})` : '';

  if (shift > 0) {
    // The opened strip: the picture's own edge rows stretched over it (slightly blurred), so it is the same
    // clean colour as the picture's empty area.
    const edgeRows = Math.max(2, Math.round(nh * 0.03));
    ctx.filter = `blur(${Math.round(W * 0.01)}px) ${saturate}`.trim();
    // It reaches past the picture's faded edge, so nothing transparent is ever left.
    const reach = Math.min(dh * 0.1, 140) + 20;
    if (position === 'bottom') ctx.drawImage(scene, 0, 0, nw, edgeRows, x - 20, -20, dw + 40, y + 20 + reach);
    else ctx.drawImage(scene, 0, nh - edgeRows, nw, edgeRows, x - 20, y + dh - reach, dw + 40, H - (y + dh - reach) + 20);
    ctx.filter = 'none';
  }
  const layer = document.createElement('canvas');
  layer.width = W;
  layer.height = H;
  const lctx = layer.getContext('2d');
  lctx.imageSmoothingQuality = 'high';
  if (saturate) lctx.filter = saturate;
  lctx.drawImage(scene, x, y, dw, dh);
  lctx.filter = 'none';
  if (shift > 0) {
    // Fade the moved edge of the picture into the strip.
    lctx.globalCompositeOperation = 'destination-out';
    const fade = Math.min(dh * 0.1, 140);
    const fromY = position === 'bottom' ? y : y + dh;
    const toY = position === 'bottom' ? y + fade : y + dh - fade;
    const gradient = lctx.createLinearGradient(0, fromY, 0, toY);
    gradient.addColorStop(0, 'rgba(0,0,0,1)');
    gradient.addColorStop(1, 'rgba(0,0,0,0)');
    lctx.fillStyle = gradient;
    lctx.fillRect(0, Math.min(fromY, toY), W, fade);
    lctx.globalCompositeOperation = 'source-over';
  }
  ctx.drawImage(layer, 0, 0);
  // v3.11.79 (Hasan): a picture pasted as a strip (hard straight edges on the clean background) is melted into it
  QNA.softenAiBackgroundHardSeams?.(canvas);
  return canvas.toDataURL(opts.type || 'image/jpeg', opts.quality || 0.92);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.compositeFullAiBackgroundPlate = compositeFullAiBackgroundPlate;
}
if (typeof module !== 'undefined' && module.exports) module.exports = compositeFullAiBackgroundPlate;
