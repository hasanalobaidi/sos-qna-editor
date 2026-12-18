// v3.10.97 — Wiring only: before any export of a «عام» infographic (builder or ready-made), stop
// it when a portrait is missing or a text box was not edited (v3.11.34: those may go out as training only). Runs in the window capture phase,
// so it comes before the approval window and the export itself. الثوابت / sport / other sections
// are not touched (meta.section must be «عام»).
function installGeneralInfographicExportCheck() {
  window.QNA = window.QNA || {};
  if (window.QNA.generalExportCheckInstalled) return;
  window.QNA.generalExportCheckInstalled = true;
  window.addEventListener('click', (event) => {
    const button = event.target && event.target.closest ? event.target.closest('[id^="btnExport"]') : null;
    if (!button) return;
    // v3.11.34: second click of a «تدريب فقط» export (already checked and answered)
    if (button.dataset.qnaTrainingOnly === '1') { delete button.dataset.qnaTrainingOnly; return; }
    const id = (window.state && window.state.template) || '';
    if (!id.startsWith('infographic-')) return;
    const meta = (window.QNA.infographicMetaCache || {})[id];
    if (!meta || meta.section !== 'عام') return;
    const values = { ...(window.infographicValues || {}) };
    for (const el of document.querySelectorAll('#weeklyBriefingInputsSection [id^="info_field_"]')) {
      values[el.id.slice('info_field_'.length)] = el.value;
    }
    const problems = window.QNA.findInfographicExportProblems(meta, values);
    if (!problems.photos.length && !problems.texts.length && !problems.noParts && !(problems.blankAreas && problems.blankAreas.length)) return; // v3.11.18: blank areas
    event.preventDefault();
    event.stopImmediatePropagation();
    // v3.11.34 / v3.11.36 (Hasan): only a completely empty builder blocks; texts not edited, pictures not
    // set or areas left blank / «اختيار» → may be exported for testing and learning only (no notification,
    // «غير معتمد / للتدريب»).
    const blocking = problems.noParts;
    if (!blocking && typeof window.QNA.exportInfographicForTrainingOnly === 'function') {
      window.QNA.exportInfographicForTrainingOnly(button, problems);
      return;
    }
    window.QNA.showInfographicExportProblems(problems);
  }, true);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installGeneralInfographicExportCheck = installGeneralInfographicExportCheck;
  installGeneralInfographicExportCheck();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installGeneralInfographicExportCheck;
