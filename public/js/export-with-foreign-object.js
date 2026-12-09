// Export method 2 — native DOM snapshot with zero third-party dependencies.
// Same technique as modern-screenshot (clone the real #canvas, inline images and
// fonts, draw via SVG foreignObject) but hand-rolled. Returns a Blob.
async function exportWithForeignObject(cfg) {
  const node = getPreviewCanvasNode();
  const doc = node.ownerDocument;
  if (doc.fonts && doc.fonts.ready) {
    try { await doc.fonts.ready; } catch (_) { /* fonts best-effort */ }
  }

  const clone = node.cloneNode(true);
  clone.style.margin = '0';
  clone.style.transform = 'none';

  await inlineNodeImages(clone);
  const css = await inlineCssFonts(doc);
  const nodeHtml = new XMLSerializer().serializeToString(clone);
  return await serializeCanvasToImageBlob(nodeHtml, css, cfg);
}
