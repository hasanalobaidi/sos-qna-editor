// v3.11.23 — Wiring only: wraps window.QNA.requestAiBackgroundJson (original unchanged) and keeps every
// background this page generated («generated», the raw pictures of each generation) or saved («saved», the
// finished 1080×1350 plate) in QNA.generatedBackgroundsSession (newest first), for the downloads list on the
// left panel. Fires «qna:generated-backgrounds-changed».
function installGeneratedBackgroundsSessionCapture() {
  const QNA = window.QNA = window.QNA || {};
  const original = QNA.requestAiBackgroundJson;
  if (typeof original !== 'function') { console.warn('[QNA] ai-background: request helper missing'); return; }
  if (original.qnaCapture) return;
  QNA.generatedBackgroundsSession ||= [];
  const wrapped = async function requestAiBackgroundJsonCaptured(url, body) {
    const result = await original.apply(this, arguments);
    try {
      const list = QNA.generatedBackgroundsSession;
      const at = Date.now();
      if (/\/ai-background\/generate$/.test(url) && result.ok && result.data && result.data.success) {
        for (const image of result.data.images || []) {
          list.unshift({ url: image.url, kind: 'generated', label: String((body && body.prompt) || '').slice(0, 80), at });
        }
      } else if (/\/ai-background\/save$/.test(url) && result.ok && result.data && result.data.background) {
        const bg = result.data.background;
        list.unshift({ url: bg.url, kind: 'saved', label: String(bg.nameAr || (body && body.nameAr) || '').slice(0, 80), at });
      } else return result;
      list.splice(40);
      document.dispatchEvent(new CustomEvent('qna:generated-backgrounds-changed'));
    } catch (error) { console.warn('[QNA] generated backgrounds capture failed', error); }
    return result;
  };
  wrapped.qnaCapture = true;
  QNA.requestAiBackgroundJson = wrapped;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installGeneratedBackgroundsSessionCapture = installGeneratedBackgroundsSessionCapture;
  installGeneratedBackgroundsSessionCapture();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installGeneratedBackgroundsSessionCapture;
