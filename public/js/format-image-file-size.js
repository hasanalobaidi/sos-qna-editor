// Formats a byte count for the image-size badges: "740 KB" below 1 MB,
// otherwise "2.4 MB". Returns '' for unknown/zero so callers can hide the badge.
window.QNA = window.QNA || {};
window.QNA.formatImageFileSize = function formatImageFileSize(bytes) {
  const n = Number(bytes);
  if (!Number.isFinite(n) || n <= 0) return '';
  const MB = 1024 * 1024;
  if (n < MB) return `${Math.max(1, Math.round(n / 1024))} KB`;
  const mb = n / MB;
  return `${mb >= 10 ? Math.round(mb) : mb.toFixed(1)} MB`;
};
