// v3.11.92 — Wiring: a held «عام» export ends on 'qna:export-complete' (→ sent to the admin), or is cancelled when
// the status line turns red (export failed) or after 4 minutes without finishing.
function installInfographicAdminHoldFinish() {
  const QNA = window.QNA = window.QNA || {};
  if (QNA.infographicAdminHoldFinishInstalled) return true;
  QNA.infographicAdminHoldFinishInstalled = true;
  // v3.11.97 — another template is open now (the editor moved on): the old hold is cancelled, never sent with
  // that template's picture.
  const isStale = (hold) => Boolean(hold && hold.active && hold.template && window.state && window.state.template !== hold.template);
  document.addEventListener('qna:export-complete', () => {
    if (typeof QNA.finishInfographicAdminHold === 'function') QNA.finishInfographicAdminHold(!isStale(QNA.infographicAdminHold));
  });
  const status = document.getElementById('status');
  if (status && typeof MutationObserver === 'function') {
    new MutationObserver(() => {
      if (status.classList.contains('is-error') && typeof QNA.isInfographicAdminHoldActive === 'function'
        && QNA.isInfographicAdminHoldActive()) QNA.finishInfographicAdminHold(false);
    }).observe(status, { attributes: true, attributeFilter: ['class'] });
  }
  setInterval(() => {
    const hold = QNA.infographicAdminHold;
    if (hold && hold.active && (isStale(hold) || Date.now() - hold.startedAt > 4 * 60 * 1000)) QNA.finishInfographicAdminHold(false);
  }, 15000);
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installInfographicAdminHoldFinish = installInfographicAdminHoldFinish;
  if (typeof document !== 'undefined') installInfographicAdminHoldFinish();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installInfographicAdminHoldFinish;
