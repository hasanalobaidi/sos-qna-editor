// sos-qna-editor — routes every fetch() of this page through answerRequest. Installed once, before any
// editor script runs (the build puts it at the top of <head>).
(function () {
  var em = window.QNA_EMERGENCY = window.QNA_EMERGENCY || {};
  em.installFetchShim = function installEmergencyFetchShim() {
    if (em.fetchShimInstalled || typeof window.fetch !== 'function') return;
    var realFetch = window.fetch.bind(window);
    window.fetch = function (input, init) { return em.answerRequest(realFetch, input, init); };
    em.fetchShimInstalled = true;
  };
  em.installFetchShim();
})();
