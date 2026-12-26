// Helium chat — the finished post as a picture, drawn by the same code as the PNG export (v3.14.220). JPEG data URL, or '' when it
// cannot be drawn (Helium is told that it does not see the preview). Nothing is saved or exported.
// options: { maxSide (default 1350), quality (default 0.9), item (default: the post as it is now) } — smaller for the draft in the bot (v3.14.227).
async function capturePostPreview(options) {
  const { maxSide = 1350, quality = 0.9, item } = options || {};
  let timer = 0;
  try {
    const late = new Promise((resolve, reject) => { timer = setTimeout(() => reject(new Error('preview timeout')), 20000); });
    const blob = await Promise.race([renderClientPngBlob(item || buildCurrentPreviewItem()), late]); // both in editor.js
    const picture = await createImageBitmap(blob);
    const scale = Math.min(1, maxSide / Math.max(picture.width, picture.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(picture.width * scale);
    canvas.height = Math.round(picture.height * scale);
    canvas.getContext('2d').drawImage(picture, 0, 0, canvas.width, canvas.height);
    picture.close();
    return canvas.toDataURL('image/jpeg', quality);
  } catch (error) {
    console.warn('[QNA] Helium chat: preview not available', error);
    return '';
  } finally { clearTimeout(timer); }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.capturePostPreview = capturePostPreview;
}
if (typeof module !== 'undefined' && module.exports) module.exports = capturePostPreview;
