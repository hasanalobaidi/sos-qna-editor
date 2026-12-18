// v3.11.20 — Live preview while dragging / resizing: applies the box options to the preview page
// WITHOUT saving them (the page's own applyInfographicTextBoxLayout, so it looks exactly like the saved
// result), then moves the selection frame. Saved on release by commitBuilderCanvasChange.
function previewBuilderCanvasChange(key, opts) {
  const QNA = window.QNA || {};
  const fw = document.getElementById('previewFrame')?.contentWindow;
  if (!fw || typeof fw.applyInfographicTextBoxLayout !== 'function') return;
  const vals = { ...(window.infographicValues || {}) };
  for (const [s, n] of Object.entries(opts || {})) vals[key + s] = String(n);
  fw.applyInfographicTextBoxLayout(vals);
  QNA.refreshBuilderCanvasSelection?.();
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.previewBuilderCanvasChange = previewBuilderCanvasChange;
}
if (typeof module !== 'undefined' && module.exports) module.exports = previewBuilderCanvasChange;
