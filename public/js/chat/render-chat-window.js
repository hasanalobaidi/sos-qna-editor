window.QNA = window.QNA || {};

window.QNA.renderChatWindow = function renderChatWindow(isAdmin) {
  const win = document.createElement('div');
  win.id = 'chatWindow';
  win.className = 'chat-window';
  win.hidden = true;
  win.innerHTML = `
    <div class="chat-window-header">
      <span class="chat-window-title">${isAdmin ? window.QNA.getChatText('conversations') : window.QNA.getChatText('supportIdentity')}</span>
      <div class="chat-window-controls">
        <button type="button" id="chatMinimizeBtn" class="chat-window-control" aria-label="minimize">−</button>
        <button type="button" id="chatCloseBtn" class="chat-window-control" aria-label="close">✕</button>
      </div>
    </div>
    <div class="chat-window-body">
      ${isAdmin ? '<div id="chatThreadSidebar" class="chat-thread-sidebar"></div>' : ''}
      <div class="chat-conversation-pane">
        ${isAdmin ? '<div id="chatActiveRecipient" class="chat-active-recipient"></div>' : ''}
        <div id="chatMessageList" class="chat-message-list"></div>
        <div id="chatTypingIndicator" class="chat-typing-indicator" hidden>${window.QNA.getChatText('typing')}</div>
        <div class="chat-input-bar">
          <input id="chatImageInput" type="file" accept="image/*" hidden>
          <button type="button" id="chatAttachBtn" class="chat-input-icon-btn" aria-label="attach image">📷</button>
          <button type="button" id="chatVoiceBtn" class="chat-input-icon-btn" aria-label="record voice">🎤</button>
          <button type="button" id="chatEmojiBtn" class="chat-input-icon-btn" aria-label="emoji">😊</button>
          <input id="chatTextInput" type="text" class="chat-text-input" placeholder="${window.QNA.getChatText('messagePlaceholder')}">
          <button type="button" id="chatSendBtn" class="chat-send-btn" aria-label="send">➤</button>
        </div>
      </div>
    </div>`;
  document.body.appendChild(win);
  return win;
};
