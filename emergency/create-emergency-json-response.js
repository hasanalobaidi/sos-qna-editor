// sos-qna-editor — builds a JSON Response. 503 answers carry a clear Arabic + English reason, plus the
// usual error fields (ok / success false), so the editor's own error handling shows it.
(function () {
  var em = window.QNA_EMERGENCY = window.QNA_EMERGENCY || {};
  em.jsonResponse = function createEmergencyJsonResponse(status, body) {
    var payload = body;
    if (!payload) {
      payload = {
        ok: false, success: false, emergency: true,
        error: 'غير متاح في نسخة الطوارئ (sos-qna-editor) — Not available in the emergency copy'
      };
    }
    return new Response(JSON.stringify(payload), {
      status: status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'X-QNA-Emergency': '1' }
    });
  };
})();
