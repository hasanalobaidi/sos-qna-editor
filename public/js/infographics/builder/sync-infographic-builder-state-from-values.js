// v3.10.97 — The builder card reads QNA.infographicBuilderState; the source of truth is
// window.infographicValues (it travels to export / archive). Copies the part ids + names across.
async function syncInfographicBuilderStateFromValues() {
  const QNA = window.QNA || {};
  const state = QNA.getInfographicBuilderState && QNA.getInfographicBuilderState();
  if (!state) return;
  const v = window.infographicValues || {};
  const ids = { head: v.builderHead, body: v.builderBody, base: v.builderBase };
  for (const area of ['head', 'body', 'base']) {
    if (!ids[area]) { state.choices[area] = null; continue; }
    const part = await QNA.loadInfographicBuilderPart(area, ids[area]);
    state.choices[area] = { id: ids[area], nameAr: (part && part.nameAr) || ids[area] };
    if (area === 'base' && part && part.needsBackgroundImage && v.backgroundId) state.choices.base.backgroundId = v.backgroundId;
  }
  state.group = v.builderGroup === 'general' ? 'general' : 'statements';
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.syncInfographicBuilderStateFromValues = syncInfographicBuilderStateFromValues;
}
if (typeof module !== 'undefined' && module.exports) module.exports = syncInfographicBuilderStateFromValues;
