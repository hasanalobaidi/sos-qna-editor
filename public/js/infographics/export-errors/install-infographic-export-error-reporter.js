// v3.11.37 — Wiring only (Hasan, 19 Oct 2026: "any error should be logged and sent to the info bot").
// Watches every infographic export (any «تصدير» button) and reports through report-infographic-export-error.js:
//   failed              — the status line shows «فشل التصدير: …» (the export stopped with an error)
//   archive_save_failed — «⚠️ فشل الحفظ في الأرشيف: …» (one file not saved; the export went on)
//   stuck               — no progress for 2 minutes after rendering started
//   page_closed         — the page was closed / reloaded while the export was still running
//   script_error        — an uncaught JavaScript error during the export
//   incomplete          — the export finished with fewer files than it started with
//   finished_late       — a «stuck» export that finished after all
// Posts are not touched: a run starts only for «infographic-*» templates. Nothing here can stop or change
// an export; every hook only observes. One function per file (QNA rule).
function installInfographicExportErrorReporter() {
  window.QNA = window.QNA || {};
  const QNA = window.QNA;
  if (QNA.infographicExportErrorReporterInstalled) return true;
  QNA.infographicExportErrorReporterInstalled = true;

  const isInfographic = () => {
    const tpl = String((window.state && window.state.template) || document.body.getAttribute('data-template') || '');
    return typeof QNA.isInfographicTemplate === 'function' ? QNA.isInfographicTemplate(tpl) : /^infographic-/.test(tpl);
  };

  // 1. A click on any export button of an infographic arms a run (capture phase, before the gates).
  window.addEventListener('click', (event) => {
    const button = event.target && event.target.closest ? event.target.closest('[id^="btnExport"]') : null;
    if (!button || !isInfographic()) return;
    const run = QNA.infographicExportRun;
    if (run && run.active) return; // the same export re-clicked by a gate, or a second click while busy
    if (typeof QNA.startInfographicExportRun === 'function') QNA.startInfographicExportRun(button);
  }, true);

  // 2. Progress: the green overlay is updated once per file (Method 1–8).
  if (typeof QNA.updateExportProgressOverlay === 'function' && !QNA.updateExportProgressOverlay.qnaErrorReporterWrapped) {
    const original = QNA.updateExportProgressOverlay;
    const wrapped = function (options) {
      try { if (typeof QNA.markInfographicExportProgress === 'function') QNA.markInfographicExportProgress(options); } catch (_) {}
      return original.apply(this, arguments);
    };
    wrapped.qnaErrorReporterWrapped = true;
    QNA.updateExportProgressOverlay = wrapped;
  }

  // 3. The status line: progress of the buttons without the overlay, and every failure message.
  const statusEl = document.getElementById('status');
  if (!statusEl) {
    console.warn('[QNA] #status missing — export failures will not be reported');
  } else if (typeof MutationObserver === 'function') {
    new MutationObserver(() => {
      const run = QNA.infographicExportRun;
      if (!run || typeof QNA.readExportStatusFailure !== 'function') return;
      const found = QNA.readExportStatusFailure(statusEl.textContent);
      if (!found) return;
      if (found.kind === 'progress') {
        if (typeof QNA.markInfographicExportProgress === 'function') QNA.markInfographicExportProgress(found);
        return;
      }
      if (!run.active && Date.now() - run.startedAt > 60000) return; // a failure right after the click counts too
      if (typeof QNA.reportInfographicExportError === 'function') QNA.reportInfographicExportError(found.kind, found.message);
      if (found.kind === 'failed') QNA.infographicExportRun = null;
    }).observe(statusEl, { childList: true, characterData: true, subtree: true });
  }

  // 4. Finished.
  document.addEventListener('qna:export-complete', (event) => {
    if (typeof QNA.finishInfographicExportRun === 'function') QNA.finishInfographicExportRun(event && event.detail && event.detail.count);
  });

  // 5. Uncaught errors while an export runs.
  const onScriptError = (message) => {
    const run = QNA.infographicExportRun;
    if (!run || !run.active || typeof QNA.reportInfographicExportError !== 'function') return;
    QNA.reportInfographicExportError('script_error', message);
  };
  window.addEventListener('error', (event) => {
    onScriptError(`${(event && event.message) || 'error'}${event && event.filename ? ` @ ${String(event.filename).split('/').pop()}:${event.lineno || 0}` : ''}`);
  });
  window.addEventListener('unhandledrejection', (event) => {
    const reason = event && event.reason;
    onScriptError(`unhandled: ${(reason && reason.message) || String(reason || '')}`);
  });

  // 6. Page closed / reloaded in the middle of an export.
  window.addEventListener('pagehide', () => {
    const run = QNA.infographicExportRun;
    if (!run || !run.active || typeof QNA.reportInfographicExportError !== 'function') return;
    QNA.reportInfographicExportError('page_closed', 'the page was closed or reloaded during the export', null, true);
    QNA.infographicExportRun = null;
  });

  // 7. Stalls.
  setInterval(() => {
    try { if (typeof QNA.checkInfographicExportStall === 'function') QNA.checkInfographicExportStall(); } catch (_) {}
  }, 15000);
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installInfographicExportErrorReporter = installInfographicExportErrorReporter;
  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', installInfographicExportErrorReporter);
    else installInfographicExportErrorReporter();
  }
}
if (typeof module !== 'undefined' && module.exports) module.exports = installInfographicExportErrorReporter;
