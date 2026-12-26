// v3.14.243 (Hasan, 2026-12-23: «website posts … allowed size and be in jpg only», «max size can be 1.49 mb jpg»).
// The QNA website refuses any picture over 1.5 MB («Validation Error: Media item exceeds size limit: 1.5 MB»), and a
// 1200x900 PNG export is often 1.7–2 MB. This turns any image blob into a JPG of at most 1,490,000 bytes: transparent
// parts on white, the highest quality that fits (binary search), and only if even the lowest quality is too big, a
// smaller picture. Resolves to the JPG blob; throws when the picture cannot be read. One function per file (QNA rule).
window.QNA = window.QNA || {};

window.QNA.convertImageBlobToWebsiteJpeg = async function convertImageBlobToWebsiteJpeg(blob, options) {
  const maxBytes = (options && options.maxBytes) || 1490000;
  if (!blob) throw new Error('No picture to convert');
  const url = URL.createObjectURL(blob);
  let image;
  try {
    image = await new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error('The picture could not be read'));
      img.src = url;
    });
  } finally {
    URL.revokeObjectURL(url);
  }
  const encode = (scale, quality) => new Promise((resolve, reject) => {
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
    canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
    canvas.toBlob((out) => (out ? resolve(out) : reject(new Error('JPG encoding failed'))), 'image/jpeg', quality);
  });
  for (const scale of [1, 0.9, 0.8, 0.7, 0.6, 0.5]) {
    const best = await encode(scale, 0.95);
    if (best.size <= maxBytes) return best;
    let low = 0.5;
    let lowBlob = await encode(scale, low);
    if (lowBlob.size > maxBytes) continue;
    let high = 0.95;
    for (let step = 0; step < 6; step++) {
      const mid = (low + high) / 2;
      const midBlob = await encode(scale, mid);
      if (midBlob.size <= maxBytes) { low = mid; lowBlob = midBlob; } else { high = mid; }
    }
    return lowBlob;
  }
  throw new Error('The picture is too large to fit 1.49 MB as JPG');
};
