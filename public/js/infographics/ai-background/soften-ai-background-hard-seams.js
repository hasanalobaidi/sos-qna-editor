// v3.11.79 — Melts every hard horizontal seam (find-ai-background-hard-seams.js) of a generated plate into its clean
// background: the clean-side row just outside the seam (its real colours, column by column) is stretched over the
// band side as a soft haze — fully opaque at the seam (so the two sides meet without any step) and fading out over
// a wide distance. The clean area itself is not changed; the haze never reaches more than a third of the way to the
// next seam, so the subject in the middle stays clear. Works on the canvas in place; returns the seams it softened.
function softenAiBackgroundHardSeams(canvas, options) {
  const opts = options || {};
  if (!canvas || !canvas.getContext) { console.warn('[QNA] seam softening: canvas missing'); return []; }
  const find = window.QNA && window.QNA.findAiBackgroundHardSeams;
  if (typeof find !== 'function') { console.warn('[QNA] seam softening: finder missing'); return []; }
  const W = canvas.width;
  const H = canvas.height;
  const ctx = canvas.getContext('2d');
  let seams;
  try { seams = find(ctx.getImageData(0, 0, W, H), opts); } catch (error) { console.warn('[QNA] seam check failed', error); return []; }
  if (!seams.length) return [];
  const wanted = Math.max(70, Math.round(H * (opts.feather || 0.085)));
  seams.forEach((seam, index) => {
    const up = seam.clean === 'above';
    // Never haze more than a third of the way to the neighbouring seam (or the far edge).
    const next = up ? (seams[index + 1] ? seams[index + 1].y : H) : (seams[index - 1] ? seams[index - 1].y : 0);
    const feather = Math.max(24, Math.min(wanted, Math.round(Math.abs(next - seam.y) / 3)));
    const sourceY = up ? Math.max(0, seam.y - 9) : Math.min(H - 2, seam.y + 8);
    const from = up ? seam.y - 5 : seam.y + 4; // starts a little inside the clean side (same colour there)
    const haze = document.createElement('canvas');
    haze.width = W;
    haze.height = feather;
    const hctx = haze.getContext('2d');
    // blurred sideways, so thin lines of a decoration (map, pattern) do not become vertical streaks in the haze
    hctx.filter = 'blur(10px)';
    hctx.drawImage(canvas, 0, sourceY, W, 2, -30, -30, W + 60, feather + 60);
    hctx.filter = 'none';
    hctx.globalCompositeOperation = 'destination-in';
    const gradient = up ? hctx.createLinearGradient(0, 0, 0, feather) : hctx.createLinearGradient(0, feather, 0, 0);
    gradient.addColorStop(0, 'rgba(0,0,0,1)');
    gradient.addColorStop(0.12, 'rgba(0,0,0,1)');
    gradient.addColorStop(0.45, 'rgba(0,0,0,0.55)');
    gradient.addColorStop(1, 'rgba(0,0,0,0)');
    hctx.fillStyle = gradient;
    hctx.fillRect(0, 0, W, feather);
    ctx.drawImage(haze, 0, up ? from : from - feather);
  });
  return seams;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.softenAiBackgroundHardSeams = softenAiBackgroundHardSeams;
}
if (typeof module !== 'undefined' && module.exports) module.exports = softenAiBackgroundHardSeams;
