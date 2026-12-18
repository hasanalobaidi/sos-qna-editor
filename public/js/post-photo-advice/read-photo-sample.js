window.QNA = window.QNA || {};
window.QNA.readPhotoSample = async function readPhotoSample(source) {
  let blob = source;
  if (typeof source === 'string') {
    const url = new URL(source, location.href);
    if (url.origin !== location.origin) throw new Error('Only local uploaded photographs are supported');
    const response = await fetch(url.href);
    if (!response.ok) throw new Error('Cannot read uploaded photograph');
    blob = await response.blob();
  }
  if (!(blob instanceof Blob) || blob.size > 20 * 1024 * 1024) throw new Error('Image exceeds 20 MB or is invalid');
  const bitmap = await createImageBitmap(blob);
  try {
    if (!bitmap.width || !bitmap.height || bitmap.width * bitmap.height > 80000000) throw new Error('Image dimensions are unsupported');
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 160;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, 160, 160);
    ctx.drawImage(bitmap, 0, 0, 160, 160);
    return { pixels: ctx.getImageData(0, 0, 160, 160).data, width: bitmap.width, height: bitmap.height };
  } finally { bitmap.close(); }
};
