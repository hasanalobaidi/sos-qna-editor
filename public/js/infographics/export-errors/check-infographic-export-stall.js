// v3.11.37 — Called every 15 s: an infographic export that started rendering but made no progress for
// limitMs (default 2 minutes) is reported once as 'stuck' (the Monday 19 Oct metals case: the Instagram
// copy was saved, the story and English never came, and nothing told anyone).
// One function per file (QNA rule).
function checkInfographicExportStall(limitMs) {
  const QNA = window.QNA || {};
  const run = QNA.infographicExportRun;
  if (!run || !run.active || run.stalled) return false;
  const limit = limitMs || 120000;
  if (Date.now() - run.lastProgressAt < limit) return false;
  run.stalled = true;
  if (typeof QNA.reportInfographicExportError === 'function') {
    QNA.reportInfographicExportError('stuck', `no progress for ${Math.round((Date.now() - run.lastProgressAt) / 1000)} s`);
  }
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.checkInfographicExportStall = checkInfographicExportStall;
}
if (typeof module !== 'undefined' && module.exports) module.exports = checkInfographicExportStall;
