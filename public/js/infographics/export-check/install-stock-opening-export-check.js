// v3.14.139 — «افتتاح البورصة» / «افتتاحية البورصة» (Hasan, 2026-12-09: «the export can not go if missing or wrong
// number … it can go but not as approved, it can go for training purposes with yellow badge»).
// Before any export: if the points or the index is empty / still the «00.00» / «00000» placeholder, or a sector is empty (not in the QNA article, or the article's
// number did not match index × percent, so it was left empty and marked red), the post can NOT be approved.
// The same window as the «عام» check asks: complete it, or export for training only («غير معتمد / للتدريب»
// badge, no new-infographic notification) — exportInfographicForTrainingOnly. Once the editor types the
// missing value, the normal approval window comes back. Window capture phase → runs before the approval gate.
// Arabic, story and (v3.14.143) English views: the same fields, the same placeholder rule.
// One function per file (QNA rule).

function installStockOpeningExportCheck() {
  window.QNA = window.QNA || {};
  if (window.QNA.stockOpeningExportCheckInstalled) return true;
  window.QNA.stockOpeningExportCheckInstalled = true;
  var TEMPLATES = ['infographic-stock-opening', 'infographic-stock-opening-story', 'infographic-qse-index', 'infographic-qse-index-story',
    'infographic-stock-opening-en', 'infographic-stock-opening-story-en', 'infographic-qse-index-en']; // v3.14.143 English views (Carbon review)
  var LABELS = {
    change: 'عدد النقاط (تحت السهم)', index: 'مستوى المؤشر العام', sector0: 'قطاع النقل', sector1: 'قطاع الصناعة',
    sector2: 'القطاع العقاري', sector3: 'قطاع الخدمات والسلع الاستهلاكية', sector4: 'قطاع البنوك والخدمات المالية',
    sector5: 'قطاع التأمين', sector6: 'قطاع الاتصالات'
  };
  window.addEventListener('click', function (event) {
    var button = event.target && event.target.closest ? event.target.closest('[id^="btnExport"]') : null;
    if (!button) return;
    // second click of a «تدريب فقط» export (already checked and answered)
    if (button.dataset.qnaTrainingOnly === '1' || button.dataset.qnaApprovalPass === '1') return;
    var id = (window.state && window.state.template) || '';
    if (TEMPLATES.indexOf(id) === -1) return;
    var texts = [];
    Object.keys(LABELS).forEach(function (key) {
      var input = document.getElementById('info_field_' + key);
      if (!input) return;
      var value = String(input.value == null ? '' : input.value).trim();
      // the template placeholders «00.00» (points) and «00000» (index) count as missing — that is how
      // «00.00» went out on 9 Dec. A sector may really be «0.00 %» (unchanged), so only empty counts there.
      var placeholder = (key === 'change' || key === 'index') && /^[0٠]+(?:[.,٫][0٠]+)?$/.test(value.replace(/[,\s]/g, ''));
      if (!value || placeholder) texts.push({ key: key, label: LABELS[key] + (value ? ' (' + value + ')' : ' (فارغ)') });
    });
    if (!texts.length) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    var problems = { photos: [], texts: texts };
    if (typeof window.QNA.exportInfographicForTrainingOnly === 'function') {
      window.QNA.exportInfographicForTrainingOnly(button, problems);
    } else if (typeof window.QNA.showInfographicExportProblems === 'function') {
      window.QNA.showInfographicExportProblems(problems);
    }
  }, true);
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installStockOpeningExportCheck = installStockOpeningExportCheck;
  if (typeof document !== 'undefined') installStockOpeningExportCheck();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installStockOpeningExportCheck;
