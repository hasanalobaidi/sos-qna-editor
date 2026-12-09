async function preparePreviewForExport(previewFrame, syncPreview) {
  const waitFrames = (win, count = 2) => {
    if (window.QNA && typeof window.QNA.waitExportAnimationFrames === 'function') {
      return window.QNA.waitExportAnimationFrames(win, count);
    }
    return new Promise(resolve => {
      const next = remaining => {
        if (remaining <= 0) return resolve();
        (win.requestAnimationFrame || requestAnimationFrame)(() => next(remaining - 1));
      };
      next(count);
    });
  };

  if (document.fonts && document.fonts.ready) {
    try { await document.fonts.ready; } catch (_) {}
  }

  if (typeof syncPreview === 'function') syncPreview();

  const win = previewFrame && previewFrame.contentWindow;
  const doc = win && win.document;
  if (win && win.QNA && typeof win.QNA.ready === 'function') {
    try { await win.QNA.ready(); } catch (_) {}
  }
  if (doc && doc.fonts && doc.fonts.ready) {
    try { await doc.fonts.ready; } catch (_) {}
  }

  // Wait for the preview images (user photo, logos, backgrounds) to fully
  // decode before the final text sync, so the headline justification measures
  // the settled layout. Bounded deadline — this can never hang an export.
  if (window.QNA && typeof window.QNA.waitForPreviewImages === 'function') {
    try { await window.QNA.waitForPreviewImages(previewFrame, 8000); } catch (_) {}
  }

  if (typeof syncPreview === 'function') syncPreview();

  const headline = doc && doc.getElementById('headline');
  if (headline) {
    headline.style.transform = 'translateZ(0)';
    void headline.offsetHeight;
  }

  await waitFrames(win || window, 2);
}

window.QNA = window.QNA || {};
window.QNA.preparePreviewForExport = preparePreviewForExport;
