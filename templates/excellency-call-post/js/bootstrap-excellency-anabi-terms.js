// Starts this template's anabi term fetch on load and re-renders the call text once it
// arrives. The promise is exposed so ready.js can await it, keeping exports deterministic.
(function() {
  window.QNA.anabiTerms = window.QNA.anabiTerms || [];
  window.QNA.anabiTermsReady = window.QNA.loadExcellencyAnabiTerms().then(function(terms) {
    if (typeof window.QNA.lastHeadlineText === 'string') {
      window.QNA.setHeadline(window.QNA.lastHeadlineText);
    }
    return terms;
  });
})();
