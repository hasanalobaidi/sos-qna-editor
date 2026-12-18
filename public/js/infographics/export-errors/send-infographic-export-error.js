// v3.11.37 — Sends one export-error report to the server (activity log + @QNAeGRAPHICSbot).
// useBeacon = true while the page is closing (pagehide), when a normal fetch may be cancelled.
// Fire and forget: reporting must never disturb the editor or the export.
// One function per file (QNA rule).
function sendInfographicExportError(report, useBeacon) {
  try {
    const body = JSON.stringify({ data: report });
    if (useBeacon && navigator && typeof navigator.sendBeacon === 'function') {
      const sent = navigator.sendBeacon('/api/infographics/export-error', new Blob([body], { type: 'application/json' }));
      if (sent) return true;
    }
    fetch('/api/infographics/export-error', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body,
      keepalive: true
    }).catch(() => {});
    return true;
  } catch (error) {
    console.warn('[QNA] export error report not sent:', error && error.message);
    return false;
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.sendInfographicExportError = sendInfographicExportError;
}
if (typeof module !== 'undefined' && module.exports) module.exports = sendInfographicExportError;
