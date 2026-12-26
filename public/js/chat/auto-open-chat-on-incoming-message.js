window.QNA = window.QNA || {};

function autoOpenChatOnIncomingMessage(message, isFromOther) {
  if (!isFromOther || (window.QNA && window.QNA.disableChatAutoOpen)) return;

  const win = document.getElementById('chatWindow');
  const isClosed = !win || win.hidden || win.classList.contains('chat-window--minimized');

  if (isClosed) {
    if (typeof window.QNA.openChat === 'function') {
      window.QNA.openChat();
    } else if (typeof window.QNA.toggleChatWindow === 'function') {
      window.QNA.toggleChatWindow('open');
      if (typeof window.QNA.positionChatWindowToButton === 'function') {
        window.QNA.positionChatWindowToButton();
      }
      if (typeof window.QNA.scrollChatToBottom === 'function') {
        window.QNA.scrollChatToBottom();
      }
    }

    if (typeof window.QNA.playChatNotificationSound === 'function') {
      window.QNA.playChatNotificationSound();
    }
  }
}

window.QNA.autoOpenChatOnIncomingMessage = autoOpenChatOnIncomingMessage;
