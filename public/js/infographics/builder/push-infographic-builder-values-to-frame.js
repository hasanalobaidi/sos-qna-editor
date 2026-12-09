// v3.10.97 — Sends the builder values to the preview (the template redraws the parts itself).
function pushInfographicBuilderValuesToFrame() {
  const frame = document.getElementById('previewFrame');
  const api = frame && frame.contentWindow && frame.contentWindow.QNA;
  if (!api || typeof api.setAll !== 'function') return false;
  if (window.QNA && typeof window.QNA.canPushValuesToPreviewFrame === 'function' && !window.QNA.canPushValuesToPreviewFrame(frame)) return false;
  api.setAll(window.infographicValues || {});
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.pushInfographicBuilderValuesToFrame = pushInfographicBuilderValuesToFrame;
}
if (typeof module !== 'undefined' && module.exports) module.exports = pushInfographicBuilderValuesToFrame;
