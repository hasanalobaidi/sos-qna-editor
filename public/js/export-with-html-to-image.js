// Export method 6 — DOM snapshot via the vendored html-to-image library (the
// project modern-screenshot was forked from). Captures the real #canvas using a
// slightly different inlining pipeline, then shares the common encoder. Returns
// a Blob.
async function exportWithHtmlToImage(cfg) {
  if ((!window.htmlToImage || typeof window.htmlToImage.toCanvas !== 'function')
    && window.QNA && typeof window.QNA.loadExportVendorScript === 'function') {
    await window.QNA.loadExportVendorScript('/sos-qna-editor/public/js/vendor/html-to-image.js?v=20260625_2', function () {
      return !!(window.htmlToImage && typeof window.htmlToImage.toCanvas === 'function');
    });
  }
  if (!window.htmlToImage || typeof window.htmlToImage.toCanvas !== 'function') {
    throw new Error('html-to-image library is not loaded.');
  }
  const node = getPreviewCanvasNode();
  // Export at the template's OWN canvas size - a square card must not export as a portrait post.
  const size = getPreviewCanvasSize(node);
  const doc = node.ownerDocument;
  if (doc.fonts && doc.fonts.ready) {
    try { await doc.fonts.ready; } catch (_) { /* fonts best-effort */ }
  }
  await ensureExportFonts();

  // html-to-image fetches every <img> src to inline it. An empty placeholder
  // src (e.g. the user-photo slot before a photo is chosen) resolves to the
  // page URL, returns the HTML document, and crashes the rasterizer — unlike
  // the other snapshot libs, which skip empty-src images. Temporarily swap any
  // empty src for a transparent pixel, then restore it after the snapshot.
  const TRANSPARENT_PX = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
  const patched = [];
  node.querySelectorAll('img').forEach(img => {
    if (!(img.getAttribute('src') || '').trim()) {
      patched.push([img, img.getAttribute('src')]);
      img.setAttribute('src', TRANSPARENT_PX);
    }
  });

  try {
    const canvas = await window.htmlToImage.toCanvas(node, {
      width: size.width,
      height: size.height,
      pixelRatio: 1,
      backgroundColor: cfg.format === 'png' ? undefined : '#ffffff',
      cacheBust: false,
      fetchRequestInit: { cache: 'force-cache' }
    });
    return await encodeCanvasToBlob(canvas, cfg);
  } catch (err) {
    // The library throws an Event, not an Error — normalize to a readable message.
    const msg = (err && err.message) || (err && err.type) || 'image/font load error';
    throw new Error(`html-to-image snapshot failed (${msg}).`);
  } finally {
    patched.forEach(([img, old]) => old == null ? img.removeAttribute('src') : img.setAttribute('src', old));
  }
}
