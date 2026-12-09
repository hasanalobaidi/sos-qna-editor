// v3.11.61 — Wiring only: since a text on a drawn background now changes the size of its unit while typing
// (fit-builder-text-background.js), the canvas selection frame / outlines are redrawn after every redraw of the
// preview. Wraps window.QNA.pushInfographicBuilderValuesToFrame (original unchanged).
function installBuilderCanvasSelectionFollow() {
  window.QNA = window.QNA || {};
  const original = window.QNA.pushInfographicBuilderValuesToFrame;
  if (typeof original !== 'function') { console.warn('[QNA] selection follow: push function missing'); return; }
  if (original.qnaSelectionFollow) return;
  const wrapped = function pushInfographicBuilderValuesToFrameAndFollow() {
    const result = original.apply(this, arguments);
    const fw = document.getElementById('previewFrame')?.contentWindow;
    if (result && window.QNA.builderCanvasSelection) {
      Promise.resolve(fw && fw.__builderRendering).then(() => window.QNA.refreshBuilderCanvasSelection?.()).catch((error) => console.warn('[QNA] selection follow failed', error));
    }
    return result;
  };
  wrapped.qnaSelectionFollow = true;
  window.QNA.pushInfographicBuilderValuesToFrame = wrapped;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installBuilderCanvasSelectionFollow = installBuilderCanvasSelectionFollow;
  installBuilderCanvasSelectionFollow();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installBuilderCanvasSelectionFollow;
