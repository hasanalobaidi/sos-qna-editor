// v3.14.80 — Turns on Ctrl/⌘+Z undo and Ctrl/⌘+Shift+Z / Ctrl+Y redo for the boxes of
// «موجز الأخبار» (infographic-mojaz-daily) and «افتتاحيات الصحف» (infographic-editorials-daily).
// Loaded after both templates' sync + panel scripts in public/index.html. One function per file (Rule A1).

function installNewsBoxesUndo() {
  if (typeof window === 'undefined' || !window.QNA || typeof window.QNA.installInfographicItemsUndo !== 'function') return;
  window.QNA.installInfographicItemsUndo({
    templateId: 'infographic-mojaz-daily',
    syncName: 'syncMojazValuesToPreview',
    renderPanelName: 'renderMojazDailyPanel',
    keys: ['itemsJson', 'alignMode']
  });
  window.QNA.installInfographicItemsUndo({
    templateId: 'infographic-editorials-daily',
    syncName: 'syncEditorialsValuesToPreview',
    renderPanelName: 'renderEditorialsDailyPanel',
    keys: ['itemsJson']
  });
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installNewsBoxesUndo = installNewsBoxesUndo;
  installNewsBoxesUndo();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installNewsBoxesUndo;
