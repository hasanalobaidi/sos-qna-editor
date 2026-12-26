// Kicks off the anabi term list fetch as soon as the template loads and re-renders
// the main text once it arrives. The promise is exposed so ready.js can await it,
// which keeps exports deterministic (the terms are always applied before capture).
(function() {
  window.QNA.anabiTerms = window.QNA.anabiTerms || [];
  window.QNA.anabiTermsReady = window.QNA.loadAnabiTerms().then(function(terms) {
    if (typeof window.QNA.lastHeadlineText === 'string') {
      window.QNA.setHeadline(window.QNA.lastHeadlineText);
    }
    return terms;
  });
})();
