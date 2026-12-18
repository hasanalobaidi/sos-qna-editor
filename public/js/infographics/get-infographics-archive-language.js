window.QNA = window.QNA || {};

window.QNA.getInfographicsArchiveLanguage = function getInfographicsArchiveLanguage() {
  const state = window.QNA.infographicsArchiveViewState;
  return state ? state.uiLang : 'ar';
};
