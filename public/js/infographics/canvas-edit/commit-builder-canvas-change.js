// v3.11.20 — Saves a direct canvas edit of one key: { BoxX, BoxY, BoxSize, Hidden } (any subset).
// Written through setInfographicTextBoxOption — the same values as «⚙️ خيارات», so the archive, the
// editable copy and the export all keep them, and the panel menu shows them (repainted here).
// opts.record === false: not added to undo (used by undo / redo themselves).
function commitBuilderCanvasChange(key, after, opts = {}) {
  const QNA = window.QNA || {};
  if (!key || !after || typeof QNA.setInfographicTextBoxOption !== 'function') { console.warn('[QNA] canvas edit: cannot save', key); return; }
  const before = QNA.readBuilderBoxOptions(key);
  const norm = { BoxX: (n) => (Math.round(n) === 0 ? '' : Math.round(n)), BoxY: (n) => (Math.round(n) === 0 ? '' : Math.round(n)),
    BoxSize: (n) => { const s = Math.min(200, Math.max(50, Math.round(n))); return s === 100 ? '' : s; }, Hidden: (b) => (b ? '1' : '') };
  let changed = false;
  for (const s of Object.keys(norm)) {
    if (!(s in after)) continue;
    const v = norm[s](after[s]);
    const cur = norm[s](before[s]);
    if (String(v) === String(cur)) continue;
    QNA.setInfographicTextBoxOption(key, s, v);
    changed = true;
  }
  if (!changed) return;
  if (opts.record !== false) {
    QNA.builderCanvasHistory ||= { undo: [], redo: [] };
    QNA.builderCanvasHistory.undo.push({ key, before, after: QNA.readBuilderBoxOptions(key) });
    if (QNA.builderCanvasHistory.undo.length > 200) QNA.builderCanvasHistory.undo.shift();
    QNA.builderCanvasHistory.redo = [];
  }
  document.querySelector('.qna-tbm__panel[data-tbm-key="' + CSS.escape(key) + '"]')?.dispatchEvent(new Event('qna-tbm-repaint'));
  QNA.renderBuilderHiddenObjectsNote?.();
  const fw = document.getElementById('previewFrame')?.contentWindow;
  Promise.resolve(fw && fw.__builderRendering).then(() => QNA.refreshBuilderCanvasSelection?.());
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.commitBuilderCanvasChange = commitBuilderCanvasChange;
}
if (typeof module !== 'undefined' && module.exports) module.exports = commitBuilderCanvasChange;
