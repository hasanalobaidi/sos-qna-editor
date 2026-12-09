// v3.11.83 — Hasan (2026-10-21): the generator's status chip («⌛ جارٍ التوليد 0:27» / «✅ الصور جاهزة — اضغط للعرض»)
// sits right under the «💬 الدعم / مساعدة» button (#chatWidgetButton, top of the preview panel), its right edge in
// line with the button's — not in the window's bottom-left corner. It goes into the button's own panel, so the two
// move together. No support button on the page → the chip keeps its old place. Returns true when placed.
function placeAiBackgroundChipUnderChat(chip) {
  if (!chip) { console.warn('[QNA] generator chip missing'); return false; }
  if (!chip.isConnected) return false; // v3.11.84 bug fix: a chip the window removed is never put back
  const chat = document.getElementById('chatWidgetButton');
  const panel = chat && chat.parentElement;
  if (!chat || !panel || chat.getClientRects().length === 0) { chip.classList.remove('is-under-chat'); return false; }
  if (chip.parentElement !== panel) panel.appendChild(chip);
  chip.classList.add('is-under-chat');
  chip.style.top = (chat.offsetTop + chat.offsetHeight + 12) + 'px';
  chip.style.right = Math.max(0, panel.clientWidth - (chat.offsetLeft + chat.offsetWidth)) + 'px';
  return true;
}

if (typeof window !== 'undefined') {
  window.QNA = window.QNA || {};
  window.QNA.placeAiBackgroundChipUnderChat = placeAiBackgroundChipUnderChat;
}
if (typeof module !== 'undefined' && module.exports) module.exports = placeAiBackgroundChipUnderChat;
