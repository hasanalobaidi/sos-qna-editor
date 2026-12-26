// sos-qna-editor — a slim maroon (#8A1538) strip at the top of the editor so nobody mistakes this
// copy for the main one. Only in the editor page, never inside a template preview frame (it would
// end up in the exported picture).
(function () {
  var em = window.QNA_EMERGENCY = window.QNA_EMERGENCY || {};
  em.showBanner = function showEmergencyBanner() {
    if (window.top !== window.self) return;
    if (document.getElementById('qnaEmergencyBanner')) return;
    var bar = document.createElement('div');
    bar.id = 'qnaEmergencyBanner';
    bar.setAttribute('dir', 'rtl');
    bar.style.cssText = 'position:fixed;left:0;right:0;bottom:0;z-index:2147483646;background:#8A1538;color:#fff;'
      + 'font:600 13px/1.6 system-ui,sans-serif;text-align:center;padding:4px 10px;pointer-events:none;opacity:.94';
    // Same wording as the office mirror's banner (v3.14.131), so both emergency copies read alike.
    bar.textContent = '⚠ نسخة الطوارئ — هذه نسخة احتياطية مؤقتة من محرر قنا. الأرشيف غير متاح، احفظ منشوراتك على جهازك.'
      + '  (v' + (em.version || '') + ')';
    document.body.appendChild(bar);
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', em.showBanner);
  else em.showBanner();
})();
