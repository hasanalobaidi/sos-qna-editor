// v3.11.37 — Which template the preview frame is rendering right now (/sos-qna-editor/preview/<template>?…), i.e. which
// size / language of a multi-file export was being made when something went wrong. '' when unknown.
// One function per file (QNA rule).
function getExportRenderingTemplate() {
  try {
    const frame = document.getElementById('previewFrame');
    if (!frame || !frame.src) return '';
    const path = new URL(frame.src, window.location.href).pathname;
    const match = path.match(/^\/preview\/([^/?#]+)/);
    return match ? decodeURIComponent(match[1]) : '';
  } catch (_) {
    return '';
  }
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.getExportRenderingTemplate = getExportRenderingTemplate;
}
if (typeof module !== 'undefined' && module.exports) module.exports = getExportRenderingTemplate;
