// v3.11.21 — Saves the canvas copies list (value «builderExtras») and redraws the builder: panels
// (a text copy gets its own field), card and preview. Resolves when the panels are drawn.
async function writeBuilderExtras(list) {
  const QNA = window.QNA || {};
  const v = (window.infographicValues ||= {});
  v.builderExtras = list && list.length ? JSON.stringify(list) : '';
  const id = window.state?.template;
  if (id) {
    window.infographicValuesByTemplate ||= {};
    window.infographicValuesByTemplate[id] ||= {};
    window.infographicValuesByTemplate[id].builderExtras = v.builderExtras;
  }
  if (typeof QNA.renderInfographicBuilderPanels === 'function') await QNA.renderInfographicBuilderPanels();
  else QNA.pushInfographicBuilderValuesToFrame?.();
  const fw = document.getElementById('previewFrame')?.contentWindow;
  await Promise.resolve(fw && fw.__builderRendering);
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.writeBuilderExtras = writeBuilderExtras;
}
if (typeof module !== 'undefined' && module.exports) module.exports = writeBuilderExtras;
