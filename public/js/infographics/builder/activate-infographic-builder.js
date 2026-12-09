// v3.10.97 — Opens the builder template (if another template is open) with the given choices,
// then draws its panels. choices: { group?, head?, body?, base? } — missing ones keep their value.
async function activateInfographicBuilder(choices = {}) {
  const v = () => (window.infographicValues ||= {});
  const applyChoices = () => {
    const values = v();
    if (choices.group) values.builderGroup = choices.group;
    if (choices.head !== undefined) values.builderHead = choices.head; // '' = «اختيار» (v3.11.06)
    if (choices.body !== undefined) values.builderBody = choices.body; // '' = «اختيار» (v3.11.06)
    if (choices.base !== undefined) values.builderBase = choices.base; // '' = «اختيار» (v3.11.06)
    if (choices.backgroundId) values.backgroundId = choices.backgroundId;
  };
  if (!window.state || window.state.template !== 'infographic-builder') {
    window.infographicValuesByTemplate ||= {};
    const saved = window.infographicValuesByTemplate['infographic-builder'] ||= {};
    if (choices.group) saved.builderGroup = choices.group;
    if (choices.head !== undefined) saved.builderHead = choices.head;
    if (choices.body !== undefined) saved.builderBody = choices.body;
    if (choices.base !== undefined) saved.builderBase = choices.base;
    if (choices.backgroundId) { saved.backgroundId = choices.backgroundId; delete saved.backgroundImage; }
    await window.selectGeneralInfographic('infographic-builder');
    // the select hook drew the panels; the background selector may have applied its default
    if (choices.backgroundId && typeof window.applyInfographicBackground === 'function') {
      window.applyInfographicBackground(choices.backgroundId);
    }
    return;
  }
  applyChoices();
  if (choices.backgroundId && typeof window.applyInfographicBackground === 'function') {
    window.applyInfographicBackground(choices.backgroundId);
  }
  await window.QNA.renderInfographicBuilderPanels();
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.activateInfographicBuilder = activateInfographicBuilder;
}
if (typeof module !== 'undefined' && module.exports) module.exports = activateInfographicBuilder;
