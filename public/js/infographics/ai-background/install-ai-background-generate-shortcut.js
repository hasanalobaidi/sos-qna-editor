// v3.11.80 — wiring for «✨ إنشاء / توليد الصورة» above «النمط الفني» (add-ai-background-generate-shortcut.js):
// wraps QNA.openAiBackgroundGenerator (original unchanged) and adds the button once the window is built.
function installAiBackgroundGenerateShortcut() {
  window.QNA = window.QNA || {};
  const QNA = window.QNA;
  if (QNA.aiBackgroundGenerateShortcutInstalled) return;
  if (typeof QNA.openAiBackgroundGenerator !== 'function') { console.warn('[QNA] generate shortcut: generator missing'); return; }
  QNA.aiBackgroundGenerateShortcutInstalled = true;
  const open = QNA.openAiBackgroundGenerator;
  QNA.openAiBackgroundGenerator = function openAiBackgroundGeneratorWithShortcut() {
    const result = open.apply(this, arguments);
    Promise.resolve(result).then(() => { try { QNA.addAiBackgroundGenerateShortcut?.(); } catch (error) { console.warn('[QNA] generate shortcut failed', error); } }, () => {});
    return result;
  };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installAiBackgroundGenerateShortcut = installAiBackgroundGenerateShortcut;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', installAiBackgroundGenerateShortcut, { once: true });
  else installAiBackgroundGenerateShortcut();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installAiBackgroundGenerateShortcut;
