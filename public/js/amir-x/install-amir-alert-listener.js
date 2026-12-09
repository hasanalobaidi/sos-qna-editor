window.QNA = window.QNA || {};

// Listens on the socket the chat widget already opened and shows the banner when the server
// says the Amir has posted.
//
// It REUSES that connection rather than opening a second one: the chat socket is already
// authenticated, already carries this user's name and role, and already reconnects itself when
// the network drops. A second socket would double every reconnection and prove nothing extra.
//
// If the socket does not exist yet - the chat widget loads a moment later on a slow page - it
// is retried a few times and then given up on quietly.
window.QNA.installAmirAlertListener = function installAmirAlertListener() {
  if (window.QNA.amirAlertInstalled) return true;

  const attach = (socket) => {
    if (!socket || window.QNA.amirAlertInstalled) return false;
    window.QNA.amirAlertInstalled = true;
    socket.on('amir:new-post', (alert) => {
      // v3.10.56 — a notice about the MONITOR (disconnected / reconnected) is not a post: show the
      // quiet card only - never open the Amir X template, never ring the alarm.
      const isHealthNotice = typeof window.QNA.isAmirHealthNotice === 'function'
        ? window.QNA.isAmirHealthNotice(alert)
        : Boolean(alert && alert.isHealth);
      // v3.11.05 — monitor notices now have their own event ('amir:watch-health',
      // install-amir-watch-health-listener.js). One arriving here (an older server) is dropped:
      // never shown, never treated as a post.
      if (isHealthNotice) {
        console.warn('[QNA] Amir watch notice on the post channel ignored');
        return;
      }
      const isRtlOrArabic = document.documentElement.dir === 'rtl'
        || (document.documentElement.lang && document.documentElement.lang.startsWith('ar'))
        || (window.QNA && typeof window.QNA.getContentLanguage === 'function' && window.QNA.getContentLanguage() === 'ar')
        || (window.QNA && window.QNA.editorProfile && window.QNA.editorProfile.section === 'editors');

      const postText = (alert && (alert.postText || (alert.post && alert.post.text))) || '';

      // v3.11.10 — the editor switches to the Amir X template by itself ONLY on the admin's page
      // (should-auto-open-amir-x-alert.js). A user keeps the post he is working on; the banner's
      // «تصميم المنشور في المحرر» opens it when he is ready. Never imports "the latest" post.
      const autoOpen = typeof window.QNA.shouldAutoOpenAmirXAlert === 'function'
        ? window.QNA.shouldAutoOpenAmirXAlert()
        : false;
      if (autoOpen && isRtlOrArabic && typeof window.QNA.openAmirXInCurrentEditor === 'function') {
        window.QNA.openAmirXInCurrentEditor(postText, { noLatestImport: true });
      } else if (autoOpen && window.QNA.openAmirXAlertWindow) {
        window.QNA.openAmirXAlertWindow(alert);
      }

      if (typeof window.QNA.showAmirAlertBanner === 'function') window.QNA.showAmirAlertBanner(alert);
      if (alert && alert.sound !== false && typeof window.QNA.playAmirAlertSound === 'function') {
        window.QNA.playAmirAlertSound();
      }
    });
    return true;
  };

  const getSocket = () => {
    if (window.QNA.chatSocket) return window.QNA.chatSocket;
    if (typeof window.QNA.createChatSocketConnection === 'function' && typeof io === 'function') {
      try { return window.QNA.createChatSocketConnection(); } catch (e) {}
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
  }, 500);
  return false;
};
