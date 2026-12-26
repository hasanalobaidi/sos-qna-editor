// Returns the live preview canvas element inside the iframe, at its
// natural (unscaled) size. The zoom transform lives on the parent .preview-frame-wrap,
// not inside the iframe, so this node is always the true export size - whatever that size is.
// Pair it with getPreviewCanvasSize(node); never assume 1080x1350.
function getPreviewCanvasNode() {
  const frame = document.getElementById('previewFrame');
  const doc = frame && (frame.contentDocument || (frame.contentWindow && frame.contentWindow.document));
  const node = doc && (doc.getElementById('canvas') || doc.getElementById('generatedCanvas') || doc.getElementById('infographicCanvas') || doc.querySelector('.canvas'));
  if (!node) throw new Error('Preview is not ready yet — wait for it to load, then try again.');
  return node;
}
