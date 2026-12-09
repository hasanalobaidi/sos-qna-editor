// v3.11.24 — «تلقائي»: how dark is the background under the QNA footer? Draws the background picture as the
// canvas shows it (background-size: cover, centred, on the canvas' white) and measures the average
// luminance of the footer strip (x 209–876, y 1272–1324). Dark (< 0.5) → 'white', otherwise 'anabi'.
// Same-origin pictures only (plates, uploads); anything unreadable → 'anabi' (the default footer).
export async function pickBuilderFooterColor() {
  const layer = document.getElementById('bgLayer');
  const m = layer && /url\(["']?([^"')]+)["']?\)/.exec(getComputedStyle(layer).backgroundImage || '');
  if (!m) return 'anabi';
  try {
    const img = new Image();
    img.src = m[1];
    await img.decode();
    const W = 1080, H = 1350;
    const c = document.createElement('canvas');
    c.width = W; c.height = H;
    const x = c.getContext('2d', { willReadFrequently: true });
    x.fillStyle = '#ffffff';
    x.fillRect(0, 0, W, H);
    const s = Math.max(W / img.naturalWidth, H / img.naturalHeight);
    const w = img.naturalWidth * s, h = img.naturalHeight * s;
    x.drawImage(img, (W - w) / 2, (H - h) / 2, w, h);
    const d = x.getImageData(209, 1272, 667, 52).data;
    let sum = 0;
    const lin = (v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
    for (let i = 0; i < d.length; i += 4) sum += 0.2126 * lin(d[i]) + 0.7152 * lin(d[i + 1]) + 0.0722 * lin(d[i + 2]);
    const luminance = sum / (d.length / 4);
    return Math.sqrt(luminance) < 0.5 ? 'white' : 'anabi';
  } catch (e) {
    console.warn('[QNA] footer colour: background not readable', e);
    return 'anabi';
  }
}
