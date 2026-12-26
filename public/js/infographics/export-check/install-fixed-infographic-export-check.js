// v3.14.140 — «الثوابت» manual export (Hasan, 2026-12-09: «apply it to all info الثوابت … in manual export»): a
// post with a data field not filled (findFixedInfographicMissingFields) can NOT be approved. The same window as
// the «عام» check: complete it, or export for training only («غير معتمد / للتدريب» yellow badge, no
// notification) — exportInfographicForTrainingOnly. Values are read like the «عام» check (infographicValues +
// the open inputs). Window capture phase → before the approval gate. Templates with their own check are
// skipped (rules.skipTemplates). Automatic jobs save on the server and never come here.
// One function per file (QNA rule).

function installFixedInfographicExportCheck() {
  window.QNA = window.QNA || {};
  if (window.QNA.fixedExportCheckInstalled) return true;
  window.QNA.fixedExportCheckInstalled = true;
  window.addEventListener('click', function (event) {
    var button = event.target && event.target.closest ? event.target.closest('[id^="btnExport"]') : null;
    if (!button) return;
    // second click of a «تدريب فقط» export (already checked and answered)
    if (button.dataset.qnaTrainingOnly === '1' || button.dataset.qnaApprovalPass === '1') return;
    var QNA = window.QNA;
    var id = (window.state && window.state.template) || '';
    if (!id.startsWith('infographic-') || typeof QNA.getFixedInfographicExportRules !== 'function') return;
    var rules = QNA.getFixedInfographicExportRules();
    if (rules.skipTemplates.indexOf(id) !== -1) return;
    var meta = (QNA.infographicMetaCache || {})[id];
    if (!meta || meta.section !== rules.section) return;
    var values = Object.assign({}, window.infographicValues || {});
    Array.prototype.forEach.call(document.querySelectorAll('[id^="info_field_"]'), function (el) {
      if (!('value' in el)) return;
      var key = el.id.slice('info_field_'.length);
      // v3.14.143 (Carbon review): «اسم آخر (كتابة يدوية)» — the company <select> holds '__custom__', the typed
      // name lives in its picker; a blank typed name must count as empty, never as '__custom__'.
      if (el.value === '__custom__') {
        var picker = (QNA.stockClosingControllers || []).find(function (c) { return c.fieldKey === key; });
        values[key] = picker && typeof picker.getValue === 'function' ? String(picker.getValue() || '') : '';
        return;
      }
      values[key] = el.value;
    });
    var texts = QNA.findFixedInfographicMissingFields(meta, values, rules);
    if (!texts.length) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    var problems = { photos: [], texts: texts };
    if (typeof QNA.exportInfographicForTrainingOnly === 'function') {
      QNA.exportInfographicForTrainingOnly(button, problems);
    } else if (typeof QNA.showInfographicExportProblems === 'function') {
      QNA.showInfographicExportProblems(problems);
    }
  }, true);
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installFixedInfographicExportCheck = installFixedInfographicExportCheck;
  if (typeof document !== 'undefined') installFixedInfographicExportCheck();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installFixedInfographicExportCheck;
