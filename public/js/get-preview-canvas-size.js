// The export size must come from the preview node itself, never from a constant.
//
// Every export method used to hardcode 1080x1350 - the post aspect. That silently cropped or
// letterboxed any template with a different canvas: the 1080x1080 match cards exported as portrait
// with the bottom third empty, even though the preview was correct. The node inside the iframe is
// always at its true, unscaled export size (the zoom transform lives on the parent wrapper), so its
// own box IS the answer.
//
// Falls back to 1080x1350 only if the node reports nothing, so the eight built-in post templates
// behave exactly as before.
function getPreviewCanvasSize(node) {
  const width = (node && (node.offsetWidth || node.clientWidth)) || 0;
  const height = (node && (node.offsetHeight || node.clientHeight)) || 0;
  return {
    width: width > 0 ? Math.round(width) : 1080,
    height: height > 0 ? Math.round(height) : 1350
  };
}

if (typeof window !== 'undefined') {
  window.getPreviewCanvasSize = getPreviewCanvasSize;
  if (!window.QNA) window.QNA = {};
  window.QNA.getPreviewCanvasSize = getPreviewCanvasSize;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { getPreviewCanvasSize };
}
