// v3.10.70 — Builds the final Instagram plate (1080×1350, 4:5) in the browser:
//  • upper two thirds: clean and empty — the light paper texture («خلفية موحدة»), tinted with the
//    light colour the editor picked (grey / blue / green / beige…), so black and dark text stay clear;
//  • the image band (default the lower third): the AI scene, scaled to fill the band edge to edge and
//    faded softly into the clean colour wherever it meets it — no hard line. Nothing of the scene is
//    ever drawn outside the band.
//  • v3.10.75 position: 'bottom' (default, clean area above), 'top' (clean area below),
//    'middle' (clean areas above and below, both edges faded). band = the image's share of the height.
// options: { sceneSrc, backdropHex? (null = texture as it is), band (0.2–0.6, default 1/3), position?,
//            saturation? (0–2, 1 = unchanged; v3.10.76, scene only), zoom (1–1.6), fade (0.1–0.7 of the band), offsetY (px, + moves the scene down; clamped
//            since v3.10.74 so the scene always reaches the bottom edge — never an empty strip below),
//            textureSrc?, width?, height?, type?, quality? }
// v3.10.77: layout 'full' = the model painted the whole 4:5 background (subject + clean area);
// it is only fitted to 1080×1350 (cover, centred) with the saturation — no mask, no cut.
// Resolves to a data URL (JPEG by default).
async function compositeAiBackgroundPlate(options) {
  const opts = options || {};
  const QNA = window.QNA || {};
  // v3.10.84: «صورة كاملة» goes to the resizer so «ارتفاع الصورة» keeps working after generation.
  if (opts.layout === 'full' && typeof QNA.compositeFullAiBackgroundPlate === 'function') return QNA.compositeFullAiBackgroundPlate(opts);
  const W = opts.width || 1080;
  const H = opts.height || 1350;
  const textureSrc = opts.textureSrc || '/sos-qna-editor/images/infographics-backgrounds/infographics%20BG.png';
  const [texture, scene] = await Promise.all([QNA.loadImageElement(textureSrc), QNA.loadImageElement(opts.sceneSrc)]);

  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (opts.layout === 'full') {
    const fScale = Math.max(W / scene.naturalWidth, H / scene.naturalHeight);
    const fw = scene.naturalWidth * fScale;
    const fh = scene.naturalHeight * fScale;
    const fullSaturation = Math.max(0, Math.min(2, Number(opts.saturation) >= 0 ? Number(opts.saturation) : 1));
    ctx.imageSmoothingQuality = 'high';
    if (fullSaturation !== 1) ctx.filter = `saturate(${fullSaturation})`;
    ctx.drawImage(scene, (W - fw) / 2, (H - fh) / 2, fw, fh);
    ctx.filter = 'none';
    return canvas.toDataURL(opts.type || 'image/jpeg', opts.quality || 0.92);
  }
  const tScale = Math.max(W / texture.naturalWidth, H / texture.naturalHeight);
  const tw = texture.naturalWidth * tScale;
  const th = texture.naturalHeight * tScale;
  if (opts.backdropHex) {
    ctx.fillStyle = opts.backdropHex;
    ctx.fillRect(0, 0, W, H);
    ctx.globalCompositeOperation = 'overlay';
    ctx.globalAlpha = 0.5;
    ctx.drawImage(texture, (W - tw) / 2, (H - th) / 2, tw, th);
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;
  } else {
    ctx.drawImage(texture, (W - tw) / 2, (H - th) / 2, tw, th);
  }

  const band = Math.max(0.2, Math.min(0.6, Number(opts.band) || 1 / 3));
  const zoom = Math.max(1, Math.min(2, Number(opts.zoom) || 1));
  const fade = Math.max(0.05, Math.min(0.8, Number(opts.fade) || 0.35));
  const position = opts.position === 'top' || opts.position === 'middle' ? opts.position : 'bottom';
  const bandH = H * band;
  const bandTop = position === 'top' ? 0 : (position === 'middle' ? (H - bandH) / 2 : H - bandH);
  const bandBottom = bandTop + bandH;
  const fit = Math.max(W / scene.naturalWidth, bandH / scene.naturalHeight) * zoom;
  const sw = scene.naturalWidth * fit;
  const sh = scene.naturalHeight * fit;
  const sx = (W - sw) / 2;
  // The scene always covers the whole band: its bottom never rises above the band's bottom edge
  // (v3.10.74 — no empty strip under the image) and its top never drops below the band's top.
  const lowest = bandBottom - sh;
  const sy = Math.max(lowest, Math.min(lowest + (Number(opts.offsetY) || 0), bandTop));

  const layer = document.createElement('canvas');
  layer.width = W;
  layer.height = H;
  const lctx = layer.getContext('2d');
  lctx.imageSmoothingQuality = 'high';
  const saturation = Math.max(0, Math.min(2, Number(opts.saturation) >= 0 ? Number(opts.saturation) : 1));
  if (saturation !== 1) lctx.filter = `saturate(${saturation})`;
  lctx.drawImage(scene, sx, sy, sw, sh);
  lctx.filter = 'none';
  lctx.globalCompositeOperation = 'destination-in';
  // Soft edge only where the image meets the clean area (canvas edges stay sharp).
  const edge = bandH * (position === 'middle' ? Math.min(fade, 0.5) : fade);
  const fadeTop = position !== 'top';
  const fadeBottom = position !== 'bottom';
  const gradient = lctx.createLinearGradient(0, bandTop, 0, bandBottom);
  const e = edge / bandH;
  gradient.addColorStop(0, fadeTop ? 'rgba(0,0,0,0)' : 'rgba(0,0,0,1)');
  gradient.addColorStop(Math.min(e, 1), 'rgba(0,0,0,1)');
  gradient.addColorStop(Math.max(1 - e, Math.min(e, 1)), 'rgba(0,0,0,1)');
  gradient.addColorStop(1, fadeBottom ? 'rgba(0,0,0,0)' : 'rgba(0,0,0,1)');
  lctx.fillStyle = gradient;
  lctx.fillRect(0, bandTop, W, bandH);
  lctx.globalCompositeOperation = 'destination-out';
  lctx.fillStyle = '#000';
  if (bandTop > 0) lctx.fillRect(0, 0, W, bandTop);
  if (bandBottom < H) lctx.fillRect(0, bandBottom, W, H - bandBottom);

  ctx.drawImage(layer, 0, 0);
  return canvas.toDataURL(opts.type || 'image/jpeg', opts.quality || 0.92);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.compositeAiBackgroundPlate = compositeAiBackgroundPlate;
}
if (typeof module !== 'undefined' && module.exports) module.exports = compositeAiBackgroundPlate;
