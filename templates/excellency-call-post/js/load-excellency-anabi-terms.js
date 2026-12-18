// Loads this template's own anabi term list. Sorted longest-first so the most specific
// title wins when several overlap (e.g. "معالي رئيس مجلس الوزراء وزير الخارجية" beats
// "رئيس مجلس الوزراء"). Resolves to [] on any failure — a missing list must never break
// the preview.
window.QNA.loadExcellencyAnabiTerms = function() {
  return fetch('/sos-qna-editor/templates/excellency-call-post/anabi-terms.json')
    .then(function(res) { return res.json(); })
    .then(function(data) {
      const terms = (data && Array.isArray(data.terms) ? data.terms : [])
        .map(function(term) { return String(term).trim(); })
        .filter(function(term) { return term.length > 0; })
        .sort(function(a, b) { return b.length - a.length; });
      window.QNA.anabiTerms = terms;
      return terms;
    })
    .catch(function() {
      window.QNA.anabiTerms = [];
      return [];
    });
};
