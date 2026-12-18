// v3.10.97 — Wiring only: after window.selectGeneralInfographic('infographic-builder') has run
// (menus, backgrounds, preview frame), the builder draws its own panels. Every other template
// goes through the original function unchanged. Load after select-general-infographic.js and
// before init-infographics-feature.js.
function installInfographicBuilderSelectHook() {
  const original = window.selectGeneralInfographic;
  if (typeof original !== 'function') { console.warn('[QNA] builder: selectGeneralInfographic missing'); return; }
  if (original.qnaBuilderHooked) return;
  const hooked = async function selectGeneralInfographicWithBuilder(id) {
    const result = await original.apply(this, arguments);
    if (id === 'infographic-builder' && window.state && window.state.template === 'infographic-builder') {
      try { await window.QNA.renderInfographicBuilderPanels(); }
      catch (error) { console.warn('[QNA] builder panels failed', error); }
    }
    return result;
  };
  hooked.qnaBuilderHooked = true;
  window.selectGeneralInfographic = hooked;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installInfographicBuilderSelectHook = installInfographicBuilderSelectHook;
  installInfographicBuilderSelectHook();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installInfographicBuilderSelectHook;
