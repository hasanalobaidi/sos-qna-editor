window.QNA = window.QNA || {};

// v3.13.03 — Hasan (2026-11-01): when the QNA editor opens (and after the connection comes back), ask the server for the last
// 3 hours of notifications this person may see («notifications:recent», server/recent-notifications/) and show the ones this
// browser has NOT shown yet (claimNotificationOnce — shared by all tabs, so nothing appears twice, live or caught up) in one
// list panel (showMissedNotificationsPanel), with one chime at most. A hidden tab waits until it is looked at, so the tab the
// person is using shows them. Installed once. One function per file (Rule A1).
window.QNA.installMissedNotificationsCatchUp = function installMissedNotificationsCatchUp() {
  const Q = window.QNA;
  if (Q.missedNotificationsCatchUpInstalled) return true;
  const attach = (socket) => {
    if (!socket || Q.missedNotificationsCatchUpInstalled) return false;
    Q.missedNotificationsCatchUpInstalled = true;
    socket.on('notifications:recent', (reply) => {
      const items = reply && Array.isArray(reply.items) ? reply.items : [];
      const show = () => {
        const fresh = items.filter((item) => item && item.id && (typeof Q.claimNotificationOnce !== 'function' || Q.claimNotificationOnce(item.id)));
        if (!fresh.length) return;
        if (typeof Q.showMissedNotificationsPanel === 'function') Q.showMissedNotificationsPanel(fresh);
        if (fresh.some((item) => item.sound !== false) && typeof Q.playInfographicNotificationSound === 'function') {
          try { Q.playInfographicNotificationSound(); } catch (_) { /* autoplay may be blocked before the first click */ }
        }
      };
      if (document.visibilityState === 'hidden') {
        const onVisible = () => {
          if (document.visibilityState !== 'visible') return;
          document.removeEventListener('visibilitychange', onVisible);
          show();
        };
        document.addEventListener('visibilitychange', onVisible);
      } else {
        show();
      }
    });
    const ask = () => socket.emit('notifications:recent');
    socket.on('connect', ask);
    if (socket.connected) ask();
    return true;
  };
  const getSocket = () => {
    if (Q.chatSocket) return Q.chatSocket;
    if (typeof Q.createChatSocketConnection === 'function' && typeof io === 'function') {
      try { return Q.createChatSocketConnection(); } catch (_) { return null; }
    }
    return null;
  };
  if (attach(getSocket())) return true;
  let tries = 0;
  const timer = setInterval(() => {
    tries += 1;
    if (attach(getSocket()) || tries >= 40) clearInterval(timer);
  }, 250);
  return true;
};
