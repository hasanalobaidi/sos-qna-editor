window.QNA = window.QNA || {};
window.QNA.checkTextTemplateAdvice = function checkTextTemplateAdvice() {
  const state = window.state, advice = window.QNA.postTextAdvice;
  if (!state || !advice) { console.warn('[QNA] Text advice state missing'); return; }
  if (!/^new-templates-51-(?:general-intl|local|economy|culture|sports|tech|misc|gray)$/.test(state.template || '')) {
    advice.lastMatch = ''; window.QNA.closeTextTemplateAdvice(); return;
  }
  // Keep fields separate: three words cannot be assembled across headline and subtitle.
  if (state.secondary === true || state.secondary === 'true' || state.secondary === '1' || state.logoMode === 'secondary' || state.template === 'post-image') {
    advice.lastMatch = ''; window.QNA.closeTextTemplateAdvice(); return;
  }
  let match = window.QNA.findTextTemplateReference(state.headline);
  if (!match && !state.t2Hide) match = window.QNA.findTextTemplateReference(state.t2);
  if (!match) { advice.lastMatch = ''; window.QNA.closeTextTemplateAdvice(); return; }
  if (match === advice.lastMatch) return;
  advice.lastMatch = match; window.QNA.showPreviewTextAdvice(match);
};
