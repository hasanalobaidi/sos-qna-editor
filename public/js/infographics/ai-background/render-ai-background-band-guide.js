// v3.10.84 — Before anything is generated, the preview shows WHERE the image will be and HOW TALL
// («ارتفاع الصورة» + «موضع الصورة»), so the slider visibly does something (Hasan: it looked dead).
// A 4:5 drawing: the clean colour for the text area, and the image band as a maroon-tinted striped
// area with a dashed edge and the label «مكان الصورة · 38%». Never saved — preview only.
// options: { band (0.2–0.6), position ('bottom' | 'middle' | 'top'), backdropHex?, width?, height? }
// Returns a PNG data URL.
function renderAiBackgroundBandGuide(options) {
  const opts = options || {};
  const W = opts.width || 540;
  const H = opts.height || 675;
  const band = Math.max(0.2, Math.min(0.6, Number(opts.band) || 1 / 3));
  const position = opts.position === 'top' || opts.position === 'middle' ? opts.position : 'bottom';
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = /^#[0-9a-f]{6}$/i.test(String(opts.backdropHex || '')) ? opts.backdropHex : '#E9E9E9';
  ctx.fillRect(0, 0, W, H);
  const bandH = H * band;
  const top = position === 'top' ? 0 : (position === 'middle' ? (H - bandH) / 2 : H - bandH);
  ctx.fillStyle = 'rgba(138, 21, 56, 0.16)';
  ctx.fillRect(0, top, W, bandH);
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, top, W, bandH);
  ctx.clip();
  ctx.strokeStyle = 'rgba(138, 21, 56, 0.18)';
  ctx.lineWidth = 6;
  for (let i = -H; i < W + H; i += 26) {
    ctx.beginPath();
    ctx.moveTo(i, top + bandH);
    ctx.lineTo(i + bandH, top);
    ctx.stroke();
  }
  ctx.restore();
  ctx.setLineDash([10, 8]);
  ctx.strokeStyle = '#8A1538';
  ctx.lineWidth = 2;
  if (top > 0) { ctx.beginPath(); ctx.moveTo(0, top); ctx.lineTo(W, top); ctx.stroke(); }
  if (top + bandH < H) { ctx.beginPath(); ctx.moveTo(0, top + bandH); ctx.lineTo(W, top + bandH); ctx.stroke(); }
  ctx.setLineDash([]);
  ctx.fillStyle = '#8A1538';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.direction = 'rtl';
  ctx.font = 'bold 26px "DIN Next LT Arabic", Tahoma, sans-serif';
  ctx.fillText(`مكان الصورة · ${Math.round(band * 100)}%`, W / 2, top + bandH / 2);
  // v3.11.00 (Hasan): no «مساحة النص» label — the middle of the clean area holds the start buttons.
  return canvas.toDataURL('image/png');
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.renderAiBackgroundBandGuide = renderAiBackgroundBandGuide;
}
if (typeof module !== 'undefined' && module.exports) module.exports = renderAiBackgroundBandGuide;
