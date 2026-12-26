// v3.12.44 / v3.14.35 — «الطقس» browser relay: on every open QNA editor/archive/admin page, check shortly after load
// (1.5 s), every 10 minutes, on mobile/tab foreground wake (visibilitychange / pageshow / online, 25 s cooldown), and
// immediately whenever the cloud server pushes 'weather:met-relay-needed' on Socket.IO. Quiet: nothing shown on screen.
// One function per file (Rule A1).

function installMetRelayWatch() {
  const Q = window.QNA = window.QNA || {};
  if (Q.metRelayWatchOn || typeof fetch !== 'function') return;
  Q.metRelayWatchOn = true;
  let lastTriggerAt = 0;
  const run = (forceNow) => {
    const now = Date.now();
    if (!forceNow && now - lastTriggerAt < 25000) return;
    lastTriggerAt = now;
    if (typeof Q.runMetRelayCheck === 'function') Q.runMetRelayCheck('', '').catch(() => {});
  };
  setTimeout(() => {
    if (typeof Q.runEmergencyMetRelayParam === 'function') {
      Q.runEmergencyMetRelayParam().then((ran) => { if (!ran) run(true); }).catch(() => run(true));
      return;
    }
    run(true);
  }, 1500);
  setInterval(() => run(true), 10 * 60 * 1000);
  if (typeof document !== 'undefined' && typeof document.addEventListener === 'function') {
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) run(false);
    });
  }
  if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
    window.addEventListener('pageshow', () => run(false));
    window.addEventListener('online', () => run(false));
  }
  let sockTries = 0;
  const sockTimer = setInterval(() => {
    let sock = Q.chatSocket || Q.videoArchiveSocket || Q._phoneCallSocket || Q.metRelaySocket;
    if (!sock && typeof window !== 'undefined' && typeof window.io === 'function' && sockTries >= 2) {
      if (typeof Q.createChatSocketConnection === 'function') {
        try { sock = Q.createChatSocketConnection(); } catch (_) {}
      } else {
        try {
          sock = Q.metRelaySocket = window.io({ path: '/sos-qna-editor/socket.io', transports: ['websocket', 'polling'] });
          if (sock && typeof sock.once === 'function') {
            sock.once('connect_error', (err) => {
              if (err && /unauthorized/i.test(String(err.message || ''))) {
                try { sock.disconnect(); } catch (_) {}
              }
            });
          }
        } catch (_) {}
      }
    }
    if (!sock || typeof sock.on !== 'function') {
      if (++sockTries >= 30) clearInterval(sockTimer);
      return;
    }
    clearInterval(sockTimer);
    if (sock.__qnaMetRelayBound) return;
    sock.__qnaMetRelayBound = true;
    sock.on('weather:met-relay-needed', () => run(true));
  }, 2000);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installMetRelayWatch = installMetRelayWatch;
  installMetRelayWatch();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installMetRelayWatch;
