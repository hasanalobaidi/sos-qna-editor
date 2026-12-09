// v3.11.47 — Shift+click on the canvas: adds a key to the selection, or takes it out when it is already
// selected. The clicked key becomes the main one (its frame has the bar and the corner handles).
// Returns true when the key is selected afterwards.
function toggleBuilderCanvasKey(key) {
  const QNA = window.QNA || {};
  if (!key) return false;
  const keys = QNA.getBuilderCanvasSelectedKeys();
  let on;
  let next;
  if (keys.includes(key)) { next = keys.filter((k) => k !== key); on = false; }
  else { next = [key, ...keys]; on = true; }
  QNA.builderCanvasSelection = on ? key : (next[0] || '');
  QNA.builderCanvasSelectionKeys = next;
  QNA.refreshBuilderCanvasSelection?.();
  return on;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.toggleBuilderCanvasKey = toggleBuilderCanvasKey;
}
if (typeof module !== 'undefined' && module.exports) module.exports = toggleBuilderCanvasKey;
