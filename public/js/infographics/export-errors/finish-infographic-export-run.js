// v3.11.37 — Ends the current infographic export run. count = files the export says it made
// ('qna:export-complete'); fewer than the sizes it started with is reported as 'incomplete'.
// A run that stalled and then finished is reported as 'finished_late' so the bot shows it recovered.
// One function per file (QNA rule).
function finishInfographicExportRun(count) {
  const QNA = window.QNA || {};
  const run = QNA.infographicExportRun;
  if (!run) return null;
  if (run.active) {
    const made = parseInt(count, 10) || 0;
    if (run.total && made && made < run.total && typeof QNA.reportInfographicExportError === 'function') {
      QNA.reportInfographicExportError('incomplete', `${made} of ${run.total} files were made`);
    } else if (run.stalled && typeof QNA.reportInfographicExportError === 'function') {
      QNA.reportInfographicExportError('finished_late', `finished after ${Math.round((Date.now() - run.startedAt) / 1000)} s (${made} files)`);
    }
  }
  QNA.infographicExportRun = null;
  return run;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.finishInfographicExportRun = finishInfographicExportRun;
}
if (typeof module !== 'undefined' && module.exports) module.exports = finishInfographicExportRun;
