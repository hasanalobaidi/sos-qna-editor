// v3.11.47 — Live preview while dragging / resizing several selected keys together: changes =
// { <key>: { BoxX, BoxY, BoxSize } }. Not saved — commitBuilderCanvasGroupChange saves on release.
function previewBuilderCanvasGroupChange(changes) {
  const QNA = window.QNA || {};
  const fw = document.getElementById('previewFrame')?.contentWindow;
  if (!fw || typeof fw.applyInfographicTextBoxLayout !== 'function') return;
  const vals = { ...(window.infographicValues || {}) };
  for (const [key, opts] of Object.entries(changes || {})) {
    for (const [s, n] of Object.entries(opts || {})) vals[key + s] = String(n);
  }
  fw.applyInfographicTextBoxLayout(vals);
  QNA.refreshBuilderCanvasSelection?.();
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.previewBuilderCanvasGroupChange = previewBuilderCanvasGroupChange;
}
if (typeof module !== 'undefined' && module.exports) module.exports = previewBuilderCanvasGroupChange;
