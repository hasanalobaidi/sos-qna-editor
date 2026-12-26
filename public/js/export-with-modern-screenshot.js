// Export method 1 — DOM snapshot via the vendored modern-screenshot library.
// Rasterizes the real preview #canvas DOM (no reimplementation, so no design
// drift) entirely client-side. Returns a Blob in the requested format.
async function exportWithModernScreenshot(cfg) {
  if (!window.modernScreenshot || typeof window.modernScreenshot.domToBlob !== 'function') {
    throw new Error('modern-screenshot library is not loaded.');
  }
  const node = getPreviewCanvasNode();
  // Export at the template's OWN canvas size - a square card must not export as a portrait post.
  const size = getPreviewCanvasSize(node);
  const frameWin = node.ownerDocument.defaultView;
  if (frameWin && frameWin.document.fonts && frameWin.document.fonts.ready) {
    try { await frameWin.document.fonts.ready; } catch (_) { /* fonts best-effort */ }
  }
  return await window.modernScreenshot.domToBlob(node, {
    width: size.width,
    height: size.height,
    type: cfg.mime,
    quality: cfg.quality,
    pixelRatio: 1,
    backgroundColor: cfg.format === 'png' ? null : '#ffffff',
    // Resolve fonts/images against the iframe document, not the parent page.
    fetch: { requestInit: { cache: 'force-cache' } }
  });
}
