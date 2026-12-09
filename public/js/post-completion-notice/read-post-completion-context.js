window.QNA = window.QNA || {};
window.QNA.readPostCompletionContext = function readPostCompletionContext() {
  const state = window.state;
  if (!state) { console.warn('[QNA] Post review state missing'); return null; }
  if (/^infographic-/.test(state.template || '') || window.QNA.isInfographicTemplate?.(state.template)) return null;
  const meta = typeof activeTemplateMeta !== 'undefined' ? activeTemplateMeta : {};
  const secondary = state.secondary === true || state.secondary === 'true' || state.secondary === '1' || state.logoMode === 'secondary' || state.template === 'post-image';
  const t2Defaults = ['التمهيدي', 'Preliminary', 'Préliminaire', 'Vorläufig', 'Preliminar', 'Предварительно'];
  if (window.QNA.getDefaultSubtitleText) t2Defaults.push(window.QNA.getDefaultSubtitleText());
  return {
    state,
    used: {
      image: window.QNA.isReviewFieldVisible('dropZone'),
      t2: !secondary && !state.t2Hide && window.QNA.isReviewFieldVisible('t2Input'),
      headline: !secondary && window.QNA.isReviewFieldVisible('headlineInput')
    },
    defaults: { t2: t2Defaults, headline: [meta?.fields?.headline?.default] }
  };
};
