// v3.11.38 — Wiring only, infographics archive page: for the admin, every card of the ACTIVE grid gets a
// «📣» button (cards re-rendered by refresh / auto-refresh get it again); a click opens the send window.
// Other viewers: nothing changes. One function per file (QNA rule).
function installAdminInfographicNotifyButtons() {
  window.QNA = window.QNA || {};
  const QNA = window.QNA;
  if (QNA.adminNotifyButtonsInstalled) return true;
  QNA.adminNotifyButtonsInstalled = true;
  if (typeof QNA.canSendAdminInfographicNotification !== 'function') return false;
  QNA.canSendAdminInfographicNotification().then((allowed) => {
    if (!allowed) return;
    const decorate = () => {
      document.querySelectorAll('.card').forEach((card) => {
        if (card.querySelector('[data-restore-id], [data-perm-delete-id]')) return; // deleted tab
        if (typeof QNA.addAdminNotifyButtonToCard === 'function') QNA.addAdminNotifyButtonToCard(card);
      });
    };
    decorate();
    new MutationObserver(decorate).observe(document.body, { childList: true, subtree: true });
    document.addEventListener('click', (event) => {
      const button = event.target && event.target.closest ? event.target.closest('.circle-btn-admin-notify') : null;
      if (!button) return;
      event.preventDefault();
      event.stopPropagation();
      const url = button.dataset.adminNotifyUrl || '';
      let file = '';
      try { file = decodeURIComponent(new URL(url, window.location.href).pathname.split('/').pop()); } catch (_) {}
      const card = button.closest('.card');
      const title = card && card.querySelector('.card-title') ? card.querySelector('.card-title').textContent.trim() : '';
      if (typeof QNA.openAdminInfographicNotificationDialog === 'function') QNA.openAdminInfographicNotificationDialog({ file, url, title });
    }, true);
  });
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installAdminInfographicNotifyButtons = installAdminInfographicNotifyButtons;
  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', installAdminInfographicNotifyButtons);
    else installAdminInfographicNotifyButtons();
  }
}
if (typeof module !== 'undefined' && module.exports) module.exports = installAdminInfographicNotifyButtons;
