// v3.10.97 — Wiring only: a layout picked in the chooser window (or an AI plate for «الجزء السفلي»)
// now changes the canvas: it opens the builder template with that part.
function installInfographicBuilderChoiceListener() {
  if (window.QNA && window.QNA.infographicBuilderChoiceListening) return;
  window.QNA = window.QNA || {};
  window.QNA.infographicBuilderChoiceListening = true;
  document.addEventListener('qna:infographic-builder-change', (event) => {
    const detail = event.detail || {};
    if (!/^(head|body|base)$/.test(String(detail.part)) || !detail.layout) return;
    const isAi = String(detail.layout).startsWith('ai-background:');
    const layout = isAi ? 'base-background' : detail.layout;
    const choices = { [detail.part]: layout };
    // A generated plate becomes the infographic background (it carries the lower picture).
    if (isAi) {
      const chosen = detail.choices && detail.choices.base;
      choices.backgroundId = (chosen && chosen.backgroundId) || String(detail.layout).slice('ai-background:'.length);
    }
    window.QNA.activateInfographicBuilder(choices).catch((error) => console.warn('[QNA] builder choice failed', error));
  });
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installInfographicBuilderChoiceListener = installInfographicBuilderChoiceListener;
  installInfographicBuilderChoiceListener();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installInfographicBuilderChoiceListener;
