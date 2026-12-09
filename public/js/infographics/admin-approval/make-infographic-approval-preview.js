// v3.11.99 — Turns an exported picture into the small BLURRED copy other users see in the archive's «⏳ قيد المعالجة»:
// shrunk to 18 px wide, then drawn back to 216 px with smoothing (plus a canvas blur where the browser has it), so no
// text or face can be read or recovered. Resolves a JPEG Blob, or null when the picture cannot be read.
async function makeInfographicApprovalPreview(blob) {
  if (!blob) { console.warn('[QNA] approval preview: picture missing'); return null; }
  const url = URL.createObjectURL(blob);
  try {
    const img = await new Promise((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = () => reject(new Error('unreadable picture'));
      image.src = url;
    });
    const ratio = (img.naturalHeight || 1350) / (img.naturalWidth || 1080);
    const tiny = document.createElement('canvas');
    tiny.width = 18;
    tiny.height = Math.max(1, Math.round(18 * ratio));
    tiny.getContext('2d').drawImage(img, 0, 0, tiny.width, tiny.height);
    const out = document.createElement('canvas');
    out.width = 216;
    out.height = Math.round(216 * ratio);
    const ctx = out.getContext('2d');
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    if ('filter' in ctx) ctx.filter = 'blur(6px)';
    ctx.drawImage(tiny, -12, -12, out.width + 24, out.height + 24);
    return await new Promise((resolve) => out.toBlob((b) => resolve(b), 'image/jpeg', 0.7));
  } catch (error) {
    console.warn('[QNA] approval preview failed:', error);
    return null;
  } finally {
    URL.revokeObjectURL(url);
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.makeInfographicApprovalPreview = makeInfographicApprovalPreview;
}
if (typeof module !== 'undefined' && module.exports) module.exports = makeInfographicApprovalPreview;
