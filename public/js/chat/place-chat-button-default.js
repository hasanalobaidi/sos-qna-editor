window.QNA = window.QNA || {};

// Ensure the chat button stays permanently locked to the upper-right corner
// of the canvas preview container panel without any displacement or drifting.
// Clears any legacy drag coordinates and enforces lockChatButtonPosition.
window.QNA.placeChatButtonDefault = function placeChatButtonDefault() {
  try {
    localStorage.removeItem('qnaChatButtonPos2');
    localStorage.removeItem('qnaChatButtonPos');
  } catch (_) { /* ignore */ }

  const button = document.getElementById('chatWidgetButton');
  if (!button) return;

  if (typeof window.QNA.lockChatButtonPosition === 'function') {
    window.QNA.lockChatButtonPosition(button);
  } else {
    button.style.position = 'absolute';
    button.style.top = '54px';
    button.style.right = '16px';
    button.style.left = 'auto';
    button.style.bottom = 'auto';
  }
};
