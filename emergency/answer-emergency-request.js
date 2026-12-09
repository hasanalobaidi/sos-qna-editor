// sos-qna-editor — answers one fetch() call according to getApiTarget. A saved JSON that is missing
// (endpoint not snapshotted) becomes the same «not available» 503 as any other server feature.
(function () {
  var em = window.QNA_EMERGENCY = window.QNA_EMERGENCY || {};
  em.answerRequest = function answerEmergencyRequest(realFetch, input, init) {
    var isReq = typeof Request !== 'undefined' && input instanceof Request;
    var url = isReq ? input.url : input;
    var method = (init && init.method) || (isReq ? input.method : 'GET');
    if (String(method).toUpperCase() === 'HEAD' && String(url).indexOf('blob:') === 0) {
      // A device photo (blob:) cannot answer HEAD; the size badge asks for it. Answer from the blob.
      return realFetch(url).then(function (r) { return r.blob(); }).then(function (b) {
        return new Response(null, { status: 200, headers: { 'Content-Length': String(b.size) } });
      });
    }
    var target = em.getApiTarget(url, method);
    if (target.type === 'pass') return realFetch(input, init);
    if (target.type === 'rebase') return realFetch(target.url, isReq ? undefined : init);
    if (target.type === 'upload') return Promise.resolve(em.handleUpload(init && init.body));
    if (target.type === 'offline') {
      console.info('[sos-qna-editor] not available offline:', target.path);
      return Promise.resolve(em.jsonResponse(503));
    }
    return realFetch(target.url, { cache: 'no-cache' }).then(function (res) {
      if (res.ok) return res;
      console.info('[sos-qna-editor] no saved answer for', target.path);
      return em.jsonResponse(503);
    });
  };
})();
