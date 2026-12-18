// sos-qna-editor — hides the buttons that need the server (archives, admin, beta link, sign-out, chat),
// so editors are not sent to pages that do not exist in the emergency copy. CSS only: the editor's own
// code still finds every element it expects.
(function () {
  var em = window.QNA_EMERGENCY = window.QNA_EMERGENCY || {};
  em.hideServerOnlyControls = function hideServerOnlyControls() {
    if (document.getElementById('qnaEmergencyHideCss')) return;
    var css = document.createElement('style');
    css.id = 'qnaEmergencyHideCss';
    css.textContent = [
      '#btnOpenArchivePage', '#btnOpenInfographicsArchivePage', '#btnOpenVideoArchivePage',
      '#adminMonitorLink', '#betaModeLink', 'a[href*="/archive"]', 'a[href*="/admin"]',
      '#signOutBtn', '.sign-out-btn', '#chatWidgetButton', '.chat-widget-button', '*:has(> #chatWidgetButtonText)'
    ].join(',') + '{display:none !important}';
    (document.head || document.documentElement).appendChild(css);
  };
  em.hideServerOnlyControls();
})();
