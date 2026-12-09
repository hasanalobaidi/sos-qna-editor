// Export method 4 — DOM snapshot via the vendored @zumer/snapdom library.
// Like modern-screenshot it rasterizes the real preview #canvas (no design
// drift) fully client-side, but uses snapDOM's faster cloning engine. Renders
// to a canvas, then shares the common encoder. Returns a Blob.
async function exportWithSnapdom(cfg) {
  if ((!window.snapdom || typeof window.snapdom.toCanvas !== 'function')
    && window.QNA && typeof window.QNA.loadExportVendorScript === 'function') {
    await window.QNA.loadExportVendorScript('/sos-qna-editor/public/js/vendor/snapdom.js?v=20260625_2', function () {
      return !!(window.snapdom && typeof window.snapdom.toCanvas === 'function');
    });
  }
  if (!window.snapdom || typeof window.snapdom.toCanvas !== 'function') {
    throw new Error('snapDOM library is not loaded.');
  }
  const node = getPreviewCanvasNode();
  const doc = node.ownerDocument;
  if (doc.fonts && doc.fonts.ready) {
    try { await doc.fonts.ready; } catch (_) { /* fonts best-effort */ }
  }
  await ensureExportFonts();
  const canvas = await window.snapdom.toCanvas(node, { scale: 1, fast: false });
  return await encodeCanvasToBlob(canvas, cfg);
}
