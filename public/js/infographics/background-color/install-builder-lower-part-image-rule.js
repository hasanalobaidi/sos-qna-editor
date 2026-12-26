// v3.11.31 — Wiring only for keep-builder-lower-part-off-image.js:
//   • wraps QNA.activateInfographicBuilder → after a lower part is chosen: rule 'part';
//   • backgrounds dropdown changed by the user, or a generated / uploaded plate applied
//     (wraps QNA.applyGeneratedBackgroundChoice) → rule 'background'.
// The originals are called unchanged.
function installBuilderLowerPartImageRule() {
  const QNA = window.QNA = window.QNA || {};
  if (QNA.builderLowerPartImageRuleInstalled) return;
  const activate = QNA.activateInfographicBuilder;
  const applyGenerated = QNA.applyGeneratedBackgroundChoice;
  if (typeof activate !== 'function') { console.warn('[QNA] lower part rule: activateInfographicBuilder missing'); return; }
  QNA.builderLowerPartImageRuleInstalled = true;
  QNA.activateInfographicBuilder = async function activateInfographicBuilderWithImageRule(choices = {}) {
    const result = await activate.apply(this, arguments);
    if (choices && choices.base && choices.base !== 'base-background' && !choices.backgroundId) {
      try { await QNA.keepBuilderLowerPartOffImage('part'); } catch (error) { console.warn('[QNA] lower part rule failed', error); }
    }
    return result;
  };
  if (typeof applyGenerated === 'function') {
    QNA.applyGeneratedBackgroundChoice = function applyGeneratedBackgroundChoiceWithImageRule() {
      const item = applyGenerated.apply(this, arguments);
      QNA.keepBuilderLowerPartOffImage('background').catch((error) => console.warn('[QNA] lower part rule failed', error));
      return item;
    };
  }
  document.addEventListener('change', (event) => {
    if (!event.target || event.target.id !== 'infographicBackgroundSelect') return;
    setTimeout(() => QNA.keepBuilderLowerPartOffImage('background').catch((error) => console.warn('[QNA] lower part rule failed', error)), 0);
  });
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installBuilderLowerPartImageRule = installBuilderLowerPartImageRule;
  installBuilderLowerPartImageRule();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installBuilderLowerPartImageRule;
