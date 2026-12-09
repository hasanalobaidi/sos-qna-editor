window.QNA = window.QNA || {};

// Takes the exported image straight off a generated template's preview canvas.
//
// Every export method in this project rasterises the preview's DOM - clone the node, inline the
// fonts and images, draw it through an SVG foreignObject or html2canvas. That is the only way to
// turn a template built from HTML and CSS into a picture.
//
// A generated template is not built from HTML and CSS. Its preview IS a canvas, composed at the
// full 1080x1350 export size by the same function the exporter would be trying to reproduce. So
// there is nothing to rasterise: the pixels are already the answer, and reading them costs one
// toBlob instead of a font-inlining round trip that can only lose fidelity.
//
// It also unblocks the export outright. getPreviewCanvasNode looks for an element with id
// "canvas"; the generated shell has "generatedCanvas" inside "generatedStage", so every method
// threw "Preview is not ready yet" before reaching its first line. No generated template existed
// until now, so nothing had ever hit it.
//
// Returns null - not an error - when the preview is not a generated one, so the caller falls
// through to the normal DOM path for the eight built-in templates.
window.QNA.captureGeneratedPreviewBlob = async function captureGeneratedPreviewBlob(previewFrame, cfg) {
  const doc = previewFrame
    && (previewFrame.contentDocument
      || (previewFrame.contentWindow && previewFrame.contentWindow.document));
  const canvas = doc && doc.getElementById('generatedCanvas');
  if (!canvas) return null;

  // The compositor redraws on every value change and the last one may still be in flight.
  // window.QNA.ready() resolves once a render has completed.
  const win = previewFrame.contentWindow;
  if (win && win.QNA && typeof win.QNA.ready === 'function') {
    try { await win.QNA.ready(); } catch (_) { /* a failed render must not block the capture */ }
  }

  const mime = (cfg && cfg.mime) || 'image/png';
  const quality = cfg && cfg.quality;
  const blob = await new Promise((resolve, reject) => {
    try {
      canvas.toBlob(result => (result ? resolve(result) : reject(new Error('empty canvas'))), mime, quality);
    } catch (error) {
      reject(error);
    }
  });
  return { blob };
};
