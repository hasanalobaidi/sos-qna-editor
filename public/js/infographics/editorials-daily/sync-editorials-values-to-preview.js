// Pushes updated «افتتاحيات الصحف» field values into window.infographicValues, per-template state,
// and the live #previewFrame iframe (guarded by canPushValuesToPreviewFrame).
// One function per file (Rule A1).

function syncEditorialsValuesToPreview(patch) {
  if (!window.infographicValues) window.infographicValues = {};
  if (patch && typeof patch === 'object') {
    Object.assign(window.infographicValues, patch);
  }
  var tpl = window.state && window.state.template;
  if (tpl) {
    window.infographicValuesByTemplate = window.infographicValuesByTemplate || {};
    window.infographicValuesByTemplate[tpl] = Object.assign({}, window.infographicValues);
  }
  var frame = document.getElementById('previewFrame');
  if (window.QNA && typeof window.QNA.canPushValuesToPreviewFrame === 'function' && !window.QNA.canPushValuesToPreviewFrame(frame)) {
    return;
  }
  var api = frame && frame.contentWindow && frame.contentWindow.QNA;
  if (api && typeof api.setAll === 'function') {
    api.setAll(window.infographicValues);
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.syncEditorialsValuesToPreview = syncEditorialsValuesToPreview;
}
if (typeof module !== 'undefined' && module.exports) module.exports = syncEditorialsValuesToPreview;
