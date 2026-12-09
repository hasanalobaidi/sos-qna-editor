// v3.11.20 — The builder preview page's document, or null when the preview shows another template.
function getBuilderCanvasDoc() {
  if (!window.state || window.state.template !== 'infographic-builder') return null;
  const frame = document.getElementById('previewFrame');
  let doc = null;
  try { doc = frame && frame.contentDocument; } catch (e) { return null; }
  return doc && doc.getElementById('builderTexts') ? doc : null;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getBuilderCanvasDoc = getBuilderCanvasDoc;
}
if (typeof module !== 'undefined' && module.exports) module.exports = getBuilderCanvasDoc;
