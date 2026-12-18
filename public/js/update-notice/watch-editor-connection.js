// v3.10.37 — The editor watches its own connection (Hasan 2026-10-01). If the server cannot be reached
// for more than 5 seconds — for ANY reason (update, server down, crash, the user's internet) — the banner
// «⏳ جاري التحديث .. يرجى الانتظار» with a «تحديث الصفحة» button appears and exporting pauses.
// When the server answers again: same version → green «✅ عاد الاتصال» (hides after 5 s, no reload, no
// work lost); new version → green «✅ تم التحديث» + «إعادة التحميل».
// Signals: the Socket.IO link (disconnect / connect) and a light /api/version check (every 20 s while
// fine, every 5 s while down). Leaves an announced restart to install-server-update-listener.js.
// v3.13.39 — the check now calls /api/version-lite (≈80 bytes) instead of /api/version (195 KB compressed, the
// whole version.json): same answer field (version), same timings, same banners — only the download is tiny.
// One function per file (QNA rule).

function watchEditorConnection() {
  if (window.QNA.connectionWatchInstalled) return true;
  window.QNA.connectionWatchInstalled = true;
  var startVersion = '';
  var downSince = 0;
  var shown = false;
  var timer = null;
  var show = function (state, opts) {
    window.QNA.serverUpdateState = state === 'reconnected' ? '' : state;
    if (typeof window.QNA.showServerUpdateBanner === 'function') window.QNA.showServerUpdateBanner(state, opts || {});
  };
  var check = function () {
    fetch('/api/version-lite', { cache: 'no-store' }).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    }).then(function (info) {
      var v = (info && info.version) || '';
      window.QNA.bandwidthSaver = Boolean(info && info.saver); // v3.13.39 — «bandwidth saver» (Render bill watch)
      if (!startVersion) startVersion = v;
      downSince = 0;
      if (shown) {
        shown = false;
        if (v && startVersion && v !== startVersion) show('back', { version: v });
        else show('reconnected');
      }
      schedule(20000);
    }).catch(function () {
      if (!downSince) downSince = Date.now();
      if (!shown && Date.now() - downSince >= 5000 && window.QNA.serverUpdateState !== 'restarting') {
        shown = true;
        show('restarting');
      } else if (!shown && window.QNA.serverUpdateState === 'restarting') {
        shown = true; // an announced update already shows the banner; we only handle the way back
      }
      schedule(downSince && Date.now() - downSince < 5000 ? 2500 : 5000);
    });
  };
  var schedule = function (ms) { clearTimeout(timer); timer = setTimeout(check, ms); };
  var hook = function () {
    var socket = window.QNA.chatSocket;
    if (!socket || typeof socket.on !== 'function' || socket.__qnaConnWatch) return !!(socket && socket.__qnaConnWatch);
    socket.__qnaConnWatch = true;
    socket.on('disconnect', function () { if (!downSince) downSince = Date.now(); schedule(5200); });
    socket.on('connect', function () { if (downSince || shown) schedule(0); });
    return true;
  };
  var tries = 0;
  var hookTimer = setInterval(function () { tries += 1; if (hook() || tries > 40) clearInterval(hookTimer); }, 500);
  window.addEventListener('offline', function () { if (!downSince) downSince = Date.now(); schedule(5200); });
  window.addEventListener('online', function () { schedule(0); });
  check();
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.watchEditorConnection = watchEditorConnection;
}
if (typeof module !== 'undefined' && module.exports) module.exports = watchEditorConnection;
