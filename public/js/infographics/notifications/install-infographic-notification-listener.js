window.QNA = window.QNA || {};

// Installs the real-time listener for newly archived infographics on the active Socket.IO connection.
// Coordinates sound chime, floating toast notification, OS desktop banner, and tab unread indicator.
window.QNA.installInfographicNotificationListener = function installInfographicNotificationListener() {
  if (window.QNA.infographicNotificationInstalled) return true;

  const attach = (socket) => {
    if (!socket || window.QNA.infographicNotificationInstalled) return false;
    window.QNA.infographicNotificationInstalled = true;

    socket.on('infographic:archive-new', (incoming) => {
      if (!incoming) return;
      // v3.13.04 — every open tab still refreshes its archive list (an archive page must show the new card even when
      // another tab of this browser showed the toast). Only the toast / sound / desktop / badge are once per browser.
      if (typeof window.loadInfographicsArchive === 'function') {
        try { window.loadInfographicsArchive(); } catch (_) {}
      }
      // v3.13.03 — shown ONCE per browser: the first tab claims the id (claim-notification-once.js); other tabs and the
      // 3-hour catch-up skip it. A hidden tab waits 600 ms so the tab the person is looking at claims it first.
      const show = () => {
        if (typeof window.QNA.claimNotificationOnce === 'function' && !window.QNA.claimNotificationOnce(incoming.id)) return;
        handle(incoming);
      };
      if (document.visibilityState === 'hidden') setTimeout(show, 600);
      else show();
    });

    const handle = (item) => {

      if (typeof window.QNA.showInfographicToastBanner === 'function') {
        window.QNA.showInfographicToastBanner(item);
      }

      if (item.sound !== false && typeof window.QNA.playInfographicNotificationSound === 'function') {
        window.QNA.playInfographicNotificationSound();
      }

      if (item.desktop !== false && typeof window.QNA.showInfographicDesktopNotification === 'function') {
        window.QNA.showInfographicDesktopNotification(item);
      }

      if (typeof window.QNA.updateInfographicTabBadge === 'function') {
        window.QNA.updateInfographicTabBadge(item.headline);
      }

    };

    return true;
  };

  const getSocket = () => {
    if (window.QNA.chatSocket) return window.QNA.chatSocket;
    if (typeof window.QNA.createChatSocketConnection === 'function' && typeof io === 'function') {
      try { return window.QNA.createChatSocketConnection(); } catch (_) {}
    }
    return null;
  };

  const current = getSocket();
  if (current) return attach(current);

  let tries = 0;
  const timer = setInterval(() => {
    tries += 1;
    const socket = getSocket();
    if (socket) {
      clearInterval(timer);
      attach(socket);
    } else if (tries >= 40) {
      clearInterval(timer);
    }
  }, 250);

  return true;
};
