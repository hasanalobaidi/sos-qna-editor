// v3.10.45 — On the ENGLISH view of a الثوابت infographic, every save/export button first asks:
// all linked languages and sizes, or English only (ask-fixed-english-export-scope.js). The answer is kept
// in window.QNA.fixedEnglishExportScope for buildExportItems, then the same button is clicked again and the
// approval window (v3.10.34) follows as usual. Listens on window (capture) so it runs before the approval
// gate, which listens on document. Cancel = nothing happens. One function per file (Rule A1).

function installFixedEnglishExportScopeGate() {
  if (window.QNA.fixedEnglishScopeGateInstalled) return true;
  window.QNA.fixedEnglishScopeGateInstalled = true;
  window.addEventListener('click', function (event) {
    var target = event.target && event.target.closest ? event.target.closest('[id^="btnExport"]') : null;
    if (!target) return;
    if (target.dataset.qnaApprovalPass === '1') return; // second click from the approval window
    if (target.dataset.qnaScopePass === '1') { delete target.dataset.qnaScopePass; return; }
    var tpl = (window.state && window.state.template) || document.body.getAttribute('data-template') || '';
    window.QNA.fixedEnglishExportScope = '';
    if (typeof window.QNA.isEnglishFixedTemplate !== 'function' || !window.QNA.isEnglishFixedTemplate(tpl)) return;
    if (typeof window.QNA.askFixedEnglishExportScope !== 'function') return;
    event.preventDefault();
    event.stopImmediatePropagation();
    window.QNA.askFixedEnglishExportScope().then(function (scope) {
      if (!scope) return;
      window.QNA.fixedEnglishExportScope = scope;
      target.dataset.qnaScopePass = '1';
      target.click();
    });
  }, true);
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installFixedEnglishExportScopeGate = installFixedEnglishExportScopeGate;
  if (typeof document !== 'undefined') installFixedEnglishExportScopeGate();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installFixedEnglishExportScopeGate;
