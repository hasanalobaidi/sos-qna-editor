// Export method 5 — re-rasterized DOM snapshot via the vendored html2canvas
// library. Unlike the SVG-foreignObject methods, html2canvas walks the DOM and
// redraws each node onto a canvas, so it is a useful independent comparison
// point (it can drift on some CSS features). Returns a Blob.
async function exportWithHtml2canvas(cfg) {
  if (typeof window.html2canvas !== 'function'
    && window.QNA && typeof window.QNA.loadExportVendorScript === 'function') {
    await window.QNA.loadExportVendorScript('/sos-qna-editor/public/js/vendor/html2canvas.js?v=20260625_2', function () {
      return typeof window.html2canvas === 'function';
    });
  }
  if (typeof window.html2canvas !== 'function') {
    throw new Error('html2canvas library is not loaded.');
  }
  const node = getPreviewCanvasNode();
  // Export at the template's OWN canvas size - a square card must not export as a portrait post.
  const size = getPreviewCanvasSize(node);
  const doc = node.ownerDocument;
  if (doc.fonts && doc.fonts.ready) {
    try { await doc.fonts.ready; } catch (_) { /* fonts best-effort */ }
  }
  await ensureExportFonts();
  const canvas = await window.html2canvas(node, {
    width: size.width,
    height: size.height,
    scale: 1,
    backgroundColor: cfg.format === 'png' ? null : '#ffffff',
    useCORS: true,
    logging: false
  });
  return await encodeCanvasToBlob(canvas, cfg);
}
