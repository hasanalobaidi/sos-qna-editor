// v3.11.37 — Remembers that an infographic export button was clicked (window.QNA.infographicExportRun).
// The run only counts once the export really starts rendering (mark-infographic-export-progress.js), so a
// click held by the approval window or the «عام» check and then cancelled is never reported.
// One function per file (QNA rule).
function startInfographicExportRun(button) {
  window.QNA = window.QNA || {};
  const state = window.state || {};
  const now = Date.now();
  window.QNA.infographicExportRun = {
    id: `${now}_${Math.random().toString(16).slice(2, 8)}`,
    buttonId: (button && button.id) || '',
    template: String(state.template || ''),
    startedAt: now,
    lastProgressAt: now,
    active: false,
    current: 0,
    total: 0,
    renderingTemplate: '',
    reported: {}
  };
  return window.QNA.infographicExportRun;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.startInfographicExportRun = startInfographicExportRun;
}
if (typeof module !== 'undefined' && module.exports) module.exports = startInfographicExportRun;
