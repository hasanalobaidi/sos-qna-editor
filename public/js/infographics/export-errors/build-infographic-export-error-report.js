// v3.11.37 — The report sent to POST /api/infographics/export-error: what went wrong (kind + message),
// which infographic, which size was being made (current of total + its template), the export button,
// the browser, and who (name / email; the server adds IP and section).
// kind: 'failed' | 'stuck' | 'page_closed' | 'script_error' | 'archive_save_failed' | 'incomplete'
// One function per file (QNA rule).
function buildInfographicExportErrorReport(kind, message, extra) {
  const QNA = window.QNA || {};
  const run = QNA.infographicExportRun || {};
  const state = window.state || {};
  const identity = typeof QNA.getActivityIdentity === 'function' ? (QNA.getActivityIdentity() || {}) : {};
  const rendering = typeof QNA.getExportRenderingTemplate === 'function' ? QNA.getExportRenderingTemplate() : '';
  const contentLang = typeof QNA.getContentLanguage === 'function' ? QNA.getContentLanguage() : '';
  return {
    kind: String(kind || 'failed'),
    message: String(message || '').slice(0, 600),
    template: String(run.template || state.template || ''),
    renderingTemplate: String(rendering || run.renderingTemplate || ''),
    method: String(run.buttonId || '').replace(/^btnExport/, '') || '',
    current: run.current || 0,
    total: run.total || 0,
    elapsedMs: run.startedAt ? Date.now() - run.startedAt : 0,
    runId: run.id || '',
    contentLang: String(contentLang || ''),
    userAgent: String((navigator && navigator.userAgent) || '').slice(0, 300),
    page: String(window.location && window.location.pathname || ''),
    name: String(identity.editorName || identity.name || ''),
    email: String(identity.editorEmail || identity.email || ''),
    ...(extra && typeof extra === 'object' ? extra : {})
  };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.buildInfographicExportErrorReport = buildInfographicExportErrorReport;
}
if (typeof module !== 'undefined' && module.exports) module.exports = buildInfographicExportErrorReport;
