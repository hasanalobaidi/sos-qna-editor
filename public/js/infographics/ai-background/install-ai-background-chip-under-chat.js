// v3.11.83 — wiring for place-ai-background-chip-under-chat.js: wraps QNA.createAiBackgroundMinimizedChip (original
// unchanged) so the chip is placed under «الدعم / مساعدة» when created, and again whenever its text changes
// (shown / ready) and when the window is resized (the panel's width changes).
function installAiBackgroundChipUnderChat() {
  window.QNA = window.QNA || {};
  const QNA = window.QNA;
  if (QNA.aiBackgroundChipUnderChatInstalled) return;
  const create = QNA.createAiBackgroundMinimizedChip;
  if (typeof create !== 'function') { console.warn('[QNA] generator chip: creator missing'); return; }
  QNA.aiBackgroundChipUnderChatInstalled = true;
  QNA.createAiBackgroundMinimizedChip = function createAiBackgroundMinimizedChipUnderChat() {
    const chip = create.apply(this, arguments);
    if (!chip || !chip.element) return chip;
    const place = () => { try { QNA.placeAiBackgroundChipUnderChat?.(chip.element); } catch (error) { console.warn('[QNA] generator chip placing failed', error); } };
    const set = chip.set;
    // v3.11.84 (Hasan): the chip is only a generating timer or a «ready» notification — the idle «🪄 توليد صورة
    // الخلفية» text (kind '') never shows; the window's own button reopens it.
    chip.set = function setAndPlace(text, kind) { const out = set.apply(this, arguments); chip.element.hidden = !kind; if (kind) place(); return out; };
    place();
    window.addEventListener('resize', place);
    return chip;
  };
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.installAiBackgroundChipUnderChat = installAiBackgroundChipUnderChat;
  installAiBackgroundChipUnderChat();
}
if (typeof module !== 'undefined' && module.exports) module.exports = installAiBackgroundChipUnderChat;
