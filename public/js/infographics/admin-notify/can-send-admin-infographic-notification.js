// v3.11.38 — Asks the server once per page whether this viewer is the admin (the same check the send
// route uses, so the 📣 buttons never show for anyone else). Resolves true / false.
// One function per file (QNA rule).
function canSendAdminInfographicNotification() {
  window.QNA = window.QNA || {};
  if (!window.QNA.adminNotifyAllowedPromise) {
    window.QNA.adminNotifyAllowedPromise = fetch('/api/admin/infographics/notify-any/allowed', { cache: 'no-store' })
      .then((res) => res.ok)
      .catch(() => false);
  }
  return window.QNA.adminNotifyAllowedPromise;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.canSendAdminInfographicNotification = canSendAdminInfographicNotification;
}
if (typeof module !== 'undefined' && module.exports) module.exports = canSendAdminInfographicNotification;
