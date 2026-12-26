// sos-qna-editor — the main editor's service worker is built for a server (it shows «جاري التحديث» when
// the server restarts). The emergency copy uses none: remove any that a browser kept for this site.
(function () {
  var em = window.QNA_EMERGENCY = window.QNA_EMERGENCY || {};
  em.unregisterServiceWorkers = function unregisterOldServiceWorkers() {
    if (!('serviceWorker' in navigator) || !navigator.serviceWorker.getRegistrations) return;
    // The editor still asks to install its PWA worker; answer «not here» without asking the browser.
    navigator.serviceWorker.register = function () {
      return Promise.reject(new Error('sos-qna-editor: no service worker in the emergency copy'));
    };
    navigator.serviceWorker.getRegistrations().then(function (regs) {
      regs.forEach(function (r) { r.unregister(); });
    }).catch(function () {});
  };
  em.unregisterServiceWorkers();
})();
