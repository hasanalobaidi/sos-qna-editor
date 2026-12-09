// v3.11.18 — Wiring only: wraps window.resetInfographicFields (original unchanged).
// Hasan (2026-10-18): after «تفريغ الحقول / منشور جديد» the canvas of the builder was blank (the
// reset empties builderHead / builderBody / builderBase too) but the left panel still listed the old
// parts' texts and the right panel «صورة المسؤول 1 / 2» — "no part is selected yet". Now the builder
// group is kept and the panels + card are redrawn from the (blank) values: both panels stay empty
// until a part is chosen, then show only that part's options.
function installInfographicBuilderResetRefresh() {
  const original = window.resetInfographicFields;
  if (typeof original !== 'function') { console.warn('[QNA] builder reset refresh: reset missing'); return; }
  if (original.qnaBuilderRefresh) return;
  const wrapped = function resetInfographicFieldsWithBuilderRefresh() {
    const isBuilder = window.state && window.state.template === 'infographic-builder';
    const group = isBuilder ? (window.infographicValues || {}).builderGroup : '';
    const result = original.apply(this, arguments);
    if (isBuilder) {
      if (group) window.infographicValues.builderGroup = group;
      // v3.11.62 bug fix (Hasan, beta screenshot): the reset left every builder text as '' — a part chosen
      // afterwards kept those empty values instead of its sample texts, and an empty text hides its box, so the
      // whole part (e.g. middle body-p19) stayed invisible. Forget them: the next chosen part starts fresh.
      const v = window.infographicValues;
      for (const key of Object.keys(window.QNA?.infographicBuilderSamples || {})) {
        if (v[key] === '') delete v[key];
      }
      Promise.resolve(window.QNA?.renderInfographicBuilderPanels?.())
        .catch((error) => console.warn('[QNA] builder reset refresh failed', error));
    }
    return result;
  };
  wrapped.qnaBuilderRefresh = true;
  window.resetInfographicFields = wrapped;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installInfographicBuilderResetRefresh = installInfographicBuilderResetRefresh;
  installInfographicBuilderResetRefresh();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installInfographicBuilderResetRefresh;
