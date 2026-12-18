// v3.10.53 — الثوابت: ONE click on «تصدير / حفظ» exports everything, from the Arabic OR the English view
// (Hasan 2026-10-02: "the exported should be arabic all available sizes, and english with available sizes,
// the one hit to export / save for all").
// Replaces the v3.10.45 window «جميع اللغات والمقاسات المرتبطة / النسخة الإنجليزية فقط / إلغاء»
// (install-fixed-english-export-scope-gate.js is no longer loaded by index.html; its files are kept).
// On the English view it sets window.QNA.fixedEnglishExportScope = 'all', so buildExportItems builds the Arabic
// post + its other sizes + this (edited) English copy — the same set as exporting from the Arabic view.
// On any other template the scope is cleared. Capture listener on window → runs before the approval window
// (document listener), which then follows as usual. One function per file (Rule A1).

function installFixedEnglishExportAlwaysAll() {
  if (!window.QNA) window.QNA = {};
  if (window.QNA.fixedEnglishAlwaysAllInstalled) return true;
  window.QNA.fixedEnglishAlwaysAllInstalled = true;
  window.addEventListener('click', function (event) {
    var target = event.target && event.target.closest ? event.target.closest('[id^="btnExport"]') : null;
    if (!target) return;
    var tpl = (window.state && window.state.template) || document.body.getAttribute('data-template') || '';
    var isEnglishFixed = typeof window.QNA.isEnglishFixedTemplate === 'function' && window.QNA.isEnglishFixedTemplate(tpl);
    window.QNA.fixedEnglishExportScope = isEnglishFixed ? 'all' : '';
  }, true);
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installFixedEnglishExportAlwaysAll = installFixedEnglishExportAlwaysAll;
  if (typeof document !== 'undefined') installFixedEnglishExportAlwaysAll();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installFixedEnglishExportAlwaysAll;
