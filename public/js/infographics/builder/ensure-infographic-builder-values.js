// v3.10.97 — Makes window.infographicValues complete for the chosen parts: group, the three part ids
// and every text default. A text the editor has not touched (still the sample of ANY part) is
// replaced by the sample of the part now chosen; typed text is kept when a part changes.
// Returns the three part definitions [head, body, base].
async function ensureInfographicBuilderValues() {
  const QNA = window.QNA || {};
  window.infographicValues ||= {};
  const v = window.infographicValues;
  if (v.builderGroup !== 'general') v.builderGroup = 'statements';
  const defaults = QNA.getInfographicBuilderDefaultChoices(v.builderGroup);
  v.builderHead ||= defaults.head;
  v.builderBody ||= defaults.body;
  v.builderBase ||= defaults.base;
  const loaded = await Promise.all([
    QNA.loadInfographicBuilderPart('head', v.builderHead),
    QNA.loadInfographicBuilderPart('body', v.builderBody),
    QNA.loadInfographicBuilderPart('base', v.builderBase)
  ]);
  // v3.11.21: canvas copies (Cmd/Ctrl+D) are items of their source's part
  const withObjects = await import('/sos-qna-editor/public/js/infographics/builder-objects/append-added-builder-objects.js?v=31205').then((m) => m.appendAddedBuilderObjects(loaded, v));
  const parts = typeof QNA.addBuilderExtrasToParts === 'function' ? QNA.addBuilderExtrasToParts(withObjects, v.builderExtras) : withObjects;
  QNA.infographicBuilderSamples ||= {};
  const samples = QNA.infographicBuilderSamples;
  for (const part of parts) {
    for (const t of (part && part.texts) || []) {
      samples[t.key] ||= new Set();
      samples[t.key].add(t.default);
    }
  }
  for (const part of parts) {
    for (const t of (part && part.texts) || []) {
      const current = v[t.key];
      if (current === undefined || current === null || (samples[t.key].has(current) && current !== t.default)) {
        v[t.key] = t.default;
      }
    }
  }
  // Archive cards and file names use «headline».
  if (typeof v.head_title === 'string') v.headline = v.head_title;
  return parts;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.ensureInfographicBuilderValues = ensureInfographicBuilderValues;
}
if (typeof module !== 'undefined' && module.exports) module.exports = ensureInfographicBuilderValues;
