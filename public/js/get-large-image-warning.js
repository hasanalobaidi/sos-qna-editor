// Returns the large-image warning text when an image's byte size crosses the
// threshold, '' otherwise. Shown in the upload and export processing overlays
// so editors know a slow step is the image's size, not a stuck app.
// Threshold: 4 MB — the exported post is always 1080×1350, so photos far above
// this add processing cost without adding quality.
window.QNA = window.QNA || {};
window.QNA.getLargeImageWarning = function getLargeImageWarning(bytes) {
  const LARGE_IMAGE_BYTES = 4 * 1024 * 1024;
  const n = Number(bytes);
  if (!Number.isFinite(n) || n < LARGE_IMAGE_BYTES) return '';
  return 'حجم الصورة كبير .. يرجى الانتظار';
};
