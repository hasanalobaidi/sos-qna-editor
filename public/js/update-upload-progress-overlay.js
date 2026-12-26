window.QNA = window.QNA || {};

// Green processing overlay shown over the post preview while an image uploads,
// same look as the export overlay. Call with
// { visible: true, name, sizeBytes, current, total } per file (current/total
// for multi-image uploads) and { visible: false } when the upload finishes or
// fails. The detail line shows the file size (KB/MB) so editors connect heavy
// photos with slow uploads/exports. Works for all templates — the overlay
// lives in the editor page, not in the template iframe.
window.QNA.updateUploadProgressOverlay = function updateUploadProgressOverlay(options = {}) {
  const overlay = document.getElementById('uploadProgressOverlay');
  if (!overlay) return;

  window.QNA.uploadOverlayHideLater = !options.visible && Boolean(window.QNA.uploadOverlayHeld); // v3.14.227: hold-upload-overlay.js
  if (window.QNA.uploadOverlayHideLater) return;
  if (!options.visible) {
    overlay.hidden = true;
    const doneBar = document.getElementById('uploadProgressBar');
    if (doneBar) doneBar.style.width = '0%';
    return;
  }

  const total = Math.max(1, parseInt(options.total, 10) || 1);
  const current = Math.min(total, Math.max(1, parseInt(options.current, 10) || 1));

  const detail = document.getElementById('uploadProgressDetail');
  if (detail) {
    const sizeLabel = typeof window.QNA.formatImageFileSize === 'function'
      ? window.QNA.formatImageFileSize(options.sizeBytes)
      : '';
    const parts = [];
    if (sizeLabel) parts.push(sizeLabel);
    if (total > 1) parts.push(`${current} من ${total}`);
    detail.textContent = parts.join(' · ');
  }

  const bar = document.getElementById('uploadProgressBar');
  if (bar) {
    bar.style.width = `${Math.round((current / total) * 100)}%`;
  }

  const warning = document.getElementById('uploadProgressWarning');
  if (warning) {
    const text = typeof window.QNA.getLargeImageWarning === 'function'
      ? window.QNA.getLargeImageWarning(options.sizeBytes)
      : '';
    warning.textContent = text;
    warning.hidden = !text;
  }

  overlay.hidden = false;
};
