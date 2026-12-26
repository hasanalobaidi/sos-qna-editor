// v3.11.23 — Wiring only: wraps window.QNA.openAiBackgroundGenerator (original unchanged). The first call
// builds the window as before and makes it persistent (keep-ai-background-generator-window.js); every
// later call in the same page session shows that same window again. «onApplied» always goes to the caller
// that opened it last (the background section or the «الجزء السفلي» tile).
function installAiBackgroundGeneratorPersistence() {
  const QNA = window.QNA = window.QNA || {};
  const original = QNA.openAiBackgroundGenerator;
  if (typeof original !== 'function') { console.warn('[QNA] ai-background: generator missing'); return; }
  if (original.qnaPersist) return;
  const current = { onApplied: null };
  const wrapped = async function openAiBackgroundGeneratorKept(options) {
    current.onApplied = (options && options.onApplied) || null;
    const kept = document.getElementById('aiBackgroundGenerator');
    if (kept && kept.qnaPersistent) {
      if (typeof kept.qnaRestore === 'function') kept.qnaRestore();
      kept.hidden = false;
      kept.setAttribute('aria-modal', 'true');
      return undefined;
    }
    const pending = original.call(this, Object.assign({}, options, {
      onApplied: (item) => { if (typeof current.onApplied === 'function') current.onApplied(item); }
    }));
    const overlay = document.getElementById('aiBackgroundGenerator');
    if (overlay) QNA.keepAiBackgroundGeneratorWindow(overlay);
    return pending;
  };
  wrapped.qnaPersist = true;
  QNA.openAiBackgroundGenerator = wrapped;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installAiBackgroundGeneratorPersistence = installAiBackgroundGeneratorPersistence;
  installAiBackgroundGeneratorPersistence();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installAiBackgroundGeneratorPersistence;
