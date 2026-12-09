// v3.11.21 — Undo / redo of a copy made or removed on the canvas (history entries with «extras»).
function stepBuilderExtrasHistory(entry, direction) {
  const QNA = window.QNA || {};
  const list = direction === 'redo' ? entry.extras.after : entry.extras.before;
  QNA.writeBuilderExtras(list).then(() => {
    const exists = list.some((e) => e.key === entry.key);
    QNA.selectBuilderCanvasKey(exists ? entry.key : '');
  });
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.stepBuilderExtrasHistory = stepBuilderExtrasHistory;
}
if (typeof module !== 'undefined' && module.exports) module.exports = stepBuilderExtrasHistory;
