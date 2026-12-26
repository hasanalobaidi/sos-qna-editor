window.QNA = window.QNA || {};

window.QNA.updateChatUnreadBadge = function updateChatUnreadBadge(count) {
  const badge = document.getElementById('chatUnreadBadge');
  if (!badge) return;
  const n = Number(count) || 0;
  badge.textContent = n > 99 ? '99+' : String(n);
  badge.hidden = n <= 0;
  if (typeof window.QNA.updateBrowserTabUnread === 'function') {
    window.QNA.updateBrowserTabUnread(n);
  }
  if (typeof window.QNA.toggleChatButtonAlert === 'function') {
    window.QNA.toggleChatButtonAlert(n > 0);
  }
};
