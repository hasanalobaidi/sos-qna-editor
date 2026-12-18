// v3.11.37 (Hasan: "any error should be logged and sent to the info bot") — reports one problem of the
// current infographic export, once per kind + message per run, and writes it to the console too.
// One function per file (QNA rule).
function reportInfographicExportError(kind, message, extra, useBeacon) {
  const QNA = window.QNA || {};
  const run = QNA.infographicExportRun;
  const key = `${kind}|${String(message || '').slice(0, 120)}`;
  if (run) {
    run.reported = run.reported || {};
    if (run.reported[key]) return null;
    run.reported[key] = true;
  }
  if (typeof QNA.buildInfographicExportErrorReport !== 'function' || typeof QNA.sendInfographicExportError !== 'function') {
    console.warn('[QNA] export error reporter missing a helper');
    return null;
  }
  const report = QNA.buildInfographicExportErrorReport(kind, message, extra);
  console.warn('[QNA] infographic export problem:', report.kind, report.message, report);
  QNA.sendInfographicExportError(report, useBeacon);
  return report;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.reportInfographicExportError = reportInfographicExportError;
}
if (typeof module !== 'undefined' && module.exports) module.exports = reportInfographicExportError;
