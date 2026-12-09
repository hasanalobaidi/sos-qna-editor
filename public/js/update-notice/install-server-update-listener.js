// v3.10.32 — Listens for 'qna:server-update' on the editor's Socket.IO connection (same socket the chat
// uses) and drives the banner: prewarn → admin's message; restarting → pause exports and check
// /api/version every 5 s; when it answers again → green «✅ تم التحديث» with a reload button.
// v3.13.39 — polls /api/version-lite (≈80 bytes) instead of the 195 KB /api/version; same behaviour.
// One function per file (QNA rule).

function installServerUpdateListener() {
  if (window.QNA.serverUpdateListenerInstalled) return true;
  if (typeof window.QNA.blockExportWhileUpdating === 'function') window.QNA.blockExportWhileUpdating();

  var show = function (state, opts) {
    window.QNA.serverUpdateState = state;
    if (typeof window.QNA.showServerUpdateBanner === 'function') window.QNA.showServerUpdateBanner(state, opts);
  };
  var waitForNewVersion = function (oldVersion) {
    var tries = 0;
    var timer = setInterval(function () {
      tries += 1;
      fetch('/api/version-lite', { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (info) {
        if (!info || !info.version) return;
        clearInterval(timer);
        show('back', { version: info.version !== oldVersion ? info.version : '' });
      }).catch(function () {});
      if (tries >= 120) clearInterval(timer); // give up after 10 minutes; the banner stays
    }, 5000);
  };
  var attach = function (socket) {
    if (!socket || window.QNA.serverUpdateListenerInstalled) return false;
    window.QNA.serverUpdateListenerInstalled = true;
    socket.on('qna:server-update', function (notice) {
      if (!notice) return;
      if (notice.kind === 'prewarn') {
        if (window.QNA.serverUpdateState !== 'restarting') show('prewarn', { message: notice.message });
        return;
      }
      show('restarting', {});
      waitForNewVersion(notice.version || '');
    });
    return true;
  };
  var getSocket = function () {
    if (window.QNA.chatSocket) return window.QNA.chatSocket;
    if (typeof window.QNA.createChatSocketConnection === 'function' && typeof io === 'function') {
      try { return window.QNA.createChatSocketConnection(); } catch (_) {}
    }
    return null;
  };
  if (attach(getSocket())) return true;
  var tries = 0;
  var timer = setInterval(function () {
    tries += 1;
    if (attach(getSocket()) || tries >= 40) clearInterval(timer);
  }, 250);
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installServerUpdateListener = installServerUpdateListener;
}
if (typeof module !== 'undefined' && module.exports) module.exports = installServerUpdateListener;
