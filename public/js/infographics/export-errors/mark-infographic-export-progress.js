// v3.11.37 — Called with the same options as window.QNA.updateExportProgressOverlay (one call per export
// item: { visible: true, current, total }), or with { current, total } read from the status line for the
// export buttons that have no overlay. Marks the run as really started and records how far it got.
// One function per file (QNA rule).
function markInfographicExportProgress(options) {
  const run = window.QNA && window.QNA.infographicExportRun;
  if (!run || !options || options.visible === false) return run || null;
  run.active = true;
  run.lastProgressAt = Date.now();
  const current = parseInt(options.current, 10);
  const total = parseInt(options.total, 10);
  if (current > 0) run.current = current;
  if (total > 0) run.total = total;
  if (!run.total) run.total = 1;
  if (!run.current) run.current = 1;
  return run;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.markInfographicExportProgress = markInfographicExportProgress;
}
if (typeof module !== 'undefined' && module.exports) module.exports = markInfographicExportProgress;
