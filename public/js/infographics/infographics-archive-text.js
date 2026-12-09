window.QNA = window.QNA || {};

window.QNA.infographicsArchiveText = function infographicsArchiveText(key) {
  const state = window.QNA.infographicsArchiveViewState;
  if (!state || !state.strings || !state.strings[state.uiLang]) {
    console.warn('[QNA] Infographics archive translations missing');
    return key;
  }
  return state.strings[state.uiLang][key] || key;
};
